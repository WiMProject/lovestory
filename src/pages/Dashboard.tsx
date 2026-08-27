// ============================================
// LoveStory — Dashboard Page (Ultra-Responsive & Modern Romantic Glassmorphism)
// ============================================

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart, Copy, Check, Calendar, Eye, Edit3,
  Star, Gift, ArrowRight, HeartCrack,
  ExternalLink, MessageCircleHeart, Sparkles,
  Clock, Share2, Sparkle
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { getRelationshipStats, formatDate, getGif } from "@/lib/utils";
import {
  findUserByInviteCode,
  sendCoupleRequest,
  cancelCoupleRequest,
  acceptCoupleRequest,
  rejectCoupleRequest,
  updateStartDate,
  disconnectCouple,
  getCouple,
  getLovePage,
} from "@/firebase/firestore";
import { FloatingHearts } from "@/components/aceternity/FloatingElements";
import { SparklesCore } from "@/components/aceternity/SparklesCore";

export default function DashboardPage() {
  const { currentUser, couple, lovePage, t, setCouple, setLovePage } = useAppStore();
  const [copied, setCopied] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [inviteInput, setInviteInput] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [startDate, setStartDate] = useState(
    couple?.relationshipStartDate ? couple.relationshipStartDate.slice(0, 10) : ""
  );
  const [dateLoading, setDateLoading] = useState(false);
  const [showDisconnectModal, setShowDisconnectModal] = useState(false);
  const [disconnectLoading, setDisconnectLoading] = useState(false);

  const stats = couple?.status === "active" && couple.relationshipStartDate
    ? getRelationshipStats(new Date(couple.relationshipStartDate))
    : null;

  const partnerName = couple
    ? (couple.user1Id === currentUser?.uid ? couple.user2Name : couple.user1Name)
    : "";

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return t("dashboard", "greeting_morning");
    if (h < 17) return t("dashboard", "greeting_afternoon");
    return t("dashboard", "greeting_evening");
  };

  const copyCode = async () => {
    if (!currentUser?.inviteCode) return;
    await navigator.clipboard.writeText(currentUser.inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyLovePageLink = async () => {
    if (!couple?.lovePageSlug) return;
    const url = window.location.origin + "/love/" + couple.lovePageSlug;
    await navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleSendInvite = async () => {
    const cleanCode = inviteInput.trim().toUpperCase();
    if (!cleanCode || !currentUser) return;
    setSearchLoading(true);
    setSearchError("");
    try {
      const target = await findUserByInviteCode(cleanCode);
      if (!target) { setSearchError("Kode tidak ditemukan. Pastikan pasanganmu sudah terdaftar."); return; }
      if (target.uid === currentUser.uid) { setSearchError("Kamu tidak bisa mengundang dirimu sendiri."); return; }
      if (target.coupleId) { setSearchError("Pengguna ini sudah terhubung dengan pasangan lain."); return; }
      if (target.pendingCoupleId && (target.pendingCoupleId === target.uid + "_" + currentUser.uid || target.pendingCoupleId === currentUser.uid + "_" + target.uid)) {
        setSearchError("💌 Pasanganmu sudah mengirim undangan ke kamu! Silakan cek & terima undangan.");
        const pendingCouple = await getCouple(target.pendingCoupleId);
        if (pendingCouple) setCouple(pendingCouple);
        return;
      }
      await sendCoupleRequest(currentUser.uid, currentUser.displayName || "Pasangan", target.uid, target.displayName || "Pasangan");
      setInviteInput("");
      setSearchError("✅ Undangan berhasil dikirim! Menunggu pasanganmu menerima.");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Gagal mengirim undangan.";
      setSearchError(msg);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleAccept = async () => {
    if (!currentUser?.pendingCoupleId || !couple) return;
    setShowDatePicker(true);
  };

  const confirmAccept = async () => {
    if (!currentUser || !couple || !startDate) return;
    setDateLoading(true);
    try {
      await acceptCoupleRequest(couple.id, couple.user1Id, couple.user1Name, couple.user2Id, couple.user2Name, startDate);
      const updated = await getCouple(couple.id);
      if (updated) setCouple(updated);
      const lp = await getLovePage(couple.id);
      if (lp) setLovePage(lp);
      setShowDatePicker(false);
    } catch { } finally { setDateLoading(false); }
  };

  const handleReject = async () => {
    if (!currentUser || !couple) return;
    await rejectCoupleRequest(couple.id, currentUser.uid, couple.user1Id === currentUser.uid ? couple.user2Id : couple.user1Id);
    setCouple(null);
  };

  const handleUpdateDate = async () => {
    if (!couple || !startDate) return;
    setDateLoading(true);
    await updateStartDate(couple.id, startDate);
    const updated = await getCouple(couple.id);
    if (updated) setCouple(updated);
    setShowDatePicker(false);
    setDateLoading(false);
  };

  const handleDisconnect = async () => {
    if (!couple) return;
    setDisconnectLoading(true);
    try {
      await disconnectCouple(couple.id, couple.user1Id, couple.user2Id);
      setCouple(null); setLovePage(null); setShowDisconnectModal(false);
    } catch (err) { console.error(err); } finally { setDisconnectLoading(false); }
  };

  const handleCancelInvite = async () => {
    if (!currentUser || !couple) return;
    try { await cancelCoupleRequest(couple.id, couple.user1Id, couple.user2Id); setCouple(null); } catch { }
  };

  return (
    <div className="min-h-screen bg-hero pt-24 sm:pt-28 pb-20 px-3.5 sm:px-6 relative overflow-hidden">
      {/* Dynamic ambient gradient orbs */}
      <div className="hero-orb hero-orb-pink absolute -top-40 -left-40 opacity-60 pointer-events-none" />
      <div className="hero-orb hero-orb-purple absolute top-1/3 -right-32 opacity-40 pointer-events-none" />
      <div className="hero-orb hero-orb-blue absolute -bottom-20 left-1/4 opacity-35 pointer-events-none" />
      <FloatingHearts count={10} opacity={0.06} />

      <div className="max-w-4xl mx-auto relative z-10 space-y-6 sm:space-y-8">
        
        {/* ── 1. GREETING & STATUS HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl sm:text-3xl animate-bounce-soft">👋</span>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--love-navy)] tracking-tight">
                {greeting()},{" "}
                <span className="text-gradient-royal">
                  {currentUser?.displayName?.split(" ")[0] || "Teman Cinta"}
                </span>
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-[var(--love-navy-light)] font-medium flex items-center gap-1.5 flex-wrap">
              {couple?.status === "active" ? (
                <>
                  <span>Berbagi cinta bersama</span>
                  <span className="font-bold text-[var(--love-pink-deep)] px-2.5 py-0.5 rounded-full bg-pink-100/70 border border-pink-200 shadow-xs">
                    {partnerName} 💕
                  </span>
                </>
              ) : (
                "Kelola website kenangan & jalin koneksi cinta berdua ✨"
              )}
            </p>
          </div>

          {couple?.status === "active" && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-pink-200/80 text-xs font-bold text-[var(--love-pink-deep)] shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Berpasangan Aktif</span>
            </div>
          )}
        </motion.div>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            2. ACTIVE COUPLE VIEW
           ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        {couple?.status === "active" && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* ── CENTERPIECE HERO COUPLE CARD ── */}
            <div
              className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] p-6 sm:p-9 text-[var(--love-navy)] border border-white/80 transition-all shadow-xl shadow-pink-500/5"
              style={{
                background: "linear-gradient(145deg, rgba(255,255,255,0.92) 0%, rgba(255,245,250,0.94) 40%, rgba(248,242,255,0.92) 100%)",
                backdropFilter: "blur(20px)",
              }}
            >
              {/* Subtle background glow bubbles */}
              <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-pink-200/35 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-purple-200/35 blur-3xl pointer-events-none" />
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400" />

              <div className="relative z-10 space-y-6 sm:space-y-7">
                
                {/* Top Row: Date Pill & Change Date Button */}
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="inline-flex items-center gap-2 bg-white/85 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-[var(--love-navy)] border border-pink-200/60 shadow-xs">
                    <Heart className="w-3.5 h-3.5 text-[var(--love-pink-deep)] fill-[var(--love-pink-deep)] animate-heart-beat" />
                    <span>
                      Bersama sejak:{" "}
                      <strong className="text-[var(--love-pink-deep)]">
                        {couple.relationshipStartDate ? formatDate(couple.relationshipStartDate) : "—"}
                      </strong>
                    </span>
                  </div>

                  <button
                    onClick={() => setShowDatePicker(!showDatePicker)}
                    className="inline-flex items-center gap-1.5 bg-white/80 hover:bg-white text-[var(--love-navy)] hover:text-[var(--love-pink-deep)] px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border border-pink-200/60 shadow-xs"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Ubah Tanggal</span>
                  </button>
                </div>

                {/* Couple Showcase Row: Avatars & Names */}
                <div className="flex items-center justify-center gap-3 sm:gap-8 py-2">
                  
                  {/* User Profile */}
                  <motion.div whileHover={{ scale: 1.03 }} className="flex flex-col items-center gap-2 text-center flex-1 max-w-[170px] sm:max-w-[200px]">
                    <div className="relative">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-pink-400 to-rose-500 text-white flex items-center justify-center font-display font-black text-2xl sm:text-3xl shadow-md border-2 border-white">
                        {currentUser?.displayName?.charAt(0).toUpperCase() ?? "U"}
                      </div>
                      <span className="absolute -bottom-1 -right-1 text-sm bg-white rounded-full p-0.5 shadow-xs">✨</span>
                    </div>
                    <p className="font-display font-bold text-sm sm:text-base text-[var(--love-navy)] truncate max-w-full leading-tight">
                      {currentUser?.displayName ?? "Kamu"}
                    </p>
                  </motion.div>

                  {/* Romantic Animated Heart Badge */}
                  <div className="flex flex-col items-center gap-1 flex-shrink-0">
                    <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-pink-50 border border-pink-200 shadow-sm flex items-center justify-center">
                      <span className="text-xl sm:text-2xl animate-heart-beat">💕</span>
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-extrabold text-[var(--love-pink-deep)] uppercase tracking-wider bg-pink-100/70 px-2 py-0.5 rounded-full">
                      Cinta
                    </span>
                  </div>

                  {/* Partner Profile */}
                  <motion.div whileHover={{ scale: 1.03 }} className="flex flex-col items-center gap-2 text-center flex-1 max-w-[170px] sm:max-w-[200px]">
                    <div className="relative">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-purple-400 to-indigo-500 text-white flex items-center justify-center font-display font-black text-2xl sm:text-3xl shadow-md border-2 border-white">
                        {partnerName?.charAt(0).toUpperCase() ?? "P"}
                      </div>
                      <span className="absolute -bottom-1 -right-1 text-sm bg-white rounded-full p-0.5 shadow-xs">🌸</span>
                    </div>
                    <p className="font-display font-bold text-sm sm:text-base text-[var(--love-navy)] truncate max-w-full leading-tight">
                      {partnerName}
                    </p>
                  </motion.div>
                </div>

                {/* Hero Milestone Counter: Big Days Together */}
                {stats && (
                  <div className="text-center py-2 sm:py-3 bg-gradient-to-r from-pink-50/70 via-purple-50/70 to-pink-50/70 rounded-2xl sm:rounded-3xl border border-pink-200/50 p-4">
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[var(--love-navy-light)]">
                      Telah Bersama Selama
                    </span>
                    <div className="flex items-center justify-center gap-2 my-1">
                      <span className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-gradient-royal tracking-tight leading-none">
                        {stats.days.toLocaleString()}
                      </span>
                      <span className="font-display font-bold text-xl sm:text-2xl text-[var(--love-pink-deep)]">
                        Hari 💕
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--love-navy-light)] font-medium">
                      Setiap detik berharga, terukir manis dalam perjalanan cinta kalian berdua.
                    </p>

                    {/* 3 Secondary Stats Mini Badges */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-4 pt-3 border-t border-pink-200/50">
                      <div className="flex flex-col items-center">
                        <span className="text-xs mb-0.5">🗓️</span>
                        <span className="font-display font-bold text-base sm:text-lg text-[var(--love-navy)] leading-tight">
                          {stats.months} Bulan
                        </span>
                        <span className="text-[10px] text-[var(--love-navy-light)]">Bulan Kasih</span>
                      </div>
                      <div className="flex flex-col items-center border-x border-pink-200/60">
                        <span className="text-xs mb-0.5">✨</span>
                        <span className="font-display font-bold text-base sm:text-lg text-[var(--love-navy)] leading-tight">
                          {stats.years > 0 ? `${stats.years} Tahun` : `${Math.floor(stats.days / 7)} Minggu`}
                        </span>
                        <span className="text-[10px] text-[var(--love-navy-light)]">
                          {stats.years > 0 ? "Tahun Bersama" : "Minggu Manis"}
                        </span>
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-xs mb-0.5">⏰</span>
                        <span className="font-display font-bold text-base sm:text-lg text-[var(--love-navy)] leading-tight">
                          {(stats.days * 24).toLocaleString()}
                        </span>
                        <span className="text-[10px] text-[var(--love-navy-light)]">Jam Bahagia</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── DUAL CELEBRATION COUNTDOWN (Mensiv & Anniversary) ── */}
                {stats && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                    
                    {/* 🎂 Card 1: Mensiv Bulanan */}
                    <div
                      className={`rounded-2xl sm:rounded-3xl p-4 border transition-all relative overflow-hidden flex items-center justify-between gap-3 ${
                        stats.monthiversary.isToday
                          ? "bg-gradient-to-br from-pink-100 via-purple-100 to-yellow-100 border-yellow-300 shadow-md animate-pulse"
                          : "bg-white/80 hover:bg-white border-pink-200/70 shadow-xs"
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pink-100 text-pink-700 text-[10px] sm:text-[11px] font-bold mb-1.5">
                          <span>{stats.monthiversary.isToday ? "🎉 Hari Ini!" : "🎂 Mensiv Bulanan"}</span>
                        </div>
                        <p className="font-display font-bold text-sm sm:text-base text-[var(--love-navy)] leading-snug">
                          {stats.monthiversary.isToday ? (
                            <span className="text-pink-600">Happy Mensiv ke-{stats.monthiversary.currentMonthNumber}! 💕</span>
                          ) : (
                            <span>
                              Mensiv ke-<strong>{stats.monthiversary.nextMonthNumber}</strong> •{" "}
                              <span className="text-[var(--love-pink-deep)] font-extrabold">
                                {stats.monthiversary.daysUntilNext} hari lagi
                              </span>
                            </span>
                          )}
                        </p>
                        <p className="text-[11px] text-[var(--love-navy-light)] font-medium mt-0.5 truncate">
                          {stats.monthiversary.isToday
                            ? `Rayakan tanggal ${stats.monthiversary.monthlyDay} bersama 🥰`
                            : `Setiap tgl ${stats.monthiversary.monthlyDay} (${formatDate(stats.monthiversary.nextMonthDate)})`}
                        </p>
                      </div>
                      <div className="flex-shrink-0">
                        <div className="w-14 h-14 rounded-2xl bg-pink-50 border border-pink-200/60 p-1 flex items-center justify-center shadow-xs">
                          <img
                            src={stats.monthiversary.isToday ? getGif(17) : getGif(5)}
                            alt="Mensiv Mascot"
                            className="w-full h-full object-contain"
                            draggable={false}
                          />
                        </div>
                      </div>
                    </div>

                    {/* ✨ Card 2: Anniversary Tahunan */}
                    <div className="rounded-2xl sm:rounded-3xl p-4 bg-white/80 hover:bg-white border border-purple-200/70 shadow-xs relative overflow-hidden flex items-center justify-between gap-3 transition-all">
                      <div className="flex-1 min-w-0">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700 text-[10px] sm:text-[11px] font-bold mb-1.5">
                          <Star className="w-3 h-3 text-amber-500 fill-amber-500 animate-sparkle" />
                          <span>Anniversary Tahunan</span>
                        </div>
                        <p className="font-display font-bold text-sm sm:text-base text-[var(--love-navy)] leading-snug">
                          Tahun ke-<strong>{stats.years + 1}</strong> •{" "}
                          <span className="text-purple-600 font-extrabold">
                            {stats.nextAnniversaryDays} hari lagi
                          </span>
                        </p>
                        <p className="text-[11px] text-[var(--love-navy-light)] font-medium mt-0.5 truncate">
                          Tepat pada {formatDate(stats.nextAnniversaryDate)} ✨
                        </p>
                      </div>
                      <div className="flex-shrink-0">
                        <div className="w-14 h-14 rounded-2xl bg-purple-50 border border-purple-200/60 p-1 flex items-center justify-center shadow-xs">
                          <img
                            src={getGif(3)}
                            alt="Anniversary Mascot"
                            className="w-full h-full object-contain"
                            draggable={false}
                          />
                        </div>
                      </div>
                    </div>

                  </div>
                )}

              </div>
            </div>

            {/* ── DATE PICKER MODAL (collapsible) ── */}
            <AnimatePresence>
              {showDatePicker && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="rounded-[24px] p-6 bg-white/95 border-2 border-pink-200 shadow-love">
                    <h3 className="font-display font-bold text-lg text-[var(--love-navy)] mb-1 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-[var(--love-pink-deep)]" />
                      {t("dashboard", "set_date")}
                    </h3>
                    <p className="text-xs text-[var(--love-navy-light)] mb-4">
                      Pilih tanggal resmi kalian mulai jadian atau bersama.
                    </p>
                    <div className="flex gap-3 flex-wrap">
                      <input
                        type="date"
                        value={startDate}
                        onChange={e => setStartDate(e.target.value)}
                        max={new Date().toISOString().slice(0, 10)}
                        className="input-love flex-1 min-w-[200px]"
                      />
                      <button
                        onClick={handleUpdateDate}
                        disabled={dateLoading || !startDate}
                        className="btn-love px-6 py-3 font-bold"
                      >
                        {dateLoading ? "Menyimpan..." : t("general", "save")}
                      </button>
                      <button
                        onClick={() => setShowDatePicker(false)}
                        className="btn-outline-love px-5 py-3 text-xs"
                      >
                        Batal
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── EXCLUSIVE LOVE PAGE SHARE HUB ── */}
            {couple.lovePageSlug && (
              <div className="rounded-[24px] p-5 sm:p-6 bg-white/85 backdrop-blur-md border border-pink-200/80 shadow-md hover:shadow-lg transition-all">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center flex-shrink-0 shadow-sm text-white">
                      <Heart className="w-6 h-6 fill-white text-white animate-heart-beat" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[10px] font-black text-[var(--love-pink-deep)] uppercase tracking-wider bg-pink-100 px-2 py-0.5 rounded-full">
                          🔗 Link Website Eksklusif
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-[var(--love-navy)] font-mono truncate max-w-[220px] sm:max-w-md">
                        {window.location.origin}/love/{couple.lovePageSlug}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={copyLovePageLink}
                      className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                        copiedLink
                          ? "bg-emerald-100 text-emerald-700 border border-emerald-300 shadow-xs"
                          : "btn-love shadow-sm"
                      }`}
                    >
                      {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      <span>{copiedLink ? "Link Tersalin! ✓" : "Salin Link"}</span>
                    </motion.button>

                    <Link
                      to={"/love/" + couple.lovePageSlug}
                      target="_blank"
                      className="px-4 py-2.5 rounded-xl bg-white hover:bg-pink-50 text-[var(--love-navy)] hover:text-[var(--love-pink-deep)] transition-all border border-pink-200 flex items-center gap-1.5 text-xs font-bold shadow-xs"
                      title="Buka website di tab baru"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="hidden sm:inline">Buka</span>
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* ── 4 QUICK ACTION NAVIGATION CARDS ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {[
                {
                  to: "/love/" + couple.lovePageSlug,
                  icon: <Eye className="w-5 h-5 text-white" />,
                  gradient: "from-pink-500 to-rose-400",
                  title: t("dashboard", "view_love_page"),
                  sub: "Buka halaman kenangan berdua 🌸",
                  badge: "💕 Love Page",
                },
                {
                  to: "/edit",
                  icon: <Edit3 className="w-5 h-5 text-white" />,
                  gradient: "from-purple-500 to-indigo-500",
                  title: t("dashboard", "edit_love_page"),
                  sub: "Tambah foto, surat & timeline ✨",
                  badge: "✏️ Edit Kenangan",
                },
                {
                  to: "/edit",
                  icon: <Gift className="w-5 h-5 text-white" />,
                  gradient: "from-amber-400 to-pink-500",
                  title: "Wishlist Bersama",
                  sub: `${lovePage?.wishlist?.filter(w => !w.done).length ?? 0} rencana impian berdua 🎯`,
                  badge: "🎁 Wishlist",
                },
                {
                  to: "/edit",
                  icon: <MessageCircleHeart className="w-5 h-5 text-white" />,
                  gradient: "from-rose-400 to-purple-500",
                  title: "Surat Cinta",
                  sub: `${lovePage?.loveLetters?.length ?? 0} surat penuh perasaan 💌`,
                  badge: "💌 Surat Cinta",
                },
              ].map((item, i) => (
                <Link
                  key={i}
                  to={item.to}
                  className="rounded-[22px] p-4 sm:p-5 bg-white/90 hover:bg-white border border-pink-100 hover:border-pink-200 shadow-xs hover:shadow-md transition-all flex items-center gap-3.5 group"
                >
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0 shadow-xs group-hover:scale-105 transition-all`}>
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-bold text-sm sm:text-base text-[var(--love-navy)] group-hover:text-[var(--love-pink-deep)] transition-all truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-[var(--love-navy-light)] truncate mt-0.5">
                      {item.sub}
                    </p>
                    <span className="inline-block text-[9px] font-bold px-2 py-0.5 rounded-full bg-pink-50 text-[var(--love-pink-deep)] border border-pink-100 mt-1">
                      {item.badge}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--love-navy-light)] group-hover:translate-x-1 group-hover:text-[var(--love-pink-deep)] transition-all flex-shrink-0" />
                </Link>
              ))}
            </div>

            {/* ── DISCONNECT PARTNER BAR ── */}
            <div className="rounded-2xl p-4 bg-rose-50/80 border border-rose-200/70 flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-500 flex items-center justify-center flex-shrink-0">
                  <HeartCrack className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-xs sm:text-sm text-[var(--love-navy)]">
                    {t("dashboard", "disconnect_partner")}
                  </p>
                  <p className="text-[11px] text-[var(--love-navy-light)] truncate">
                    {t("dashboard", "disconnect_desc")}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowDisconnectModal(true)}
                className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-rose-600 bg-rose-100 hover:bg-rose-200 transition-all flex items-center gap-1.5 ml-auto sm:ml-0"
              >
                <HeartCrack className="w-3.5 h-3.5" />
                <span>Putuskan</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            3. PENDING INVITE RECEIVED VIEW
           ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        {couple?.status === "pending" && couple.user2Id === currentUser?.uid && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[32px] p-8 sm:p-10 bg-white/95 border-2 border-pink-200 shadow-love text-center max-w-lg mx-auto"
          >
            <div className="flex justify-center mb-6">
              <div className="w-36 h-36 rounded-3xl bg-pink-50 border-2 border-pink-200 p-2 flex items-center justify-center shadow-md">
                <img src={getGif(9)} alt="" className="w-full h-full object-contain rounded-2xl" draggable={false} />
              </div>
            </div>
            <h2 className="font-display text-2xl font-bold text-[var(--love-navy)] mb-2">
              💌 Kamu Punya Undangan Pasangan!
            </h2>
            <p className="text-sm text-[var(--love-navy-light)] mb-6">
              <strong>{couple.user1Name}</strong> mengajakmu untuk terhubung di LoveStory 💕
            </p>
            <AnimatePresence>
              {!showDatePicker ? (
                <div className="flex gap-3 justify-center">
                  <button onClick={handleAccept} className="btn-love flex items-center gap-2 px-6 py-3 font-bold">
                    <Heart className="w-4 h-4 fill-white" /> {t("dashboard", "accept_invite")}
                  </button>
                  <button onClick={handleReject} className="btn-outline-love text-sm px-5 py-3">
                    {t("dashboard", "reject_invite")}
                  </button>
                </div>
              ) : (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 max-w-sm mx-auto bg-pink-50/60 p-5 rounded-2xl border border-pink-200">
                  <p className="font-bold text-[var(--love-navy)] text-sm">Kapan tanggal jadian kalian? 💕</p>
                  <input
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    max={new Date().toISOString().slice(0, 10)}
                    className="input-love text-center font-medium"
                  />
                  <div className="flex gap-3 justify-center">
                    <button onClick={confirmAccept} disabled={dateLoading || !startDate} className="btn-love flex items-center gap-2 font-bold px-6">
                      <Heart className="w-4 h-4 fill-white" />
                      <span>{dateLoading ? "Menghubungkan..." : "Konfirmasi & Mulai"}</span>
                    </button>
                    <button onClick={() => setShowDatePicker(false)} className="btn-outline-love text-xs px-4">
                      Batal
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            4. PENDING INVITE SENT VIEW
           ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        {couple?.status === "pending" && couple.user1Id === currentUser?.uid && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[32px] p-8 sm:p-10 bg-white/95 border-2 border-purple-200 shadow-love text-center max-w-lg mx-auto"
          >
            <div className="flex justify-center mb-6">
              <div className="w-36 h-36 rounded-3xl bg-purple-50 border-2 border-purple-200 p-2 flex items-center justify-center shadow-md">
                <img src={getGif(10)} alt="" className="w-full h-full object-contain rounded-2xl" draggable={false} />
              </div>
            </div>
            <h2 className="font-display text-2xl font-bold text-[var(--love-navy)] mb-2">
              ⏳ {t("dashboard", "pending_invite")}
            </h2>
            <p className="text-sm text-[var(--love-navy-light)] mb-5">
              Menunggu <strong>{couple.user2Name}</strong> menerima undanganmu...
            </p>
            <div className="flex justify-center gap-2 mb-6">
              {[0, 1, 2].map(i => (
                <div key={i} className="w-2.5 h-2.5 rounded-full bg-gradient-love animate-bounce" style={{ animationDelay: i * 0.2 + "s" }} />
              ))}
            </div>
            <button
              onClick={handleCancelInvite}
              className="text-xs text-rose-500 hover:text-rose-600 font-bold hover:underline transition-colors"
            >
              Batalkan Undangan
            </button>
          </motion.div>
        )}

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            5. NO PARTNER (ONBOARDING) VIEW
           ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        {!couple && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Hero "No Partner" Card */}
            <div className="relative overflow-hidden rounded-[32px] p-8 sm:p-10 bg-white/90 border border-pink-200/80 shadow-lg text-center">
              <div className="flex justify-center mb-6">
                <div className="w-40 h-40 rounded-3xl bg-pink-50 border-2 border-pink-200/80 p-3 shadow-md">
                  <img src={getGif(6)} alt="" className="w-full h-full object-contain rounded-2xl" draggable={false} />
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Belum Terhubung dengan Pasangan
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--love-navy)] mb-2">
                {t("dashboard", "no_partner")} 💭
              </h2>
              <p className="text-[var(--love-navy-light)] text-sm max-w-md mx-auto leading-relaxed">
                Hubungkan akunmu dengan pasangan untuk mulai membuat website kenangan cinta yang cantik dan eksklusif berdua!
              </p>
            </div>

            {/* 3 Step Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {[
                { num: 1, emoji: "🔑", title: "Salin Kode Kamu", desc: "Bagikan kode undangan 6 karakter ke pasanganmu." },
                { num: 2, emoji: "💌", title: "Masukkan Kode Pasangan", desc: "Input kode undangan dari pasanganmu di bawah." },
                { num: 3, emoji: "🌟", title: "Mulai Abadikan!", desc: "Isi galeri foto, surat cinta & kenangan berdua." },
              ].map((s, i) => (
                <div key={i} className="rounded-2xl p-5 bg-white/90 border border-pink-100 shadow-xs text-center">
                  <div className="w-11 h-11 rounded-2xl bg-pink-50 border border-pink-200 text-xl flex items-center justify-center mx-auto mb-2.5">
                    {s.emoji}
                  </div>
                  <p className="font-display font-bold text-sm text-[var(--love-navy)] mb-1">{s.title}</p>
                  <p className="text-[11px] text-[var(--love-navy-light)] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>

            {/* Invite Code Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Your Invite Code */}
              <div className="rounded-3xl p-6 bg-white/95 border border-pink-200 shadow-xs">
                <h3 className="font-display font-bold text-base text-[var(--love-navy)] mb-1">
                  🔑 Kode Undangan Kamu
                </h3>
                <p className="text-xs text-[var(--love-navy-light)] mb-4">
                  Bagikan kode unik ini kepada pasanganmu.
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-pink-50/80 border border-pink-200 px-4 py-3 rounded-2xl font-mono font-bold text-lg text-center tracking-widest text-[var(--love-pink-deep)]">
                    {currentUser?.inviteCode || "------"}
                  </div>
                  <button onClick={copyCode} className="btn-love px-4 py-3 text-xs font-bold">
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Connect to Partner */}
              <div className="rounded-3xl p-6 bg-white/95 border border-purple-200 shadow-xs">
                <h3 className="font-display font-bold text-base text-[var(--love-navy)] mb-1">
                  💌 Masukkan Kode Pasangan
                </h3>
                <p className="text-xs text-[var(--love-navy-light)] mb-4">
                  Ketik kode 6 huruf dari pasanganmu.
                </p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={inviteInput}
                    onChange={e => setInviteInput(e.target.value.toUpperCase())}
                    placeholder="Contoh: A8F2K9"
                    maxLength={6}
                    className="input-love flex-1 text-center font-mono font-bold tracking-widest text-base"
                  />
                  <button
                    onClick={handleSendInvite}
                    disabled={searchLoading || inviteInput.length < 6}
                    className="btn-love px-5 py-3 text-xs font-bold"
                  >
                    {searchLoading ? "Mencari..." : "Hubungkan"}
                  </button>
                </div>
                {searchError && (
                  <p className="text-xs font-medium text-pink-600 mt-2">{searchError}</p>
                )}
              </div>
            </div>
          </motion.div>
        )}

      </div>

      {/* ── DISCONNECT CONFIRMATION MODAL ── */}
      <AnimatePresence>
        {showDisconnectModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl border border-rose-200"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-500 flex items-center justify-center mx-auto mb-4">
                <HeartCrack className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-xl text-[var(--love-navy)] mb-2">
                Putuskan Hubungan?
              </h3>
              <p className="text-xs sm:text-sm text-[var(--love-navy-light)] mb-6 leading-relaxed">
                Tindakan ini akan mereset status pasangan kalian. Website kenangan dan data tersimpan akan diarsipkan.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDisconnectModal(false)}
                  className="btn-outline-love flex-1 py-2.5 text-xs font-bold"
                >
                  Batal
                </button>
                <button
                  onClick={handleDisconnect}
                  disabled={disconnectLoading}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white bg-rose-500 hover:bg-rose-600 shadow-md transition-all"
                >
                  {disconnectLoading ? "Memproses..." : "Ya, Putuskan"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
