// ============================================
// LoveStory — Studio Editor (Ultra-Responsive & Aesthetic)
// ============================================

import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Image, Clock, BookOpen, CheckSquare, Music,
  Plus, Save, Eye, Trash2, Check, Link2,
  Sparkles, ExternalLink, UploadCloud, AlertCircle, X,
  ArrowLeft, Heart, Lock, Unlock
} from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import {
  updateLovePage,
  addTimelineItem,
  deleteTimelineItem,
  addLoveLetter,
  deleteLoveLetter,
  addWishlistItem,
  toggleWishlistItem,
  deleteWishlistItem,
  addSong,
  deleteSong,
  uploadGalleryPhoto,
  addGalleryPhotoByUrl,
  deleteGalleryPhoto,
  getLovePage,
} from "@/firebase/firestore";
import { getGif, getYouTubeEmbedUrl, formatDate } from "@/lib/utils";
import { FloatingHearts } from "@/components/aceternity/FloatingElements";

const EMOJIS = ["💕", "✨", "🌸", "🎉", "🌈", "🏖️", "🎂", "💍", "🌹", "🎵", "🍕", "✈️", "🐾", "🎭", "🎪", "☕", "🍿", "🌅"];

type Section = "hero" | "gallery" | "timeline" | "letters" | "wishlist" | "songs";

export default function EditPage() {
  const { currentUser, couple, lovePage, setLovePage } = useAppStore();
  const [activeSection, setActiveSection] = useState<Section>("hero");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Hero form
  const [heroTitle, setHeroTitle] = useState(lovePage?.title ?? "");
  const [heroSubtitle, setHeroSubtitle] = useState(lovePage?.subtitle ?? "");

  // Timeline form
  const [tlTitle, setTlTitle] = useState("");
  const [tlDesc, setTlDesc] = useState("");
  const [tlDate, setTlDate] = useState("");
  const [tlEmoji, setTlEmoji] = useState("💕");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  // Letter form
  const [letterMsg, setLetterMsg] = useState("");
  const [letterPrivate, setLetterPrivate] = useState(false);

  // Wishlist form
  const [wishText, setWishText] = useState("");

  // Song form
  const [songTitle, setSongTitle] = useState("");
  const [songArtist, setSongArtist] = useState("");
  const [songUrl, setSongUrl] = useState("");

  // Gallery
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [photoCaption, setPhotoCaption] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [photoMode, setPhotoMode] = useState<"file" | "url">("file");
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [previewModalUrl, setPreviewModalUrl] = useState<string | null>(null);

  const coupleId = couple?.id ?? "";

  const saveHero = async () => {
    if (!coupleId) return;
    setSaving(true);
    await updateLovePage(coupleId, { title: heroTitle, subtitle: heroSubtitle });
    const updated = await getLovePage(coupleId);
    if (updated) setLovePage(updated);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const addTimeline = async () => {
    if (!tlTitle || !tlDate || !coupleId || !currentUser) return;
    await addTimelineItem(coupleId, {
      title: tlTitle, description: tlDesc, date: tlDate,
      emoji: tlEmoji, addedBy: currentUser.uid,
    });
    const updated = await getLovePage(coupleId);
    if (updated) setLovePage(updated);
    setTlTitle(""); setTlDesc(""); setTlDate("");
  };

  const addLetter = async () => {
    if (!letterMsg || !coupleId || !currentUser) return;
    await addLoveLetter(coupleId, {
      from: currentUser.uid, fromName: currentUser.displayName || "Pasangan",
      message: letterMsg, isPrivate: letterPrivate,
      createdAt: new Date().toISOString(),
    });
    const updated = await getLovePage(coupleId);
    if (updated) setLovePage(updated);
    setLetterMsg("");
  };

  const addWish = async () => {
    if (!wishText || !coupleId || !currentUser) return;
    await addWishlistItem(coupleId, {
      text: wishText, done: false,
      addedBy: currentUser.uid, addedAt: new Date().toISOString(),
    });
    const updated = await getLovePage(coupleId);
    if (updated) setLovePage(updated);
    setWishText("");
  };

  const addSongItem = async () => {
    if (!songTitle || !coupleId || !currentUser) return;
    await addSong(coupleId, {
      title: songTitle,
      artist: songArtist || undefined,
      youtubeUrl: songUrl,
      addedBy: currentUser.uid,
    });
    const updated = await getLovePage(coupleId);
    if (updated) setLovePage(updated);
    setSongTitle(""); setSongArtist(""); setSongUrl("");
  };

  const handlePhotoUpload = async (file: File) => {
    if (!coupleId || !currentUser) return;
    if (!file.type.startsWith("image/")) {
      setUploadError("File harus berupa gambar (JPG, PNG, WEBP, dll)");
      return;
    }
    setUploading(true);
    setUploadError(null);
    try {
      const item = await uploadGalleryPhoto(coupleId, file, photoCaption, currentUser.uid);
      if (lovePage) {
        setLovePage({
          ...lovePage,
          gallery: [...(lovePage.gallery || []), item],
        });
      } else {
        const updated = await getLovePage(coupleId);
        if (updated) setLovePage(updated);
      }
      setPhotoCaption("");
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      setUploadError("Gagal mengunggah foto. Silakan coba lagi.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handlePhotoUrlSubmit = async () => {
    if (!coupleId || !currentUser || !photoUrl.trim()) return;
    setUploading(true);
    setUploadError(null);
    try {
      const item = await addGalleryPhotoByUrl(coupleId, photoUrl.trim(), photoCaption, currentUser.uid);
      if (lovePage) {
        setLovePage({
          ...lovePage,
          gallery: [...(lovePage.gallery || []), item],
        });
      } else {
        const updated = await getLovePage(coupleId);
        if (updated) setLovePage(updated);
      }
      setPhotoUrl("");
      setPhotoCaption("");
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      setUploadError("Gagal menambahkan foto dari URL.");
    } finally {
      setUploading(false);
    }
  };

  const handleDeletePhoto = async (photoId: string) => {
    if (!coupleId) return;
    await deleteGalleryPhoto(coupleId, photoId);
    const updated = await getLovePage(coupleId);
    if (updated) setLovePage(updated);
  };

  const handleDeleteTimeline = async (itemId: string) => {
    if (!coupleId) return;
    await deleteTimelineItem(coupleId, itemId);
    const updated = await getLovePage(coupleId);
    if (updated) setLovePage(updated);
  };

  const handleDeleteLetter = async (letterId: string) => {
    if (!coupleId) return;
    await deleteLoveLetter(coupleId, letterId);
    const updated = await getLovePage(coupleId);
    if (updated) setLovePage(updated);
  };

  const handleToggleWish = async (itemId: string) => {
    if (!coupleId) return;
    await toggleWishlistItem(coupleId, itemId);
    const updated = await getLovePage(coupleId);
    if (updated) setLovePage(updated);
  };

  const handleDeleteWish = async (itemId: string) => {
    if (!coupleId) return;
    await deleteWishlistItem(coupleId, itemId);
    const updated = await getLovePage(coupleId);
    if (updated) setLovePage(updated);
  };

  const handleDeleteSong = async (songId: string) => {
    if (!coupleId) return;
    await deleteSong(coupleId, songId);
    const updated = await getLovePage(coupleId);
    if (updated) setLovePage(updated);
  };

  const sections: { id: Section; icon: typeof Image; label: string; count?: number }[] = [
    { id: "hero", icon: Sparkles, label: "Hero & Judul" },
    { id: "gallery", icon: Image, label: "Galeri Foto", count: lovePage?.gallery?.length ?? 0 },
    { id: "timeline", icon: Clock, label: "Timeline", count: lovePage?.timeline?.length ?? 0 },
    { id: "letters", icon: BookOpen, label: "Surat Cinta", count: lovePage?.loveLetters?.length ?? 0 },
    { id: "wishlist", icon: CheckSquare, label: "Wishlist", count: lovePage?.wishlist?.length ?? 0 },
    { id: "songs", icon: Music, label: "Lagu Favorit", count: lovePage?.songs?.length ?? 0 },
  ];

  if (!couple || couple.status !== "active") {
    return (
      <div className="min-h-screen bg-hero flex items-center justify-center pt-24 sm:pt-32 px-4">
        <div className="rounded-3xl p-8 sm:p-10 bg-white/95 border border-pink-200 text-center max-w-sm shadow-xl">
          <div className="w-32 h-32 mx-auto mb-4 rounded-3xl p-2 bg-pink-50 border-2 border-pink-200 shadow-sm flex items-center justify-center">
            <img src={getGif(11)} alt="" className="w-full h-full object-contain" draggable={false} />
          </div>
          <h2 className="font-display text-2xl font-bold text-[var(--love-navy)] mb-2">Belum Terhubung</h2>
          <p className="text-[var(--love-navy-light)] text-xs sm:text-sm mb-6 leading-relaxed">
            Hubungkan akunmu dengan pasangan terlebih dahulu untuk mulai mengisi website kenangan berdua.
          </p>
          <Link to="/dashboard" className="btn-love inline-block w-full py-3 text-xs font-bold">
            Buka Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-hero pt-24 sm:pt-28 pb-20 px-3.5 sm:px-6 relative overflow-hidden">
      <FloatingHearts count={8} opacity={0.05} />

      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* ── TOP ACTION HEADER BAR ── */}
        <div className="rounded-2xl sm:rounded-3xl p-4 sm:p-6 bg-white/90 backdrop-blur-md border border-pink-200/70 shadow-sm flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/dashboard"
              className="w-10 h-10 rounded-xl bg-pink-50 hover:bg-pink-100 border border-pink-200/80 flex items-center justify-center text-[var(--love-navy)] hover:text-[var(--love-pink-deep)] transition-all flex-shrink-0"
              title="Kembali ke Dashboard"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-display text-lg sm:text-2xl font-bold text-[var(--love-navy)] truncate">
                  Studio Editor Kenangan
                </h1>
                <span className="hidden sm:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-pink-100 text-[var(--love-pink-deep)]">
                  Live Sync ⚡
                </span>
              </div>
              <p className="text-xs text-[var(--love-navy-light)] truncate mt-0.5">
                {lovePage?.title ?? `${couple.user1Name} & ${couple.user2Name}`}
              </p>
            </div>
          </div>

          {couple.lovePageSlug && (
            <Link
              to={`/love/${couple.lovePageSlug}`}
              target="_blank"
              className="btn-love text-xs py-2.5 px-4 sm:px-5 flex items-center gap-2 shadow-sm ml-auto sm:ml-0"
            >
              <Eye className="w-4 h-4" />
              <span>Lihat Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {/* ── RESPONSIVE STUDIO LAYOUT (SIDEBAR + CONTENT) ── */}
        <div className="flex flex-col md:flex-row gap-5 sm:gap-6">
          
          {/* ── Desktop Sidebar Tabs ── */}
          <div className="hidden md:flex flex-col gap-2 w-60 flex-shrink-0">
            <div className="rounded-3xl p-3 bg-white/90 backdrop-blur-md border border-pink-200/70 shadow-xs space-y-1">
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSection(s.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all text-left ${
                    activeSection === s.id
                      ? "bg-gradient-love text-white shadow-sm"
                      : "text-[var(--love-navy-light)] hover:bg-pink-50/80 hover:text-[var(--love-navy)]"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <s.icon className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{s.label}</span>
                  </div>
                  {s.count !== undefined && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                        activeSection === s.id ? "bg-white/25 text-white" : "bg-pink-100/80 text-[var(--love-pink-deep)]"
                      }`}
                    >
                      {s.count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Cute Mascot encouragement widget */}
            <div className="rounded-3xl p-4 bg-white/80 backdrop-blur-md border border-pink-200/60 shadow-xs text-center">
              <img src={getGif(12)} alt="" className="w-32 mx-auto rounded-2xl mb-2" draggable={false} />
              <p className="text-[11px] font-bold text-[var(--love-pink-deep)]">
                Ceritakan setiap detik manis kalian berdua! 💕
              </p>
            </div>
          </div>

          {/* ── Mobile & Tablet Horizontal Tab Switcher ── */}
          <div className="md:hidden w-full overflow-x-auto pb-1 scrollbar-none">
            <div className="flex gap-2 min-w-max p-1 bg-white/80 backdrop-blur-md rounded-2xl border border-pink-200/60 shadow-xs">
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSection(s.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    activeSection === s.id
                      ? "bg-gradient-love text-white shadow-xs"
                      : "text-[var(--love-navy-light)] hover:text-[var(--love-navy)]"
                  }`}
                >
                  <s.icon className="w-3.5 h-3.5" />
                  <span>{s.label}</span>
                  {s.count !== undefined && (
                    <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${
                      activeSection === s.id ? "bg-white/20 text-white" : "bg-pink-100 text-[var(--love-pink-deep)]"
                    }`}>
                      {s.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* ── MAIN STUDIO CONTENT PANEL ── */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                
                {/* ━━ 1. HERO & JUDUL ━━ */}
                {activeSection === "hero" && (
                  <div className="rounded-3xl p-5 sm:p-8 bg-white/95 border border-pink-200/70 shadow-sm space-y-5">
                    <div>
                      <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--love-navy)] flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-[var(--love-pink-deep)]" />
                        Judul & Kutipan Kisah Cinta
                      </h2>
                      <p className="text-xs text-[var(--love-navy-light)] mt-0.5">
                        Teks ini akan menjadi sambutan pertama di halaman website kalian.
                      </p>
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[var(--love-navy)] mb-1.5 block">
                        Judul Utama Website
                      </label>
                      <input
                        className="input-love text-sm font-medium"
                        value={heroTitle}
                        onChange={e => setHeroTitle(e.target.value)}
                        placeholder="Contoh: Wildan & Hana's Love Story"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-[var(--love-navy)] mb-1.5 block">
                        Kutipan Romantis / Quote
                      </label>
                      <textarea
                        className="input-love resize-none text-sm font-medium"
                        rows={3}
                        value={heroSubtitle}
                        onChange={e => setHeroSubtitle(e.target.value)}
                        placeholder="Contoh: Cerita cinta kami yang indah ✨"
                      />
                    </div>

                    <button
                      onClick={saveHero}
                      disabled={saving}
                      className="btn-love flex items-center justify-center gap-2 text-xs sm:text-sm py-3 px-6 shadow-sm w-full sm:w-auto"
                    >
                      {saved ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Tersimpan Sukses! ✓</span>
                        </>
                      ) : (
                        <>
                          <Save className="w-4 h-4" />
                          <span>{saving ? "Menyimpan..." : "Simpan Perubahan"}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* ━━ 2. GALERI FOTO ━━ */}
                {activeSection === "gallery" && (
                  <div className="space-y-5">
                    <div className="rounded-3xl p-5 sm:p-8 bg-white/95 border border-pink-200/70 shadow-sm space-y-5">
                      <div className="flex items-center justify-between gap-3 flex-wrap">
                        <div>
                          <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--love-navy)] flex items-center gap-2">
                            <Image className="w-5 h-5 text-[var(--love-blue-deep)]" />
                            Tambah Foto Kenangan
                          </h2>
                          <p className="text-xs text-[var(--love-navy-light)] mt-0.5">
                            Upload foto kencan, liburan, dan momen spesial berdua.
                          </p>
                        </div>
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-pink-50 border border-pink-200 text-[var(--love-pink-deep)]">
                          📸 {lovePage?.gallery?.length ?? 0} Foto
                        </span>
                      </div>

                      {/* Switcher Tab */}
                      <div className="flex gap-2 p-1 rounded-2xl bg-pink-50/60 border border-pink-100 max-w-xs">
                        <button
                          type="button"
                          onClick={() => setPhotoMode("file")}
                          className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                            photoMode === "file"
                              ? "bg-white text-[var(--love-pink-deep)] shadow-xs"
                              : "text-[var(--love-navy-light)]"
                          }`}
                        >
                          <UploadCloud className="w-3.5 h-3.5" />
                          <span>Upload File</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPhotoMode("url")}
                          className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                            photoMode === "url"
                              ? "bg-white text-[var(--love-purple-deep)] shadow-xs"
                              : "text-[var(--love-navy-light)]"
                          }`}
                        >
                          <Link2 className="w-3.5 h-3.5" />
                          <span>Link URL</span>
                        </button>
                      </div>

                      {/* Caption */}
                      <div>
                        <label className="text-xs font-bold text-[var(--love-navy)] mb-1 block">
                          Keterangan / Caption Foto (Opsional)
                        </label>
                        <input
                          className="input-love text-sm"
                          value={photoCaption}
                          onChange={e => setPhotoCaption(e.target.value)}
                          placeholder="Misal: Kencan pertama kita ✨"
                        />
                      </div>

                      {/* File Mode */}
                      {photoMode === "file" && (
                        <div>
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={e => e.target.files?.[0] && handlePhotoUpload(e.target.files[0])}
                          />

                          <div
                            onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={e => {
                              e.preventDefault();
                              setIsDragging(false);
                              if (e.dataTransfer.files?.[0]) handlePhotoUpload(e.dataTransfer.files[0]);
                            }}
                            onClick={() => !uploading && fileInputRef.current?.click()}
                            className={`rounded-2xl p-6 sm:p-8 text-center cursor-pointer transition-all border-2 border-dashed flex flex-col items-center justify-center gap-3 ${
                              isDragging
                                ? "border-pink-500 bg-pink-50 scale-[1.01]"
                                : "border-pink-200 bg-pink-50/40 hover:bg-pink-50/80 hover:border-pink-400"
                            }`}
                          >
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-white shadow-sm">
                              <UploadCloud className="w-6 h-6" />
                            </div>
                            <div>
                              <p className="font-display font-bold text-sm text-[var(--love-navy)]">
                                {uploading ? "Mengompres & Menyimpan Foto..." : "Klik untuk Pilih Foto dari Perangkat / HP"}
                              </p>
                              <p className="text-[11px] text-[var(--love-navy-light)] mt-0.5">
                                JPG, PNG, WEBP didukung (otomatis dioptimalkan)
                              </p>
                            </div>
                            <button
                              type="button"
                              disabled={uploading}
                              className="btn-love text-xs py-2 px-5 mt-1 shadow-sm pointer-events-none"
                            >
                              {uploading ? "Memproses..." : "Pilih File Foto"}
                            </button>
                          </div>
                        </div>
                      )}

                      {/* URL Mode */}
                      {photoMode === "url" && (
                        <div className="space-y-3">
                          <div>
                            <label className="text-xs font-bold text-[var(--love-navy)] mb-1 block">
                              URL / Link Foto
                            </label>
                            <input
                              className="input-love text-sm font-mono"
                              value={photoUrl}
                              onChange={e => setPhotoUrl(e.target.value)}
                              placeholder="https://example.com/foto.jpg"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={handlePhotoUrlSubmit}
                            disabled={uploading || !photoUrl.trim()}
                            className="btn-love flex items-center justify-center gap-2 text-xs py-2.5 px-5 w-full sm:w-auto"
                          >
                            <Check className="w-4 h-4" />
                            <span>{uploading ? "Menyimpan..." : "Tambah Foto dari Link"}</span>
                          </button>
                        </div>
                      )}

                      {/* Alerts */}
                      <AnimatePresence>
                        {uploadSuccess && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2"
                          >
                            <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                            <span>Foto berhasil ditambahkan ke galeri! 📸✨</span>
                          </motion.div>
                        )}
                        {uploadError && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2"
                          >
                            <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                            <span>{uploadError}</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Polaroid Grid */}
                    {(lovePage?.gallery?.length ?? 0) > 0 ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                        {lovePage?.gallery.map((item) => (
                          <div key={item.id} className="polaroid-card relative group hover:scale-[1.02] transition-transform">
                            <div
                              onClick={() => setPreviewModalUrl(item.url)}
                              className="aspect-square rounded-xl overflow-hidden bg-slate-100 mb-2 relative cursor-pointer"
                            >
                              <img src={item.url} alt={item.caption} className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Eye className="w-5 h-5 text-white drop-shadow-md" />
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeletePhoto(item.id);
                                }}
                                className="absolute top-1.5 right-1.5 p-1.5 rounded-full bg-rose-500/90 hover:bg-rose-600 text-white shadow-md transition-all z-10"
                                title="Hapus foto"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            {item.caption && (
                              <p className="text-[11px] font-handwriting text-center text-[var(--love-navy)] font-bold truncate px-1">
                                "{item.caption}"
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-3xl p-8 text-center border-2 border-dashed border-pink-200 bg-white/70">
                        <span className="text-3xl block mb-2">📸</span>
                        <p className="font-display font-bold text-sm text-[var(--love-navy)]">Belum Ada Foto di Galeri</p>
                        <p className="text-xs text-[var(--love-navy-light)] mt-0.5">Upload foto pertama kalian lewat kotak di atas ✨</p>
                      </div>
                    )}

                    {/* Preview Lightbox Modal */}
                    <AnimatePresence>
                      {previewModalUrl && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setPreviewModalUrl(null)}
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
                          />
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="relative z-10 max-w-2xl w-full bg-white rounded-3xl p-3 sm:p-4 shadow-2xl overflow-hidden"
                          >
                            <button
                              onClick={() => setPreviewModalUrl(null)}
                              className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors z-20"
                            >
                              <X className="w-5 h-5" />
                            </button>
                            <img
                              src={previewModalUrl}
                              alt="Preview"
                              className="w-full h-auto max-h-[75vh] object-contain rounded-2xl"
                            />
                          </motion.div>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                {/* ━━ 3. TIMELINE MOMEN ━━ */}
                {activeSection === "timeline" && (
                  <div className="space-y-5">
                    <div className="rounded-3xl p-5 sm:p-8 bg-white/95 border border-pink-200/70 shadow-sm space-y-4">
                      <div>
                        <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--love-navy)] flex items-center gap-2">
                          <Clock className="w-5 h-5 text-[var(--love-pink-deep)]" />
                          Tambah Momen di Timeline
                        </h2>
                        <p className="text-xs text-[var(--love-navy-light)] mt-0.5">
                          Catat momen berharga (first date, liburan bareng, wisuda, dll).
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                          className="w-12 h-12 rounded-2xl bg-pink-50 border-2 border-pink-200 text-2xl flex items-center justify-center flex-shrink-0"
                          title="Pilih Emoji"
                        >
                          {tlEmoji}
                        </button>
                        <input
                          className="input-love flex-1 text-sm font-medium"
                          value={tlTitle}
                          onChange={e => setTlTitle(e.target.value)}
                          placeholder="Nama Momen (mis: Kencan Pertama 💕)"
                        />
                      </div>

                      {showEmojiPicker && (
                        <div className="flex flex-wrap gap-2 p-3 bg-pink-50/80 rounded-2xl border border-pink-200">
                          {EMOJIS.map(em => (
                            <button
                              key={em}
                              type="button"
                              onClick={() => { setTlEmoji(em); setShowEmojiPicker(false); }}
                              className="text-2xl hover:scale-125 transition-transform p-1"
                            >
                              {em}
                            </button>
                          ))}
                        </div>
                      )}

                      <textarea
                        className="input-love resize-none text-sm font-medium"
                        rows={2}
                        value={tlDesc}
                        onChange={e => setTlDesc(e.target.value)}
                        placeholder="Ceritakan sedikit tentang momen ini... (opsional)"
                      />

                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-[var(--love-navy)] mb-1.5 block">
                          Tanggal Momen
                        </label>
                        <input
                          type="date"
                          className="input-love text-sm font-medium"
                          value={tlDate}
                          onChange={e => setTlDate(e.target.value)}
                          max={new Date().toISOString().slice(0, 10)}
                        />
                      </div>

                      <button
                        onClick={addTimeline}
                        disabled={!tlTitle || !tlDate}
                        className="btn-love flex items-center justify-center gap-2 text-xs sm:text-sm py-2.5 px-5 w-full sm:w-auto shadow-sm"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Tambahkan Momen</span>
                      </button>
                    </div>

                    {/* Timeline List */}
                    {(lovePage?.timeline?.length ?? 0) > 0 && (
                      <div className="rounded-3xl p-5 sm:p-6 bg-white/95 border border-pink-200/70 space-y-3 shadow-sm">
                        {[...(lovePage?.timeline ?? [])].sort((a, b) => a.date.localeCompare(b.date)).map((item) => (
                          <div key={item.id} className="flex gap-3.5 items-start p-3 rounded-2xl hover:bg-pink-50/50 transition-colors">
                            <div className="w-10 h-10 rounded-2xl bg-gradient-love text-white flex items-center justify-center text-base shadow-xs flex-shrink-0">
                              {item.emoji}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-[var(--love-pink-deep)]">
                                  {formatDate(item.date)}
                                </span>
                                <button
                                  onClick={() => handleDeleteTimeline(item.id)}
                                  className="text-rose-400 hover:text-rose-600 p-1"
                                  title="Hapus momen"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <p className="font-display font-bold text-sm text-[var(--love-navy)] mt-0.5">
                                {item.title}
                              </p>
                              {item.description && (
                                <p className="text-xs text-[var(--love-navy-light)] mt-0.5 leading-relaxed">
                                  {item.description}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* ━━ 4. SURAT CINTA ━━ */}
                {activeSection === "letters" && (
                  <div className="space-y-5">
                    <div className="rounded-3xl p-5 sm:p-8 bg-white/95 border border-pink-200/70 shadow-sm space-y-4">
                      <div>
                        <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--love-navy)] flex items-center gap-2">
                          <BookOpen className="w-5 h-5 text-[var(--love-blue-deep)]" />
                          Tulis Surat Cinta
                        </h2>
                        <p className="text-xs text-[var(--love-navy-light)] mt-0.5">
                          Tuliskan ungkapan rasa dan doa tulus untuk pasanganmu.
                        </p>
                      </div>

                      <textarea
                        className="input-love resize-none font-handwriting text-xl sm:text-2xl leading-relaxed"
                        rows={4}
                        value={letterMsg}
                        onChange={e => setLetterMsg(e.target.value)}
                        placeholder="Tuliskan isi hatimu di sini... 💌"
                      />

                      <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-[var(--love-navy)]">
                        <input
                          type="checkbox"
                          checked={letterPrivate}
                          onChange={e => setLetterPrivate(e.target.checked)}
                          className="rounded text-[var(--love-pink-deep)]"
                        />
                        <span>Surat Privat (Hanya terlihat oleh pasangan)</span>
                      </label>

                      <button
                        onClick={addLetter}
                        disabled={!letterMsg}
                        className="btn-love flex items-center justify-center gap-2 text-xs sm:text-sm py-2.5 px-5 w-full sm:w-auto shadow-sm"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Kirim Surat Cinta</span>
                      </button>
                    </div>

                    {/* Letters List */}
                    {lovePage?.loveLetters?.map((letter) => (
                      <div key={letter.id} className="letter-card p-5 sm:p-7">
                        <div className="flex items-center justify-between mb-3 pb-2 border-b border-pink-100">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[var(--love-pink-deep)]">
                              💌 Dari {letter.fromName}
                            </span>
                            {letter.isPrivate && (
                              <span className="text-[10px] font-bold bg-pink-100 text-pink-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                                <Lock className="w-2.5 h-2.5" /> Privat
                              </span>
                            )}
                          </div>
                          <button
                            onClick={() => handleDeleteLetter(letter.id)}
                            className="text-rose-400 hover:text-rose-600 p-1"
                            title="Hapus surat"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[var(--love-navy)] font-handwriting text-xl sm:text-2xl leading-relaxed whitespace-pre-line">
                          "{letter.message}"
                        </p>
                        <p className="text-[11px] text-[var(--love-navy-light)] mt-3 font-medium">
                          {new Date(letter.createdAt).toLocaleDateString("id-ID", { dateStyle: "long" })}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* ━━ 5. WISHLIST BERSAMA ━━ */}
                {activeSection === "wishlist" && (
                  <div className="space-y-5">
                    <div className="rounded-3xl p-5 sm:p-8 bg-white/95 border border-pink-200/70 shadow-sm space-y-4">
                      <div>
                        <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--love-navy)] flex items-center gap-2">
                          <CheckSquare className="w-5 h-5 text-[var(--love-pink-deep)]" />
                          Tambah Wishlist & Impian Berdua
                        </h2>
                        <p className="text-xs text-[var(--love-navy-light)] mt-0.5">
                          Tulis impian, destinasi traveling, atau rencana manis bersama.
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <input
                          className="input-love flex-1 text-sm font-medium"
                          value={wishText}
                          onChange={e => setWishText(e.target.value)}
                          placeholder="Mis: Liburan bareng ke Labuan Bajo 🏖️"
                          onKeyDown={e => e.key === "Enter" && addWish()}
                        />
                        <button
                          onClick={addWish}
                          disabled={!wishText}
                          className="btn-love px-5 shadow-sm flex items-center justify-center flex-shrink-0"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Wishlist List */}
                    {(lovePage?.wishlist?.length ?? 0) > 0 && (
                      <div className="rounded-3xl p-5 sm:p-6 bg-white/95 border border-pink-200/70 space-y-2.5 shadow-sm">
                        {lovePage?.wishlist.map((item) => (
                          <div
                            key={item.id}
                            className={`flex items-center gap-3 p-3 rounded-2xl transition-all ${
                              item.done ? "bg-emerald-50/70 border border-emerald-200/80" : "bg-white border border-pink-100"
                            }`}
                          >
                            <button
                              onClick={() => handleToggleWish(item.id)}
                              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                                item.done ? "bg-emerald-500 border-transparent text-white" : "border-slate-300"
                              }`}
                            >
                              {item.done && <Check className="w-3 h-3" />}
                            </button>
                            <span className={`flex-1 text-xs sm:text-sm font-medium ${
                              item.done ? "line-through text-slate-400" : "text-[var(--love-navy)]"
                            }`}>
                              {item.text}
                            </span>
                            <button
                              onClick={() => handleDeleteWish(item.id)}
                              className="text-rose-400 hover:text-rose-600 p-1"
                              title="Hapus"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* ━━ 6. LAGU FAVORIT ━━ */}
                {activeSection === "songs" && (
                  <div className="space-y-5">
                    <div className="rounded-3xl p-5 sm:p-8 bg-white/95 border border-pink-200/70 shadow-sm space-y-4">
                      <div>
                        <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--love-navy)] flex items-center gap-2">
                          <Music className="w-5 h-5 text-[var(--love-blue-deep)]" />
                          Tambah Soundtrack Kisah Kami
                        </h2>
                        <p className="text-xs text-[var(--love-navy-light)] mt-0.5">
                          Lagu yang selalu mengingatkan kalian pada momen-momen indah.
                        </p>
                      </div>

                      <input
                        className="input-love text-sm font-medium"
                        value={songTitle}
                        onChange={e => setSongTitle(e.target.value)}
                        placeholder="Judul Lagu (mis: Di Akhir Perang)"
                      />

                      <input
                        className="input-love text-sm font-medium"
                        value={songArtist}
                        onChange={e => setSongArtist(e.target.value)}
                        placeholder="Penyanyi / Artis (mis: Nadin Amizah)"
                      />

                      <div className="relative">
                        <Link2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          className="input-love pl-10 text-sm font-medium"
                          value={songUrl}
                          onChange={e => setSongUrl(e.target.value)}
                          placeholder="Link YouTube (mis: https://youtube.com/watch?v=...)"
                        />
                      </div>

                      <button
                        onClick={addSongItem}
                        disabled={!songTitle}
                        className="btn-love flex items-center justify-center gap-2 text-xs sm:text-sm py-2.5 px-5 w-full sm:w-auto shadow-sm"
                      >
                        <Music className="w-4 h-4" />
                        <span>Tambahkan Lagu</span>
                      </button>
                    </div>

                    {/* Songs List */}
                    {lovePage?.songs?.map((song) => {
                      const embedUrl = song.youtubeUrl ? getYouTubeEmbedUrl(song.youtubeUrl) : null;
                      return (
                        <div key={song.id} className="rounded-3xl p-5 sm:p-6 bg-white/95 border border-pink-200/70 shadow-sm space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-2xl bg-gradient-love flex items-center justify-center text-white shadow-xs">
                                <Music className="w-4 h-4" />
                              </div>
                              <div>
                                <p className="font-display font-bold text-sm sm:text-base text-[var(--love-navy)]">
                                  {song.title}
                                </p>
                                {song.artist && (
                                  <p className="text-xs text-[var(--love-navy-light)]">
                                    {song.artist}
                                  </p>
                                )}
                              </div>
                            </div>
                            <button
                              onClick={() => handleDeleteSong(song.id)}
                              className="text-rose-400 hover:text-rose-600 p-1"
                              title="Hapus lagu"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {embedUrl && (
                            <div className="rounded-2xl overflow-hidden aspect-video shadow-xs">
                              <iframe
                                src={embedUrl}
                                className="w-full h-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                title={song.title}
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
