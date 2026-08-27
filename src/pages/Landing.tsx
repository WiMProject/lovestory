// ============================================
// LoveStory — Landing Page (Ultra Premium Romantic Aesthetic v2)
// ============================================

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Heart, Image, Clock, Music, BookOpen, CheckSquare,
  ArrowRight, Sparkles, Star, Share2, Zap, CheckCircle2
} from "lucide-react";
import { SparklesCore } from "@/components/aceternity/SparklesCore";
import { FloatingHearts } from "@/components/aceternity/FloatingElements";
import { useAppStore } from "@/store/useAppStore";
import { getGif } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

export default function LandingPage() {
  const { t, currentUser } = useAppStore();

  const features = [
    {
      icon: Image,
      gradient: "from-pink-500 to-rose-400",
      glow: "rgba(236,72,153,0.3)",
      title: "Galeri Kenangan",
      desc: "Simpan foto-foto terbaik perjalanan cinta kalian dalam tampilan polaroid yang estetik dan rapi.",
      badge: "📸 Visual",
      badgeBg: "bg-pink-100 text-pink-700",
    },
    {
      icon: Clock,
      gradient: "from-violet-500 to-purple-400",
      glow: "rgba(168,85,247,0.3)",
      title: "Timeline Momen",
      desc: "Catat tanggal penting dari pertama kali kencan, jadian, hingga liburan pertama berdua.",
      badge: "📅 Journey",
      badgeBg: "bg-violet-100 text-violet-700",
    },
    {
      icon: BookOpen,
      gradient: "from-blue-500 to-cyan-400",
      glow: "rgba(59,130,246,0.3)",
      title: "Surat Cinta",
      desc: "Tulis pesan manis dari lubuk hati terdalam, bisa dibuat rahasia khusus hanya untuk pasanganmu.",
      badge: "💌 Romantis",
      badgeBg: "bg-blue-100 text-blue-700",
    },
    {
      icon: CheckSquare,
      gradient: "from-pink-500 to-purple-500",
      glow: "rgba(236,72,153,0.25)",
      title: "Wishlist Impian",
      desc: "Daftar mimpi dan rencana traveling atau kuliner bareng yang ingin kalian wujudkan bersama.",
      badge: "✨ Bucket List",
      badgeBg: "bg-rose-100 text-rose-700",
    },
    {
      icon: Music,
      gradient: "from-purple-500 to-indigo-500",
      glow: "rgba(168,85,247,0.28)",
      title: "Soundtrack Kisah",
      desc: "Sematkan lagu kenangan dari YouTube yang selalu mengingatkanmu pada momen indah bersamanya.",
      badge: "🎵 Musik",
      badgeBg: "bg-indigo-100 text-indigo-700",
    },
    {
      icon: Share2,
      gradient: "from-amber-400 to-pink-500",
      glow: "rgba(251,191,36,0.3)",
      title: "Halaman Web Eksklusif",
      desc: "Dapatkan tautan link website unik milik kalian berdua yang bisa dibuka kapan saja di mana saja.",
      badge: "🔗 Custom Link",
      badgeBg: "bg-amber-100 text-amber-700",
    },
  ];

  const steps = [
    {
      num: "01",
      title: "Buat Akun & Dapatkan Kode",
      desc: "Daftar secara gratis dalam 30 detik dan dapatkan kode undangan unik akunmu untuk dibagikan.",
      gif: 6,
      emoji: "✨",
      tag: "Mulai Gratis",
      color: "from-pink-500 to-purple-500",
      chips: ["⚡ 30 Detik", "🔑 Kode Unik", "💯 Gratis"],
    },
    {
      num: "02",
      title: "Hubungkan dengan Pasangan",
      desc: "Bagikan kode ke pasanganmu agar akun kalian langsung terhubung dan sinkron secara realtime.",
      gif: 9,
      emoji: "💕",
      tag: "Terhubung",
      color: "from-purple-500 to-blue-500",
      chips: ["🔗 1 Kode", "⚡ Realtime", "🔒 Privat"],
    },
    {
      num: "03",
      title: "Abadikan Semua Kenangan",
      desc: "Isi galeri foto, timeline tanggal jadian, surat cinta & wishlist, lalu bagikan ke dunia!",
      gif: 3,
      emoji: "🌟",
      tag: "Buat Kenangan",
      color: "from-blue-500 to-pink-500",
      chips: ["📸 Galeri", "💌 Surat Cinta", "🌐 Link Eksklusif"],
    },
  ];


  const testimonials = [
    { names: "Wildan & Hana", quote: "Website ini bikin aku nangis terharu. Semua momen kita tersimpan indah! 😭💕", stars: 5 },
    { names: "Dimas & Sinta", quote: "Hadiah paling romantis yang pernah aku kasih ke dia. Dia suka banget!", stars: 5 },
    { names: "Budi & Fara", quote: "Desainnya cantik banget! Setiap hari kami buka bareng sambil nostalgia 🥰", stars: 5 },
  ];

  return (
    <div className="min-h-screen bg-hero overflow-hidden">
      <FloatingHearts count={16} opacity={0.09} />

      {/* ━━ HERO SECTION ━━ */}
      <section className="relative min-h-[96vh] flex items-center justify-center px-4 pt-24 pb-16">
        {/* Background orbs */}
        <div className="hero-orb hero-orb-pink absolute top-16 -left-36 opacity-65" />
        <div className="hero-orb hero-orb-blue absolute -bottom-24 -right-36 opacity-55" />
        <div className="hero-orb hero-orb-purple absolute top-1/2 right-8 opacity-45" />
        <div className="hero-orb hero-orb-peach absolute bottom-32 left-1/4 opacity-35" />

        {/* Sparkles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <SparklesCore particleDensity={45} particleColor="#F472B6" minSize={0.4} maxSize={1.3} speed={0.35} />
        </div>

        {/* Mesh pattern */}
        <div className="absolute inset-0 mesh-pattern pointer-events-none" />

        {/* Floating GIFs on Desktop */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.9 }}
          className="hidden xl:block absolute left-8 top-1/2 -translate-y-1/2 pointer-events-none"
        >
          <div className="rounded-3xl p-3 bg-white/40 backdrop-blur-md border-2 border-pink-200/60 shadow-love">
            <img src={getGif(1)} alt="" width={195} className="drop-shadow-xl rounded-2xl" draggable={false} />
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.9 }}
          className="hidden xl:block absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none"
        >
          <div className="rounded-3xl p-3 bg-white/40 backdrop-blur-md border-2 border-purple-200/60 shadow-love">
            <img src={getGif(2)} alt="" width={195} className="drop-shadow-xl rounded-2xl" draggable={false} />
          </div>
        </motion.div>

        <div className="max-w-5xl mx-auto w-full">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            {/* Top Badge */}
            <motion.div variants={fadeUp} className="inline-flex items-center justify-center mb-8">
              <span className="glass-pink px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-[var(--love-pink-deep)] flex items-center gap-2.5 shadow-love-pink border border-pink-300/60">
                <Sparkles className="w-4 h-4 animate-sparkle" />
                <span>Website Kenangan Digital untuk Pasangan</span>
                <Heart className="w-3.5 h-3.5 fill-current animate-heart-beat" />
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 variants={fadeUp} className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 tracking-tight">
              <span className="text-[var(--love-navy)]">{t("landing", "hero_title")} </span>
              <br className="hidden sm:inline" />
              <span className="text-gradient-royal">{t("landing", "hero_title_2")}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p variants={fadeUp} className="text-base sm:text-lg lg:text-xl text-[var(--love-navy-light)] max-w-2xl mx-auto mb-12 leading-relaxed">
              {t("landing", "hero_subtitle")}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to={currentUser ? "/dashboard" : "/register"}
                  className="btn-love flex items-center justify-center gap-2.5 text-base px-10 py-4 w-full sm:w-auto"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>{t("landing", "cta_start")}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <a
                  href="#how-it-works"
                  className="btn-outline-love flex items-center justify-center gap-2 text-base px-8 py-4 w-full sm:w-auto"
                >
                  <Zap className="w-4 h-4" />
                  <span>Lihat Cara Kerjanya</span>
                </a>
              </motion.div>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={fadeUp}
              className="flex items-center justify-center gap-8 sm:gap-14 text-center"
            >
              {[
                { val: "10K+", label: "Pasangan" },
                { val: "99%", label: "Puas" },
                { val: "100%", label: "Gratis" },
              ].map((s, i) => (
                <div key={i}>
                  <div className="font-display font-bold text-3xl text-gradient">{s.val}</div>
                  <div className="text-xs text-[var(--love-navy-light)] font-semibold uppercase tracking-wider mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ━━ MOCKUP PREVIEW CARD ━━ */}
      <section className="py-4 px-4 -mt-6">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 55, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-[32px] overflow-hidden shadow-2xl border border-white/40"
            style={{ background: "linear-gradient(145deg, #EC4899 0%, #A855F7 45%, #6366F1 75%, #3B82F6 100%)" }}
          >
            {/* Sparkles layer */}
            <div className="absolute inset-0 pointer-events-none">
              <SparklesCore particleDensity={35} particleColor="rgba(255,255,255,0.85)" minSize={0.3} maxSize={1.1} />
            </div>
            {/* Dot mesh overlay */}
            <div className="absolute inset-0 opacity-[0.12] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
            {/* Top shine */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/40" />

            <div className="relative z-10 text-white p-7 sm:p-9">

              {/* ── Top status bar ── */}
              <div className="flex items-center justify-between gap-3 mb-7 flex-wrap">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-[11px] font-bold border border-white/20 shadow-sm">
                  <Heart className="w-3.5 h-3.5 fill-white animate-heart-beat" />
                  <span>Bersama Sejak 14 Feb 2025</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3.5 py-2 rounded-full text-[11px] font-bold border border-white/20 shadow-sm">
                  <Star className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
                  <span>LoveStory Verified ✨</span>
                </div>
              </div>

              {/* ── Couple names ── */}
              <div className="flex items-center justify-center gap-4 sm:gap-8 mb-7">
                {/* Wildan */}
                <motion.div
                  whileHover={{ scale: 1.06 }}
                  className="flex flex-col items-center gap-2.5"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/25 backdrop-blur-md border-2 border-white/40 flex items-center justify-center text-3xl sm:text-4xl font-bold font-display shadow-lg">
                    W
                  </div>
                  <div className="px-5 py-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30">
                    <span className="font-display font-bold text-base sm:text-lg">Wildan</span>
                  </div>
                </motion.div>

                {/* Heart animation */}
                <div className="flex flex-col items-center gap-1">
                  <div className="text-4xl sm:text-5xl animate-heart-beat drop-shadow-lg">💕</div>
                  <span className="text-[10px] font-bold text-white/70 tracking-widest uppercase">Cinta</span>
                </div>

                {/* Hana */}
                <motion.div
                  whileHover={{ scale: 1.06 }}
                  className="flex flex-col items-center gap-2.5"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/25 backdrop-blur-md border-2 border-white/40 flex items-center justify-center text-3xl sm:text-4xl font-bold font-display shadow-lg">
                    H
                  </div>
                  <div className="px-5 py-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30">
                    <span className="font-display font-bold text-base sm:text-lg">Hana</span>
                  </div>
                </motion.div>
              </div>

              {/* ── Stats ── */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { val: "365+", label: "Hari Bersama", icon: "🗓️" },
                  { val: "12", label: "Bulan Cinta", icon: "💖" },
                  { val: "∞", label: "Kenangan", icon: "✨" },
                ].map((s, i) => (
                  <div key={i} className="stat-pill flex flex-col items-center gap-0.5">
                    <span className="text-base mb-0.5">{s.icon}</span>
                    <span className="font-display font-bold text-2xl sm:text-3xl text-white block leading-none">{s.val}</span>
                    <span className="text-[10px] sm:text-xs text-white/75 font-semibold uppercase tracking-wide">{s.label}</span>
                  </div>
                ))}
              </div>

              {/* ── Fake gallery dots ── */}
              <div className="flex items-center justify-center gap-2 mb-5">
                {["📸", "🌸", "🎉", "🌅", "💝"].map((emoji, i) => (
                  <div key={i} className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-sm shadow-sm flex-shrink-0">
                    {emoji}
                  </div>
                ))}
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-xs font-bold shadow-sm">
                  +12
                </div>
              </div>

              {/* ── Love quote ── */}
              <div className="bg-white/15 backdrop-blur-md rounded-2xl px-5 py-4 border border-white/25 text-center">
                <p className="font-handwriting text-lg sm:text-xl text-white/95 leading-relaxed italic">
                  "Setiap detik bersamamu adalah cerita terindah dalam hidupku 💫"
                </p>
                <p className="text-[10px] text-white/60 mt-2 font-semibold tracking-widest uppercase">— Wildan untuk Hana</p>
              </div>

            </div>
          </motion.div>
        </div>
      </section>

      {/* ━━ HOW IT WORKS ━━ */}
      <section id="how-it-works" className="py-28 px-4 relative overflow-hidden">
        {/* Soft mesh background */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse at 20% 50%, rgba(249,168,212,0.12) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(167,139,250,0.12) 0%, transparent 60%)"
        }} />

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="text-center mb-20"
          >
            <span className="glass-pink inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[var(--love-pink-deep)] mb-5 shadow-love-pink border border-pink-200">
              <Zap className="w-3.5 h-3.5 animate-sparkle" /> Langkah Sederhana
            </span>
            <h2 className="section-title mb-4">Cara Memulai LoveStory Kalian</h2>
            <p className="section-subtitle max-w-xl mx-auto">
              Hanya perlu <strong className="text-[var(--love-pink-deep)]">3 langkah mudah</strong> untuk mulai mengabadikan momen cinta berdua 💕
            </p>
          </motion.div>

          {/* Steps grid */}
          <div className="grid md:grid-cols-3 gap-6 relative">

            {/* Desktop connector line */}
            <div className="hidden md:block absolute top-[88px] left-[33%] right-[33%] h-0.5 pointer-events-none z-0"
              style={{ background: "linear-gradient(to right, rgba(236,72,153,0.35), rgba(168,85,247,0.35), rgba(59,130,246,0.35))" }}
            />

            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 45, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.18, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative flex flex-col items-center text-center group"
                style={{ zIndex: 1 }}
              >
                {/* Card */}
                <div
                  className="w-full rounded-[28px] p-7 pt-6 relative overflow-hidden transition-all duration-500"
                  style={{
                    background: "rgba(255,255,255,0.92)",
                    border: "1.5px solid rgba(255,255,255,0.95)",
                    boxShadow: "0 6px 32px rgba(168,85,247,0.10), 0 1px 4px rgba(0,0,0,0.04)",
                    backdropFilter: "blur(28px)",
                  }}
                >
                  {/* Top gradient stripe */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${s.color} rounded-t-[28px]`} />

                  {/* Hover glow background */}
                  <div className={`absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${s.color}`}
                    style={{ opacity: 0, mixBlendMode: "overlay" }}
                  />
                  <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-all duration-500"
                    style={{ background: i === 0 ? "rgba(236,72,153,0.5)" : i === 1 ? "rgba(168,85,247,0.5)" : "rgba(59,130,246,0.5)" }}
                  />

                  {/* Step number badge */}
                  <div className="relative flex justify-center mb-6">
                    {/* Outer ring glow */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${s.color} opacity-25 blur-lg scale-150 pointer-events-none`} />
                    <div className={`relative w-[60px] h-[60px] rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center shadow-love group-hover:scale-110 group-hover:rotate-6 transition-all duration-400`}>
                      <span className="font-display font-bold text-xl text-white">{s.num}</span>
                    </div>
                    {/* Arrow connector for desktop */}
                    {i < steps.length - 1 && (
                      <div className="hidden md:flex absolute -right-[calc(50%+12px)] top-1/2 -translate-y-1/2 items-center gap-1 text-[var(--love-pink-mid)] z-10">
                        <div className="w-2 h-2 rounded-full bg-pink-300 animate-pulse" />
                        <ArrowRight className="w-4 h-4" />
                        <div className="w-2 h-2 rounded-full bg-purple-300 animate-pulse delay-200" />
                      </div>
                    )}
                  </div>

                  {/* GIF frame */}
                  <div className="relative flex justify-center mb-6">
                    {/* Glow blob behind GIF */}
                    <div
                      className="absolute inset-0 blur-2xl opacity-40 scale-90 pointer-events-none rounded-full"
                      style={{ background: i === 0 ? "radial-gradient(circle, #F472B6, transparent)" : i === 1 ? "radial-gradient(circle, #A78BFA, transparent)" : "radial-gradient(circle, #60A5FA, transparent)" }}
                    />
                    {/* GIF container */}
                    <div
                      className="relative z-10 rounded-[22px] p-3 transition-all duration-400 group-hover:scale-105"
                      style={{
                        background: "rgba(255,255,255,0.95)",
                        border: i === 0 ? "2px solid rgba(244,114,182,0.40)" : i === 1 ? "2px solid rgba(167,139,250,0.40)" : "2px solid rgba(96,165,250,0.40)",
                        boxShadow: i === 0
                          ? "0 8px 28px rgba(236,72,153,0.18), inset 0 1px 0 rgba(255,255,255,0.9)"
                          : i === 1
                          ? "0 8px 28px rgba(168,85,247,0.18), inset 0 1px 0 rgba(255,255,255,0.9)"
                          : "0 8px 28px rgba(59,130,246,0.18), inset 0 1px 0 rgba(255,255,255,0.9)",
                      }}
                    >
                      <img
                        src={getGif(s.gif)}
                        alt={s.title}
                        className="w-[135px] h-[135px] object-contain rounded-xl"
                        draggable={false}
                      />
                    </div>
                  </div>

                  {/* Emoji badge */}
                  <div className="flex justify-center mb-3">
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                      style={{
                        background: i === 0 ? "rgba(252,231,243,0.9)" : i === 1 ? "rgba(243,232,255,0.9)" : "rgba(219,234,254,0.9)",
                        color: i === 0 ? "#EC4899" : i === 1 ? "#A855F7" : "#3B82F6",
                        border: i === 0 ? "1px solid rgba(249,168,212,0.5)" : i === 1 ? "1px solid rgba(192,132,252,0.5)" : "1px solid rgba(147,197,253,0.5)",
                      }}
                    >
                      {s.emoji} {s.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-[1.1rem] text-[var(--love-navy)] mb-2.5 group-hover:text-gradient-royal transition-all leading-tight">
                    {s.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[var(--love-navy-light)] leading-relaxed">
                    {s.desc}
                  </p>

                  {/* Mini feature chips */}
                  <div className="flex flex-wrap justify-center gap-1.5 mt-4">
                    {s.chips.map((chip, ci) => (
                      <span key={ci} className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/80 border border-gray-100 text-[var(--love-navy-light)]">
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-center mt-14"
          >
            <Link
              to="/register"
              className="btn-love inline-flex items-center gap-2.5 px-8 py-3.5 text-sm font-bold"
            >
              <Heart className="w-4 h-4 fill-white" />
              Mulai Sekarang — Gratis!
              <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-xs text-[var(--love-navy-light)] mt-3 font-medium">
              ✨ Tidak perlu kartu kredit • Selesai dalam 1 menit
            </p>
          </motion.div>
        </div>
      </section>


      {/* ━━ FEATURES SECTION ━━ */}
      <section id="features" className="py-28 px-4 relative">
        <div className="absolute inset-0 dot-pattern opacity-50 pointer-events-none" />
        <div className="max-w-6xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="text-center mb-16"
          >
            <span className="glass-purple inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-bold text-[var(--love-purple-deep)] mb-4 shadow-sm border border-purple-200">
              <Sparkles className="w-3.5 h-3.5" /> Fitur Lengkap
            </span>
            <h2 className="section-title mb-3">Semua yang Kalian Butuhkan</h2>
            <p className="section-subtitle">Dirancang khusus dengan estetika romantis dan fitur interaktif terbaik</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.09, duration: 0.55 }}
                whileHover={{ y: -6 }}
                className="love-card p-7 group flex flex-col relative overflow-hidden"
              >
                {/* Hover gradient bg */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${f.gradient} rounded-3xl`} style={{ opacity: 0 }} />
                {/* Subtle corner glow */}
                <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500" style={{ background: f.glow }} />

                <div className="flex items-start justify-between mb-5">
                  <div
                    className={`w-13 h-13 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-md p-3`}
                  >
                    <f.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${f.badgeBg}`}>
                    {f.badge}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-[var(--love-navy)] mb-2 group-hover:text-gradient-royal transition-all">
                  {f.title}
                </h3>
                <p className="text-sm text-[var(--love-navy-light)] leading-relaxed flex-1">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ TESTIMONIALS ━━ */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="glass-pink inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-bold text-[var(--love-pink-deep)] mb-4 shadow-sm border border-pink-200">
              <Heart className="w-3.5 h-3.5 fill-current" /> Kata Mereka
            </span>
            <h2 className="section-title mb-3">Dipercaya Ribuan Pasangan</h2>
            <p className="section-subtitle">Bergabung bersama pasangan-pasangan yang sudah merasakan keajaibannya 💕</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="love-card-glow p-7 flex flex-col"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.stars)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="font-handwriting text-lg text-[var(--love-navy)] leading-relaxed flex-1 mb-5 italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
                    {t.names.split(" & ")[0].charAt(0)}
                  </div>
                  <span className="font-bold text-sm text-[var(--love-navy)]">
                    {t.names} <span className="text-[var(--love-pink-deep)]">💕</span>
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ CTA BANNER ━━ */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[40px] py-20 sm:py-24 px-6 sm:px-16 text-center shadow-2xl border border-white/50"
            style={{ background: "linear-gradient(135deg, #EC4899 0%, #A855F7 45%, #3B82F6 100%)" }}
          >
            {/* Stars sparkle */}
            <div className="absolute inset-0 pointer-events-none">
              <SparklesCore particleDensity={25} particleColor="rgba(255,255,255,0.8)" minSize={0.3} maxSize={1.1} />
            </div>
            {/* Mesh */}
            <div className="absolute inset-0 opacity-15" style={{ backgroundImage: "radial-gradient(circle at 30% 30%, white 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

            {/* Framed Side Stickers (Desktop only, scaled and fitted 100% inside) */}
            <div className="absolute left-6 xl:left-10 top-1/2 -translate-y-1/2 pointer-events-none hidden xl:block">
              <div className="rounded-[24px] p-2.5 bg-white/95 backdrop-blur-md border-2 border-white/90 shadow-2xl -rotate-6">
                <img src={getGif(4)} alt="" width={110} className="rounded-xl object-contain" draggable={false} />
                <p className="text-[9px] font-bold text-[var(--love-pink-deep)] mt-1">💕 Selamanya</p>
              </div>
            </div>
            <div className="absolute right-6 xl:right-10 top-1/2 -translate-y-1/2 pointer-events-none hidden xl:block">
              <div className="rounded-[24px] p-2.5 bg-white/95 backdrop-blur-md border-2 border-white/90 shadow-2xl rotate-6">
                <img src={getGif(5)} alt="" width={110} className="rounded-xl object-contain" draggable={false} />
                <p className="text-[9px] font-bold text-[var(--love-purple-deep)] mt-1">✨ Buat Berdua</p>
              </div>
            </div>

            <div className="relative z-10 max-w-lg mx-auto">
              <div className="text-5xl mb-5 animate-heart-beat inline-block">💕</div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mb-4 leading-tight">
                Mulai Abadikan Kisah Cinta Kalian Hari Ini
              </h2>
              <p className="text-white/90 mb-8 text-base sm:text-lg leading-relaxed">
                Gratis untuk digunakan. Buat website kenangan yang bisa kalian kenang selamanya.
              </p>

              {/* Features list */}
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                {["100% Gratis", "Siap dalam 1 Menit", "Desain Premium"].map((f, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-4 py-2 rounded-full border border-white/30">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {f}
                  </span>
                ))}
              </div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to={currentUser ? "/dashboard" : "/register"}
                  className="inline-flex items-center gap-2.5 bg-white text-[var(--love-pink-deep)] font-bold px-10 py-4 rounded-full hover:shadow-2xl transition-all text-base shadow-xl"
                >
                  <Heart className="w-4 h-4 fill-[var(--love-pink-deep)]" />
                  <span>{t("landing", "cta_start")}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ━━ FOOTER ━━ */}
      <footer className="text-center py-14 px-4 border-t border-pink-100/60" style={{ background: "rgba(255,250,255,0.70)", backdropFilter: "blur(20px)" }}>
        <div className="flex items-center justify-center gap-2.5 mb-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center shadow-md">
            <Heart className="w-4.5 h-4.5 text-white fill-white animate-heart-beat" />
          </div>
          <span className="text-[var(--love-navy)] font-display text-xl font-bold text-gradient-royal">LoveStory</span>
        </div>
        <p className="text-xs text-[var(--love-navy-light)] mb-1.5">
          Dibuat dengan cinta untuk semua pasangan di seluruh dunia. 💕
        </p>
        <p className="text-[11px] opacity-45 text-[var(--love-navy-light)]">© 2026 LoveStory. All rights reserved.</p>
      </footer>
    </div>
  );
}