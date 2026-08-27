// ============================================
// LoveStory — Love Page View (Ultra Premium Aesthetic v2)
// ============================================

import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart, Calendar, Camera, Clock, BookOpen, CheckSquare,
  Music, Check, X, ExternalLink, Sparkles, Star, Gift, Quote
} from "lucide-react";
import { getLovePageBySlug, getCouple } from "@/firebase/firestore";
import { getRelationshipStats, formatDate, getYouTubeEmbedUrl, getGif } from "@/lib/utils";
import { SparklesCore } from "@/components/aceternity/SparklesCore";
import { FloatingHearts } from "@/components/aceternity/FloatingElements";
import type { LovePage, Couple, GalleryItem } from "@/types";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function LovePageView() {
  const { slug } = useParams<{ slug: string }>();
  const [page, setPage] = useState<LovePage | null>(null);
  const [coupleData, setCoupleData] = useState<Couple | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!slug) return;
    getLovePageBySlug(slug).then(async (data) => {
      setPage(data);
      if (data?.coupleId) {
        try {
          const c = await getCouple(data.coupleId);
          setCoupleData(c);
        } catch (err) {
          console.warn(err);
        }
      }
      setLoading(false);
    });
  }, [slug]);

  const stats = coupleData?.relationshipStartDate
    ? getRelationshipStats(new Date(coupleData.relationshipStartDate))
    : null;

  if (loading) {
    return (
      <div className="min-h-screen bg-hero flex items-center justify-center relative overflow-hidden">
        <FloatingHearts count={10} opacity={0.1} />
        <div className="text-center z-10">
          <div className="w-24 h-24 mx-auto mb-5 relative flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-gradient-love flex items-center justify-center shadow-love animate-pulse">
              <Heart className="w-10 h-10 text-white fill-white animate-heart-beat" />
            </div>
            <div className="absolute inset-0 rounded-full bg-gradient-love opacity-20 animate-ping" />
          </div>
          <p className="text-[var(--love-navy)] font-display text-xl font-bold">Memuat Halaman Cinta...</p>
          <p className="text-sm text-[var(--love-navy-light)] mt-1">Mempersiapkan kenangan terindah ✨</p>
          <div className="flex justify-center gap-2 mt-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-gradient-love animate-bounce"
                style={{ animationDelay: i * 0.2 + "s" }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!page) {
    return (
      <div className="min-h-screen bg-hero flex items-center justify-center px-4">
        <div className="love-card-premium p-10 text-center max-w-sm border border-pink-200 shadow-xl">
          <div className="text-6xl mb-5">💔</div>
          <h2 className="font-display text-2xl font-bold text-[var(--love-navy)] mb-2">Halaman Tidak Ditemukan</h2>
          <p className="text-[var(--love-navy-light)] text-sm leading-relaxed">
            Pastikan tautan URL yang kamu buka sudah sesuai dan aktif.
          </p>
        </div>
      </div>
    );
  }

  const hasGallery = (page.gallery?.length ?? 0) > 0;
  const hasTimeline = (page.timeline?.length ?? 0) > 0;
  const publicLetters = page.loveLetters?.filter((l) => !l.isPrivate) ?? [];
  const hasLetters = publicLetters.length > 0;
  const hasWishlist = (page.wishlist?.length ?? 0) > 0;
  const hasSongs = (page.songs?.length ?? 0) > 0;

  return (
    <div className="min-h-screen love-page-container relative overflow-hidden bg-hero pb-20">
      <FloatingHearts count={16} opacity={0.06} />

      {/* ━━ 1. HERO SECTION ━━ */}
      <section className="relative min-h-[75vh] flex items-center justify-center text-center px-4 pt-28 sm:pt-32 pb-16">
        <div className="hero-orb hero-orb-blue absolute -top-20 -left-20 opacity-60" />
        <div className="hero-orb hero-orb-pink absolute -bottom-20 -right-20 opacity-50" />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <SparklesCore particleDensity={45} particleColor="#F472B6" minSize={0.4} maxSize={1.3} speed={0.3} />
        </div>

        {/* Floating GIFs with plush frames (Left & Right) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="hidden xl:block absolute left-8 top-1/2 -translate-y-1/2 pointer-events-none"
        >
          <div className="rounded-[32px] p-3.5 bg-white/70 backdrop-blur-md border-2 border-pink-200/70 shadow-love -rotate-3">
            <img src={getGif(13)} alt="Couple Mascot" width={180} className="drop-shadow-md rounded-2xl" draggable={false} />
            <p className="text-[10px] font-bold text-[var(--love-pink-deep)] mt-1">💕 Cinta Abadi</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="hidden xl:block absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none"
        >
          <div className="rounded-[32px] p-3.5 bg-white/70 backdrop-blur-md border-2 border-purple-200/70 shadow-love rotate-3">
            <img src={getGif(14)} alt="Couple Mascot" width={180} className="drop-shadow-md rounded-2xl" draggable={false} />
            <p className="text-[10px] font-bold text-[var(--love-purple-deep)] mt-1">✨ Selamanya Bersama</p>
          </div>
        </motion.div>

        <motion.div
          className="relative z-10 max-w-3xl mx-auto"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          {/* Heart Emblem */}
          <motion.div variants={fadeUp} className="mb-6 inline-block">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-love p-5 flex items-center justify-center mx-auto shadow-2xl animate-glow-pulse">
              <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-white fill-white animate-heart-beat" />
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={fadeUp}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-[var(--love-navy)] mb-4 tracking-tight leading-tight"
          >
            {page.title ?? "Our Love Story"}
          </motion.h1>

          {/* Subtitle / Quote */}
          {page.subtitle && (
            <motion.p
              variants={fadeUp}
              className="font-handwriting text-2xl sm:text-3xl text-[var(--love-navy-light)] mb-8 max-w-xl mx-auto leading-relaxed italic"
            >
              "{page.subtitle}"
            </motion.p>
          )}

          {/* Stats Bar */}
          {stats && (
            <motion.div variants={fadeUp} className="space-y-4 max-w-lg mx-auto">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { val: stats.days.toLocaleString(), label: "Hari Bersama", icon: "🗓️" },
                  { val: stats.months.toLocaleString(), label: "Bulan Cinta", icon: "💖" },
                  {
                    val: stats.years > 0 ? `${stats.years}` : `${Math.floor(stats.days / 7)}`,
                    label: stats.years > 0 ? "Tahun Bersama" : "Minggu Manis",
                    icon: "✨",
                  },
                ].map((s, i) => (
                  <div
                    key={i}
                    className="glass rounded-2xl py-3.5 px-2 text-center border border-white/80 shadow-sm flex flex-col items-center justify-center"
                  >
                    <span className="text-base mb-0.5">{s.icon}</span>
                    <span className="font-display font-black text-2xl sm:text-3xl text-gradient-royal block leading-tight">
                      {s.val}
                    </span>
                    <span className="text-[10px] sm:text-[11px] text-[var(--love-navy-light)] font-bold uppercase tracking-wider mt-0.5">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* 🎂 Mensiv & Anniversary Badges */}
              <div className="space-y-2.5">
                {/* Mensiv Bulanan */}
                <div
                  className={`p-3 sm:p-3.5 rounded-2xl border transition-all text-left flex items-center justify-between gap-3 ${
                    stats.monthiversary.isToday
                      ? "bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-yellow-500/20 border-pink-300 shadow-love"
                      : "glass-pink border-pink-200/80 shadow-sm"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl flex-shrink-0">{stats.monthiversary.isToday ? "🎉" : "🎂"}</span>
                    <div>
                      {stats.monthiversary.isToday ? (
                        <>
                          <p className="text-xs sm:text-sm font-bold text-[var(--love-pink-deep)] leading-tight">
                            🎉 Hari ini Happy Mensiv ke-{stats.monthiversary.currentMonthNumber}! 💕
                          </p>
                          <p className="text-[11px] text-[var(--love-navy-light)] mt-0.5">
                            Selamat tanggal {stats.monthiversary.monthlyDay}! Rayakan hari spesial bulanan kalian berdua 🥰
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-xs sm:text-sm font-bold text-[var(--love-navy)] leading-tight">
                            🎂 Mensiv ke-<strong>{stats.monthiversary.nextMonthNumber}</strong> tinggal{" "}
                            <span className="text-[var(--love-pink-deep)] font-black text-sm">
                              {stats.monthiversary.daysUntilNext} hari
                            </span>{" "}
                            lagi!
                          </p>
                          <p className="text-[11px] text-[var(--love-navy-light)] mt-0.5">
                            Setiap tanggal <strong>{stats.monthiversary.monthlyDay}</strong> ({formatDate(stats.monthiversary.nextMonthDate)}) 💕
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="hidden sm:block flex-shrink-0">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/80 border border-pink-200 text-[var(--love-pink-deep)] shadow-sm">
                      Mensiv Bulanan ✨
                    </span>
                  </div>
                </div>

                {/* Anniversary Tahunan */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/80 text-xs font-bold text-[var(--love-navy)] shadow-sm">
                  <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500 animate-sparkle" />
                  <span>
                    Tinggal <strong>{stats.nextAnniversaryDays} hari</strong> lagi menuju Anniversary ke-{stats.years + 1}! 🎉
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* ━━ CONTINUOUS STORYTELLING CONTENT ━━ */}
      <div className="max-w-5xl mx-auto px-4 space-y-20 relative z-10">

        {/* ━━ 2. GALERI FOTO KENANGAN ━━ */}
        {hasGallery && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="text-center">
              <div className="inline-block mb-3">
                <div className="rounded-3xl p-2.5 bg-white/80 backdrop-blur-md border border-pink-200/70 shadow-sm inline-flex items-center gap-2">
                  <img src={getGif(7)} alt="" width={60} height={60} className="rounded-2xl object-contain" draggable={false} />
                  <span className="text-xs font-bold text-[var(--love-pink-deep)] pr-3">Momen Berharga Kami 💕</span>
                </div>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--love-navy)] mb-2">
                Galeri Kenangan 📸
              </h2>
              <p className="text-xs sm:text-sm text-[var(--love-navy-light)] max-w-md mx-auto">
                Potret tawa, kebersamaan, dan setiap detik manis yang telah kami lalui bersama.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {page.gallery.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedPhoto(item)}
                  className="polaroid-card group cursor-pointer hover:scale-[1.03] transition-transform duration-300 shadow-md"
                >
                  <div className="aspect-square rounded-xl overflow-hidden bg-slate-100 mb-3 relative">
                    <img
                      src={item.url}
                      alt={item.caption || "Kenangan"}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-white/90 text-[var(--love-navy)] text-xs font-bold px-3.5 py-2 rounded-full shadow-md flex items-center gap-1.5">
                        🔍 Lihat Foto
                      </span>
                    </div>
                  </div>
                  {item.caption ? (
                    <p className="text-xs sm:text-sm font-handwriting text-center text-[var(--love-navy)] font-bold truncate px-1">
                      "{item.caption}"
                    </p>
                  ) : (
                    <p className="text-[10px] text-center text-slate-400 font-medium">
                      {formatDate(item.uploadedAt)}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* ━━ 3. TIMELINE PERJALANAN CINTA ━━ */}
        {hasTimeline && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="text-center">
              <div className="inline-block mb-3">
                <div className="rounded-3xl p-2.5 bg-white/80 backdrop-blur-md border border-purple-200/70 shadow-sm inline-flex items-center gap-2">
                  <img src={getGif(3)} alt="" width={60} height={60} className="rounded-2xl object-contain" draggable={false} />
                  <span className="text-xs font-bold text-[var(--love-purple-deep)] pr-3">Jejak Cerita Kita ✨</span>
                </div>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--love-navy)] mb-2">
                Perjalanan Cinta ✨
              </h2>
              <p className="text-xs sm:text-sm text-[var(--love-navy-light)] max-w-md mx-auto">
                Setiap babak dan tonggak sejarah berharga dalam hubungan kami.
              </p>
            </div>

            <div className="max-w-xl mx-auto space-y-0 relative">
              {[...(page.timeline ?? [])]
                .sort((a, b) => a.date.localeCompare(b.date))
                .map((item, i, arr) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex gap-4 sm:gap-5"
                  >
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-love text-white flex items-center justify-center text-xl shadow-love flex-shrink-0">
                        {item.emoji || "💕"}
                      </div>
                      {i < arr.length - 1 && (
                        <div className="w-0.5 flex-1 bg-gradient-to-b from-[var(--love-pink-deep)] via-purple-400 to-[var(--love-blue-deep)] my-2 opacity-40 min-h-[60px]" />
                      )}
                    </div>
                    <div className="pb-8 flex-1">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/90 border border-pink-100 text-[11px] font-bold text-[var(--love-pink-deep)] mb-3 shadow-sm">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(item.date)}
                      </span>
                      <div className="love-card p-6 border border-white/80 shadow-md">
                        <h3 className="font-display font-bold text-base sm:text-lg text-[var(--love-navy)] mb-1">
                          {item.title}
                        </h3>
                        {item.description && (
                          <p className="text-xs sm:text-sm text-[var(--love-navy-light)] leading-relaxed">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          </motion.section>
        )}

        {/* ━━ 4. SURAT CINTA ━━ */}
        {hasLetters && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="text-center">
              <div className="inline-block mb-3">
                <div className="rounded-3xl p-2.5 bg-white/80 backdrop-blur-md border border-rose-200/70 shadow-sm inline-flex items-center gap-2">
                  <img src={getGif(8)} alt="" width={60} height={60} className="rounded-2xl object-contain" draggable={false} />
                  <span className="text-xs font-bold text-rose-600 pr-3">Kata dari Lubuk Hati 💌</span>
                </div>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--love-navy)] mb-2">
                Surat Cinta 💌
              </h2>
              <p className="text-xs sm:text-sm text-[var(--love-navy-light)] max-w-md mx-auto">
                Ungkapan perasaan yang ditulis dengan penuh ketulusan dan cinta.
              </p>
            </div>

            <div className="space-y-6 max-w-2xl mx-auto">
              {publicLetters.map((letter, i) => (
                <motion.div
                  key={letter.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="letter-card p-7 sm:p-9 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between gap-3 mb-5 pb-3.5 border-b border-pink-100/80">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-love flex items-center justify-center text-white text-lg font-bold shadow-md">
                        {letter.fromName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-sm sm:text-base text-[var(--love-navy)]">
                          {letter.fromName}
                        </p>
                        <p className="text-[11px] text-[var(--love-navy-light)]">
                          {new Date(letter.createdAt).toLocaleDateString("id-ID", { dateStyle: "long" })}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-[var(--love-pink-deep)] font-bold bg-pink-50/90 px-3.5 py-1 rounded-full border border-pink-200 shadow-sm">
                      Surat #{i + 1} 💕
                    </span>
                  </div>

                  <p className="text-[var(--love-navy)] font-handwriting text-2xl sm:text-3xl leading-relaxed whitespace-pre-line">
                    "{letter.message}"
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* ━━ 5. WISHLIST & RENCANA IMPIAN ━━ */}
        {hasWishlist && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="text-center">
              <div className="inline-block mb-3">
                <div className="rounded-3xl p-2.5 bg-white/80 backdrop-blur-md border border-purple-200/70 shadow-sm inline-flex items-center gap-2">
                  <img src={getGif(5)} alt="" width={60} height={60} className="rounded-2xl object-contain" draggable={false} />
                  <span className="text-xs font-bold text-[var(--love-purple-deep)] pr-3">Rencana Kita Berdua 🎯</span>
                </div>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--love-navy)] mb-2">
                Wishlist & Impian Berdua 🌟
              </h2>
              <p className="text-xs sm:text-sm text-[var(--love-navy-light)] max-w-md mx-auto">
                Daftar impian, tempat liburan, dan petualangan yang ingin kami wujudkan bersama.
              </p>
            </div>

            <div className="max-w-lg mx-auto space-y-4">
              {/* Progress summary */}
              <div className="love-card-premium p-5 border border-pink-200/60 shadow-md">
                <div className="flex items-center justify-between text-xs font-bold text-[var(--love-navy)] mb-2">
                  <span>Pencapaian Impian</span>
                  <span className="text-gradient-royal">
                    {page.wishlist.filter((w) => w.done).length} dari {page.wishlist.length} Tercapai ✨
                  </span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-love transition-all duration-700 rounded-full"
                    style={{
                      width:
                        (page.wishlist.filter((w) => w.done).length / (page.wishlist.length || 1)) * 100 + "%",
                    }}
                  />
                </div>
              </div>

              {/* Items */}
              <div className="space-y-3">
                {page.wishlist.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                    className={`love-card p-4 sm:p-5 flex items-center gap-3.5 border ${
                      item.done
                        ? "bg-emerald-50/70 border-emerald-200/80"
                        : "border-white/80"
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                        item.done ? "bg-gradient-love border-transparent" : "border-slate-300"
                      }`}
                    >
                      {item.done && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <span
                      className={`flex-1 text-sm font-medium ${
                        item.done ? "line-through text-slate-400 font-normal" : "text-[var(--love-navy)] font-bold"
                      }`}
                    >
                      {item.text}
                    </span>
                    {item.done && (
                      <span className="text-[11px] font-bold text-emerald-600 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                        Tercapai ✓
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* ━━ 6. SOUNDTRACK LAGU FAVORIT ━━ */}
        {hasSongs && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="text-center">
              <div className="inline-block mb-3">
                <div className="rounded-3xl p-2.5 bg-white/80 backdrop-blur-md border border-blue-200/70 shadow-sm inline-flex items-center gap-2">
                  <img src={getGif(2)} alt="" width={60} height={60} className="rounded-2xl object-contain" draggable={false} />
                  <span className="text-xs font-bold text-blue-600 pr-3">Melodi Kenangan 🎵</span>
                </div>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--love-navy)] mb-2">
                Soundtrack Kisah Kami 🎵
              </h2>
              <p className="text-xs sm:text-sm text-[var(--love-navy-light)] max-w-md mx-auto">
                Lagu-lagu yang selalu mengingatkan kami pada momen-momen terindah.
              </p>
            </div>

            <div className="space-y-6 max-w-2xl mx-auto">
              {page.songs.map((song, i) => {
                const embedUrl = song.youtubeUrl ? getYouTubeEmbedUrl(song.youtubeUrl) : null;
                return (
                  <motion.div
                    key={song.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="love-card p-6 sm:p-7 border border-white/80 shadow-md"
                  >
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center text-white shadow-love flex-shrink-0">
                        <Music className="w-6 h-6 animate-pulse" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-base sm:text-lg text-[var(--love-navy)]">
                          {song.title}
                        </h3>
                        {song.artist && (
                          <p className="text-xs text-[var(--love-navy-light)] font-medium">{song.artist}</p>
                        )}
                      </div>
                    </div>

                    {embedUrl ? (
                      <div className="rounded-2xl overflow-hidden aspect-video shadow-md border border-slate-100">
                        <iframe
                          src={embedUrl}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          title={song.title}
                        />
                      </div>
                    ) : song.youtubeUrl ? (
                      <a
                        href={song.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-bold text-[var(--love-blue-deep)] hover:underline bg-blue-50 px-4 py-2.5 rounded-xl border border-blue-200 shadow-sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Buka & Dengarkan di YouTube</span>
                      </a>
                    ) : null}
                  </motion.div>
                );
              })}
            </div>
          </motion.section>
        )}

      </div>

      {/* ━━ FULL PREVIEW LIGHTBOX MODAL ━━ */}
      <AnimatePresence>
        {selectedPhoto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPhoto(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              className="relative z-10 max-w-2xl w-full love-card p-4 sm:p-6 shadow-2xl overflow-hidden"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[var(--love-navy)] transition-colors z-20 shadow-md"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="rounded-2xl overflow-hidden max-h-[70vh] mb-4 bg-slate-100 flex items-center justify-center">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.caption || "Foto"}
                  className="w-full h-full object-contain max-h-[70vh]"
                />
              </div>
              {selectedPhoto.caption && (
                <p className="text-center font-handwriting text-2xl text-[var(--love-navy)] font-bold">
                  "{selectedPhoto.caption}"
                </p>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ━━ ROMANTIC FOOTER ━━ */}
      <footer className="text-center pt-20 pb-10 px-4 border-t border-white/60 bg-white/40 backdrop-blur-md mt-24">
        <div className="flex justify-center mb-5">
          <div className="rounded-3xl p-3 bg-white/80 backdrop-blur-md border border-pink-200/60 shadow-love inline-block">
            <img src={getGif(15)} alt="Couple Mascot" width={130} className="drop-shadow-md rounded-2xl" draggable={false} />
          </div>
        </div>
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-love flex items-center justify-center shadow-md">
            <Heart className="w-4 h-4 text-white fill-white animate-heart-beat" />
          </div>
          <span className="font-display font-bold text-lg text-[var(--love-navy)]">LoveStory</span>
        </div>
        <p className="text-[var(--love-navy-light)] text-xs flex items-center justify-center gap-1.5 font-medium">
          Dibuat dengan <Heart className="w-3.5 h-3.5 text-[var(--love-pink-deep)] fill-[var(--love-pink-deep)] animate-heart-beat" /> untuk{" "}
          <strong className="text-[var(--love-navy)]">{page.title ?? "Kisah Cinta Berdua"}</strong>
        </p>
      </footer>
    </div>
  );
}
