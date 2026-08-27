// ============================================
// LoveStory — Auth Pages (Login & Register — Ultra Dreamy Aesthetic v3 Fixed)
// ============================================

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart, Mail, Lock, User, Eye, EyeOff,
  ArrowRight, Sparkles, Shield, CheckCircle2, Star, Wand2
} from "lucide-react";
import { registerUser, loginUser, ensureUserProfile } from "@/firebase/auth";
import { useAppStore } from "@/store/useAppStore";
import { getGif } from "@/lib/utils";
import { FloatingHearts } from "@/components/aceternity/FloatingElements";
import { SparklesCore } from "@/components/aceternity/SparklesCore";

// ── Petal Confetti Background ──
function PetalLayer() {
  const petals = ["🌸", "🌺", "✨", "💕", "🌸", "💫", "🌸", "✿", "💕", "🌸", "⭐", "🦋"];
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {petals.map((p, i) => (
        <div
          key={i}
          className="petal"
          style={{
            left: `${(i * 9 + 3) % 100}%`,
            "--petal-size": `${12 + (i % 5) * 5}px`,
            "--duration": `${8 + (i % 6) * 1.5}s`,
            "--delay": `${(i * 0.9) % 8}s`,
          } as React.CSSProperties}
        >
          {p}
        </div>
      ))}
    </div>
  );
}

// ── LOGIN PAGE ───────────────────────────────────

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { t, setCurrentUser } = useAppStore();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const fbUser = await loginUser(email, password);
      const profile = await ensureUserProfile(fbUser);
      setCurrentUser(profile);
      navigate("/dashboard");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Login gagal";
      setError(
        msg.includes("invalid") || msg.includes("wrong") || msg.includes("user-not-found")
          ? "Email atau kata sandi salah. Silakan periksa kembali."
          : msg
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      gif={getGif(7)}
      sideTitle="Selamat Datang Kembali 💕"
      sideSubtitle="Lanjutkan menulis kisah cinta kalian yang indah dan abadikan setiap momen berharga bersama."
      sideFeatures={[
        "Website kenangan eksklusif berdua",
        "Galeri foto & timeline perjalanan cinta",
        "Surat cinta & wishlist impian bersama",
      ]}
    >
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 250, damping: 15, delay: 0.1 }}
          className="relative mx-auto mb-5 flex items-center justify-center"
          style={{ width: 72, height: 72 }}
        >
          <div className="w-[72px] h-[72px] rounded-3xl bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 flex items-center justify-center shadow-love">
            <Heart className="w-9 h-9 text-white fill-white animate-heart-beat" />
          </div>
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-pink-400 to-purple-500 opacity-40 blur-xl scale-125 pointer-events-none" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display text-3xl sm:text-4xl font-bold text-gradient-royal mb-2"
        >
          {t("auth", "login_title")}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-[var(--love-navy-light)] text-sm"
        >
          {t("auth", "no_account")}{" "}
          <Link to="/register" className="text-[var(--love-pink-deep)] font-bold hover:text-purple-600 transition-colors underline underline-offset-2">
            {t("auth", "register")}
          </Link>
        </motion.p>
      </div>

      {/* Form */}
      <form onSubmit={handleLogin} className="space-y-5">
        <AnimatePresence>
          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.95, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="p-4 rounded-2xl text-sm text-rose-700 bg-rose-50/90 border border-rose-200 text-center font-medium flex items-center gap-2 justify-center"
            >
              <span className="text-base">💔</span>
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 }}>
          <InputField
            label="Email"
            icon={<Mail className="w-[18px] h-[18px]" />}
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="wildan@email.com"
            required
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.42 }}>
          <InputField
            label="Kata Sandi"
            icon={<Lock className="w-[18px] h-[18px]" />}
            type={showPass ? "text" : "password"}
            value={password}
            onChange={setPassword}
            placeholder="Minimal 6 karakter"
            required
            rightEl={
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="text-[var(--love-navy-light)] hover:text-[var(--love-pink-deep)] transition-colors p-1 rounded-lg hover:bg-pink-50"
                aria-label="Toggle password visibility"
              >
                {showPass ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
              </button>
            }
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.50 }}>
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-love w-full py-[14px] text-sm sm:text-base flex items-center justify-center gap-2 mt-1"
          >
            {loading ? (
              <span className="animate-spin w-5 h-5 border-2 border-white/40 border-t-white rounded-full" />
            ) : (
              <>
                <Heart className="w-4 h-4 fill-white" />
                <span>{t("auth", "login_btn")}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </motion.button>
        </motion.div>
      </form>

      {/* Divider */}
      <div className="heart-divider mt-7">
        <span className="text-[10px] font-bold text-[var(--love-navy-light)] tracking-widest uppercase px-2 whitespace-nowrap">
          Aman & Gratis
        </span>
      </div>

      {/* Badges */}
      <div className="flex items-center justify-center gap-4 text-[11px] text-[var(--love-navy-light)]">
        <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> 100% Gratis</span>
        <span className="w-1 h-1 rounded-full bg-pink-200" />
        <span className="flex items-center gap-1"><Shield className="w-3 h-3 text-[var(--love-purple-deep)]" /> Data Aman</span>
        <span className="w-1 h-1 rounded-full bg-pink-200" />
        <span className="flex items-center gap-1"><Heart className="w-3 h-3 text-[var(--love-pink-deep)] fill-current" /> Eksklusif</span>
      </div>
    </AuthLayout>
  );
}

// ── REGISTER PAGE ────────────────────────────────

export function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { t, setCurrentUser } = useAppStore();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      setError("Kata sandi minimal 6 karakter");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const user = await registerUser(email, password, name);
      setCurrentUser(user);
      navigate("/dashboard");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Registrasi gagal";
      setError(msg.includes("email-already") ? "Email sudah terdaftar. Silakan login." : msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      gif={getGif(8)}
      sideTitle="Mulai Kisah Cinta Kalian ✨"
      sideSubtitle="Buat halaman website kenangan berdua, bagikan kode ke pasangan, dan abadikan momen selamanya."
      sideFeatures={[
        "Buat & bagikan ke pasangan dalam 1 menit",
        "Tidak perlu keahlian teknis apapun",
        "Tampilan premium & estetik otomatis",
      ]}
      reverse
    >
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0, rotate: 20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 250, damping: 15, delay: 0.1 }}
          className="relative mx-auto mb-5 flex items-center justify-center"
          style={{ width: 72, height: 72 }}
        >
          <div className="w-[72px] h-[72px] rounded-3xl bg-gradient-to-br from-purple-500 via-pink-500 to-rose-400 flex items-center justify-center shadow-love">
            <Wand2 className="w-9 h-9 text-white animate-sparkle" />
          </div>
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-400 to-pink-500 opacity-40 blur-xl scale-125 pointer-events-none" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display text-3xl sm:text-4xl font-bold text-gradient-royal mb-2"
        >
          {t("auth", "register_title")}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-[var(--love-navy-light)] text-sm"
        >
          {t("auth", "have_account")}{" "}
          <Link to="/login" className="text-[var(--love-pink-deep)] font-bold hover:text-purple-600 transition-colors underline underline-offset-2">
            {t("auth", "login")}
          </Link>
        </motion.p>
      </div>

      {/* Form */}
      <form onSubmit={handleRegister} className="space-y-4">
        <AnimatePresence>
          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.95, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="p-4 rounded-2xl text-sm text-rose-700 bg-rose-50/90 border border-rose-200 text-center font-medium flex items-center gap-2 justify-center"
            >
              <span className="text-base">💔</span>
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.30 }}>
          <InputField
            label="Nama Kamu"
            icon={<User className="w-[18px] h-[18px]" />}
            type="text"
            value={name}
            onChange={setName}
            placeholder="Contoh: Wildan atau Hana"
            required
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.38 }}>
          <InputField
            label="Email"
            icon={<Mail className="w-[18px] h-[18px]" />}
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="wildan@email.com"
            required
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.46 }}>
          <InputField
            label="Kata Sandi"
            icon={<Lock className="w-[18px] h-[18px]" />}
            type={showPass ? "text" : "password"}
            value={password}
            onChange={setPassword}
            placeholder="Minimal 6 karakter"
            required
            rightEl={
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="text-[var(--love-navy-light)] hover:text-[var(--love-pink-deep)] transition-colors p-1 rounded-lg hover:bg-pink-50"
                aria-label="Toggle password visibility"
              >
                {showPass ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
              </button>
            }
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.54 }}>
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-love w-full py-[14px] text-sm sm:text-base flex items-center justify-center gap-2 mt-1"
          >
            {loading ? (
              <span className="animate-spin w-5 h-5 border-2 border-white/40 border-t-white rounded-full" />
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>{t("auth", "register_btn")}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </motion.button>
        </motion.div>
      </form>

      {/* Divider */}
      <div className="heart-divider mt-7">
        <span className="text-[10px] font-bold text-[var(--love-navy-light)] tracking-widest uppercase px-2 whitespace-nowrap">
          Bergabung Sekarang
        </span>
      </div>

      {/* Badges */}
      <div className="flex items-center justify-center gap-4 text-[11px] text-[var(--love-navy-light)]">
        <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> Gratis Selamanya</span>
        <span className="w-1 h-1 rounded-full bg-pink-200" />
        <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400 fill-amber-400" /> Premium Design</span>
        <span className="w-1 h-1 rounded-full bg-pink-200" />
        <span className="flex items-center gap-1"><Heart className="w-3 h-3 text-[var(--love-pink-deep)] fill-current" /> Eksklusif</span>
      </div>
    </AuthLayout>
  );
}

// ── SHARED LAYOUT ────────────────────────────────

function AuthLayout({
  children,
  gif,
  sideTitle,
  sideSubtitle,
  sideFeatures,
  reverse = false,
}: {
  children: React.ReactNode;
  gif: string;
  sideTitle: string;
  sideSubtitle: string;
  sideFeatures?: string[];
  reverse?: boolean;
}) {
  return (
    <div className="min-h-screen flex items-start justify-center px-4 pt-20 pb-12 relative overflow-x-hidden"
      style={{ background: "linear-gradient(160deg, #FFF0F7 0%, #F5F0FF 35%, #EEF5FF 65%, #FFF0F5 100%)" }}
    >
      {/* Orbs */}
      <div className="hero-orb hero-orb-pink absolute -top-32 -left-32 opacity-50 pointer-events-none" />
      <div className="hero-orb hero-orb-purple absolute -bottom-16 -right-16 opacity-45 pointer-events-none" />
      <div className="hero-orb hero-orb-blue absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20 pointer-events-none" />

      {/* Petal rain */}
      <PetalLayer />
      <FloatingHearts count={10} opacity={0.07} />

      {/* Sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <SparklesCore particleDensity={30} particleColor="#F472B6" minSize={0.3} maxSize={1.0} speed={0.35} />
      </div>
      {/* Dot pattern */}
      <div className="absolute inset-0 dot-pattern opacity-25 pointer-events-none" />

      <div className={`max-w-5xl w-full flex items-center gap-10 xl:gap-16 relative z-10 mt-4
        ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"} flex-col`}
      >
        {/* ── Decorative Side ── */}
        <div className="hidden lg:flex flex-1 flex-col items-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.78, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.80, ease: [0.16, 1, 0.3, 1] }}
            className="mb-7 relative"
          >
            {/* Outer glow blob */}
            <div
              className="absolute inset-0 blur-3xl opacity-45 scale-125 pointer-events-none rounded-full"
              style={{ background: "radial-gradient(circle, #F472B6 0%, #A855F7 50%, #60A5FA 100%)" }}
            />
            {/* GIF with glowing frame */}
            <div className="relative z-10 inline-block bg-white/95 rounded-[32px] p-4 border-2 border-pink-200/70 shadow-[0_0_0_8px_rgba(244,114,182,0.12),0_10px_50px_rgba(168,85,247,0.25)]">
              <img src={gif} alt="" width={250} className="drop-shadow-xl rounded-2xl object-contain" draggable={false} />
            </div>
            {/* Corner decorations */}
            <span className="absolute -top-3 -right-2 text-2xl">✨</span>
            <span className="absolute -bottom-2 -left-4 text-2xl">💕</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.55 }}
            className="font-display text-2xl lg:text-3xl font-bold text-gradient-royal mb-3"
          >
            {sideTitle}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.55 }}
            className="text-sm text-[var(--love-navy-light)] max-w-xs leading-relaxed mb-7"
          >
            {sideSubtitle}
          </motion.p>

          {sideFeatures && (
            <motion.ul
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 0.55 }}
              className="space-y-3 text-left w-full max-w-xs"
            >
              {sideFeatures.map((feat, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-[var(--love-navy)]">
                  <div className="w-6 h-6 rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center flex-shrink-0 shadow-sm">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="font-medium">{feat}</span>
                </li>
              ))}
            </motion.ul>
          )}
        </div>

        {/* ── Form Side ── */}
        <div className="flex-1 w-full max-w-[420px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.60, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[32px] p-7 sm:p-9"
            style={{
              background: "linear-gradient(160deg, rgba(255,245,255,0.98) 0%, rgba(248,240,255,0.96) 50%, rgba(255,245,255,0.98) 100%)",
              border: "1.5px solid rgba(249,168,212,0.40)",
              boxShadow: "0 16px 64px rgba(236,72,153,0.14), 0 4px 20px rgba(168,85,247,0.10), inset 0 1px 0 rgba(255,255,255,1)",
              backdropFilter: "blur(40px)",
            }}
          >
            {/* Top gradient accent bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-t-[32px]" />

            {/* Decorative corner blobs */}
            <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-gradient-to-br from-pink-300/20 to-purple-300/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-32 h-32 rounded-full bg-gradient-to-br from-blue-300/20 to-purple-300/20 blur-3xl pointer-events-none" />

            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// ── INPUT FIELD COMPONENT ────────────────────────

function InputField({
  label,
  icon,
  type,
  value,
  onChange,
  placeholder,
  required,
  rightEl,
}: {
  label: string;
  icon: React.ReactNode;
  type: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  required?: boolean;
  rightEl?: React.ReactNode;
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div>
      <label className="block text-[11px] font-bold text-[var(--love-navy)] uppercase tracking-[0.12em] mb-2">
        {label}
      </label>
      <div
        className="relative group flex items-center overflow-hidden transition-all duration-300"
        style={{
          background: focused ? "rgba(255,255,255,1)" : "rgba(255,255,255,0.80)",
          border: focused
            ? "2px solid rgba(236,72,153,0.75)"
            : "2px solid rgba(249,168,212,0.40)",
          borderRadius: 16,
          boxShadow: focused
            ? "0 0 0 5px rgba(236,72,153,0.12), 0 4px 16px rgba(236,72,153,0.10)"
            : "0 2px 8px rgba(168,85,247,0.06)",
        }}
      >
        {/* Left icon */}
        <span
          className="flex-shrink-0 flex items-center justify-center pl-4 pr-3 transition-colors duration-200"
          style={{ color: focused ? "#EC4899" : "#A855F7" }}
        >
          {icon}
        </span>

        {/* Divider line */}
        <div
          className="w-px h-5 flex-shrink-0 transition-colors duration-200 mr-3"
          style={{ background: focused ? "rgba(236,72,153,0.35)" : "rgba(249,168,212,0.40)" }}
        />

        {/* Input */}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="flex-1 py-[13px] pr-3 bg-transparent outline-none text-[var(--love-navy)] text-sm font-medium placeholder:text-[#C4B5CB] placeholder:font-normal min-w-0"
        />

        {/* Right element (eye toggle) */}
        {rightEl && (
          <span className="flex-shrink-0 pr-3">
            {rightEl}
          </span>
        )}
      </div>
    </div>
  );
}