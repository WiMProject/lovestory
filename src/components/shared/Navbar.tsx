// ============================================
// LoveStory — Navbar (Ultra Premium Aesthetic v2)
// ============================================

import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Menu, X, Globe, LogOut, LayoutDashboard, Eye, Edit3, Home, Copy, Check, Sparkles } from "lucide-react";
import { logoutUser } from "@/firebase/auth";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, couple, language, setLanguage, t, reset } = useAppStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = async () => {
    setMenuOpen(false);
    await logoutUser();
    reset();
    navigate("/");
  };

  const toggleLang = () => setLanguage(language === "id" ? "en" : "id");
  const isActive = (path: string) => location.pathname === path;

  const copyInvite = async () => {
    if (!currentUser?.inviteCode) return;
    await navigator.clipboard.writeText(currentUser.inviteCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <motion.div
        initial={false}
        animate={scrolled ? { y: 0 } : { y: 0 }}
        className={cn(
          "transition-all duration-500",
          scrolled
            ? "navbar-glass shadow-md"
            : "bg-white/60 backdrop-blur-2xl border-b border-white/50"
        )}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* ── Logo ── */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <motion.div
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-2xl bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 flex items-center justify-center shadow-md group-hover:shadow-love-pink transition-shadow"
              >
                <Heart className="w-5 h-5 text-white fill-white animate-heart-beat" />
              </motion.div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl text-gradient-royal tracking-tight leading-none">
                  LoveStory
                </span>
                <span className="text-[9px] font-semibold text-[var(--love-navy-light)] tracking-[0.18em] uppercase leading-none mt-0.5">
                  ✦ Kenangan Digital ✦
                </span>
              </div>
            </Link>

            {/* ── Desktop Nav Links ── */}
            <div className="hidden md:flex items-center gap-1">
              <NavLink href="/" active={isActive("/")}><Home className="w-3.5 h-3.5" />{t("nav", "home")}</NavLink>
              {currentUser && (
                <>
                  <NavLink href="/dashboard" active={isActive("/dashboard")}><LayoutDashboard className="w-3.5 h-3.5" />{t("nav", "dashboard")}</NavLink>
                  {couple?.status === "active" && (
                    <>
                      <NavLink href="/edit" active={isActive("/edit")}><Edit3 className="w-3.5 h-3.5" />{language === "id" ? "Edit Kenangan" : "Edit Story"}</NavLink>
                      {couple.lovePageSlug && (
                        <NavLink href={"/love/" + couple.lovePageSlug} active={isActive("/love/" + couple.lovePageSlug)}>
                          <Eye className="w-3.5 h-3.5" />{t("nav", "lovePage")}
                        </NavLink>
                      )}
                    </>
                  )}
                </>
              )}
            </div>

            {/* ── Right Actions ── */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* Language Toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleLang}
                title="Ganti Bahasa / Switch Language"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-[var(--love-navy-light)] hover:text-[var(--love-purple-deep)] glass border border-white/60 hover:border-purple-200 transition-all"
              >
                <Globe className="w-3.5 h-3.5" />
                {language.toUpperCase()}
              </motion.button>

              {currentUser ? (
                <div className="hidden md:flex items-center gap-2">
                  {/* User pill */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full glass border border-pink-100/80 shadow-sm cursor-default"
                  >
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                      {currentUser.displayName?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-bold text-[var(--love-navy)] leading-tight">
                        {currentUser.displayName || "User"}
                      </span>
                      {currentUser.inviteCode && (
                        <button
                          onClick={copyInvite}
                          title="Klik untuk salin kode"
                          className="text-[10px] text-[var(--love-pink-deep)] font-mono hover:text-purple-600 flex items-center gap-0.5 transition-colors"
                        >
                          {copiedCode
                            ? <><Check className="w-2.5 h-2.5 text-green-600" /><span className="text-green-600 font-sans">Tersalin!</span></>
                            : <><Copy className="w-2.5 h-2.5" /><span>{currentUser.inviteCode}</span></>
                          }
                        </button>
                      )}
                    </div>
                  </motion.div>

                  {/* Logout */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleLogout}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition-all border border-rose-100"
                  >
                    <LogOut className="w-3.5 h-3.5" />{t("nav", "logout")}
                  </motion.button>
                </div>
              ) : (
                <div className="hidden md:flex items-center gap-2">
                  <Link
                    to="/login"
                    className="px-4 py-1.5 rounded-full text-sm font-semibold text-[var(--love-purple-deep)] hover:bg-purple-50 transition-colors"
                  >
                    {t("auth", "login")}
                  </Link>
                  <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/register"
                      className="btn-love text-sm py-2 px-5 flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {t("auth", "register")}
                    </Link>
                  </motion.div>
                </div>
              )}

              {/* Hamburger */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 rounded-xl hover:bg-pink-50 text-[var(--love-navy)] transition-colors border border-white/60 glass"
                aria-label="Toggle navigation menu"
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden"
            style={{ background: "rgba(255,250,255,0.95)", backdropFilter: "blur(32px)", borderBottom: "1px solid rgba(249,168,212,0.30)" }}
          >
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-2">
              {currentUser ? (
                <>
                  {/* User card */}
                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-100/80 shadow-sm mb-1">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-md">
                        {currentUser.displayName?.charAt(0).toUpperCase() || "U"}
                      </div>
                      <div>
                        <p className="font-bold text-[var(--love-navy)] text-sm">{currentUser.displayName}</p>
                        <p className="text-xs text-[var(--love-navy-light)]">{currentUser.email}</p>
                      </div>
                    </div>
                    {currentUser.inviteCode && (
                      <button
                        onClick={copyInvite}
                        className="glass-pink px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold text-[var(--love-pink-deep)] flex items-center gap-1 border border-pink-200/60"
                      >
                        {copiedCode ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3" />}
                        {copiedCode ? "Tersalin!" : currentUser.inviteCode}
                      </button>
                    )}
                  </div>
                  <MobileNavLink href="/" onClick={() => setMenuOpen(false)}><Home className="w-4 h-4" /> {t("nav", "home")}</MobileNavLink>
                  <MobileNavLink href="/dashboard" onClick={() => setMenuOpen(false)}><LayoutDashboard className="w-4 h-4" /> {t("nav", "dashboard")}</MobileNavLink>
                  {couple?.status === "active" && (
                    <>
                      <MobileNavLink href="/edit" onClick={() => setMenuOpen(false)}><Edit3 className="w-4 h-4" /> {language === "id" ? "Edit Kenangan" : "Edit Story"}</MobileNavLink>
                      {couple.lovePageSlug && (
                        <MobileNavLink href={"/love/" + couple.lovePageSlug} onClick={() => setMenuOpen(false)}><Eye className="w-4 h-4" /> {t("nav", "lovePage")}</MobileNavLink>
                      )}
                    </>
                  )}
                  <div className="pt-2 border-t border-pink-100/60 mt-1">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 p-3 rounded-xl text-rose-500 hover:bg-rose-50 transition-colors text-sm font-semibold"
                    >
                      <LogOut className="w-4 h-4" /> {t("nav", "logout")}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <MobileNavLink href="/" onClick={() => setMenuOpen(false)}><Home className="w-4 h-4" /> {t("nav", "home")}</MobileNavLink>
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="p-3 rounded-xl text-center font-semibold text-[var(--love-purple-deep)] hover:bg-purple-50 transition-colors"
                  >
                    {t("auth", "login")}
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    className="btn-love text-center py-3 flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />{t("auth", "register")}
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      to={href}
      className={cn(
        "flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all",
        active
          ? "btn-love shadow-sm text-white"
          : "text-[var(--love-navy-light)] hover:bg-pink-50 hover:text-[var(--love-pink-deep)]"
      )}
    >
      {children}
    </Link>
  );
}

function MobileNavLink({ href, onClick, children }: { href: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <Link
      to={href}
      onClick={onClick}
      className="flex items-center gap-2.5 p-3 rounded-xl text-sm font-semibold text-[var(--love-navy)] hover:bg-pink-50 hover:text-[var(--love-pink-deep)] transition-all"
    >
      {children}
    </Link>
  );
}
