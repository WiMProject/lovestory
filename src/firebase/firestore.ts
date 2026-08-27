// ============================================
// LoveStory — Firestore Database Functions
// ============================================

import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  arrayUnion,
  serverTimestamp,
  deleteDoc,
  onSnapshot,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "./config";
import type { User, Couple, LovePage, GalleryItem, TimelineItem, LoveLetter, WishlistItem, Song } from "@/types";
import { generateSlug } from "@/lib/utils";

// ── REALTIME SUBSCRIBERS ─────────────────────────

export function subscribeUserProfile(uid: string, callback: (user: User | null) => void) {
  return onSnapshot(doc(db, "users", uid), (snap) => {
    if (!snap.exists()) {
      callback(null);
    } else {
      callback({ uid: snap.id, ...snap.data() } as User);
    }
  }, (err) => {
    console.error("subscribeUserProfile error:", err);
  });
}

export function subscribeCouple(coupleId: string, callback: (couple: Couple | null) => void) {
  return onSnapshot(doc(db, "couples", coupleId), (snap) => {
    if (!snap.exists()) {
      callback(null);
    } else {
      callback(snap.data() as Couple);
    }
  }, (err) => {
    console.error("subscribeCouple error:", err);
  });
}

export function subscribeLovePage(coupleId: string, callback: (lovePage: LovePage | null) => void) {
  return onSnapshot(doc(db, "lovepages", coupleId), (snap) => {
    if (!snap.exists()) {
      callback(null);
    } else {
      callback(snap.data() as LovePage);
    }
  }, (err) => {
    console.error("subscribeLovePage error:", err);
  });
}

// ── COUPLE ──────────────────────────────────────

// Find user by invite code
export async function findUserByInviteCode(code: string) {
  const q = query(collection(db, "users"), where("inviteCode", "==", code.toUpperCase()));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  return { uid: snap.docs[0].id, ...snap.docs[0].data() } as User;
}

// Create pending couple request
export async function sendCoupleRequest(
  requesterId: string,
  requesterName: string,
  targetId: string,
  targetName: string
): Promise<string> {
  const coupleId = `${requesterId}_${targetId}`;
  await setDoc(doc(db, "couples", coupleId), {
    id: coupleId,
    user1Id: requesterId,
    user1Name: requesterName,
    user2Id: targetId,
    user2Name: targetName,
    status: "pending",
    createdAt: serverTimestamp(),
  });
  // Update target user with pending coupleId
  await updateDoc(doc(db, "users", targetId), { pendingCoupleId: coupleId });
  await updateDoc(doc(db, "users", requesterId), { pendingCoupleId: coupleId });
  return coupleId;
}

// Cancel pending couple request (by requester)
export async function cancelCoupleRequest(
  coupleId: string,
  requesterId: string,
  targetId: string
): Promise<void> {
  await deleteDoc(doc(db, "couples", coupleId));
  await updateDoc(doc(db, "users", requesterId), { pendingCoupleId: null });
  await updateDoc(doc(db, "users", targetId), { pendingCoupleId: null });
}

// Accept couple request
export async function acceptCoupleRequest(
  coupleId: string,
  user1Id: string,
  user1Name: string,
  user2Id: string,
  user2Name: string,
  startDate: string
): Promise<void> {
  const slug = generateSlug(user1Name, user2Name);
  await updateDoc(doc(db, "couples", coupleId), {
    status: "active",
    relationshipStartDate: startDate,
    lovePageSlug: slug,
  });
  // Update both users
  await updateDoc(doc(db, "users", user1Id), {
    partnerId: user2Id,
    coupleId,
    pendingCoupleId: null,
  });
  await updateDoc(doc(db, "users", user2Id), {
    partnerId: user1Id,
    coupleId,
    pendingCoupleId: null,
  });
  // Initialize empty love page
  await setDoc(doc(db, "lovepages", coupleId), {
    coupleId,
    slug,
    theme: {
      primaryColor: "#A8D5F5",
      accentColor: "#F4A7C3",
      backgroundColor: "#FDF8F2",
      fontStyle: "romantic",
    },
    title: `${user1Name} & ${user2Name}`,
    subtitle: "Cerita cinta kami yang indah ✨",
    gallery: [],
    timeline: [],
    loveLetters: [],
    wishlist: [],
    songs: [],
    isPasswordProtected: false,
    isPublic: true,
    updatedAt: serverTimestamp(),
  });
}

// Reject couple request
export async function rejectCoupleRequest(coupleId: string, userId: string, partnerId: string): Promise<void> {
  await deleteDoc(doc(db, "couples", coupleId));
  await updateDoc(doc(db, "users", userId), { pendingCoupleId: null });
  await updateDoc(doc(db, "users", partnerId), { pendingCoupleId: null });
}

// Get couple data
export async function getCouple(coupleId: string): Promise<Couple | null> {
  const snap = await getDoc(doc(db, "couples", coupleId));
  if (!snap.exists()) return null;
  return snap.data() as Couple;
}

// Update relationship start date
export async function updateStartDate(coupleId: string, date: string): Promise<void> {
  await updateDoc(doc(db, "couples", coupleId), { relationshipStartDate: date });
}

// Disconnect / Break up couple
export async function disconnectCouple(
  coupleId: string,
  user1Id: string,
  user2Id: string
): Promise<void> {
  // 1. Delete couple document
  try {
    await deleteDoc(doc(db, "couples", coupleId));
  } catch (err) {
    console.warn("Error deleting couple doc:", err);
  }

  // 2. Delete lovepage document
  try {
    await deleteDoc(doc(db, "lovepages", coupleId));
  } catch (err) {
    console.warn("Error deleting lovepage doc:", err);
  }

  // 3. Reset both users' couple status
  if (user1Id) {
    try {
      await updateDoc(doc(db, "users", user1Id), {
        partnerId: null,
        coupleId: null,
        pendingCoupleId: null,
      });
    } catch (err) {
      console.warn("Error resetting user1 couple status:", err);
    }
  }

  if (user2Id) {
    try {
      await updateDoc(doc(db, "users", user2Id), {
        partnerId: null,
        coupleId: null,
        pendingCoupleId: null,
      });
    } catch (err) {
      console.warn("Error resetting user2 couple status:", err);
    }
  }
}

// ── LOVE PAGE ────────────────────────────────────

// Get love page
export async function getLovePage(coupleId: string): Promise<LovePage | null> {
  const snap = await getDoc(doc(db, "lovepages", coupleId));
  if (!snap.exists()) return null;
  return snap.data() as LovePage;
}

// Get love page by slug
export async function getLovePageBySlug(slug: string): Promise<LovePage | null> {
  const q = query(collection(db, "lovepages"), where("slug", "==", slug));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  return snap.docs[0].data() as LovePage;
}

// Update love page metadata
export async function updateLovePage(coupleId: string, data: Partial<LovePage>): Promise<void> {
  await updateDoc(doc(db, "lovepages", coupleId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

// ── GALLERY ──────────────────────────────────────

export async function compressImageToBase64(file: File, maxDim = 900, quality = 0.75): Promise<string> {
  return new Promise((resolve) => {
    let resolved = false;
    const safeResolve = (val: string) => {
      if (!resolved) {
        resolved = true;
        resolve(val);
      }
    };

    // Safety timeout: guaranteed resolution within 2.5s
    const timer = setTimeout(() => {
      const reader = new FileReader();
      reader.onload = () => safeResolve((reader.result as string) || "");
      reader.onerror = () => safeResolve("");
      reader.readAsDataURL(file);
    }, 2500);

    try {
      const objectUrl = URL.createObjectURL(file);
      const img = new window.Image();

      img.onload = () => {
        clearTimeout(timer);
        try {
          URL.revokeObjectURL(objectUrl);
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            const reader = new FileReader();
            reader.onload = () => safeResolve((reader.result as string) || "");
            reader.onerror = () => safeResolve("");
            reader.readAsDataURL(file);
            return;
          }

          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL("image/jpeg", quality);
          safeResolve(dataUrl);
        } catch {
          const reader = new FileReader();
          reader.onload = () => safeResolve((reader.result as string) || "");
          reader.onerror = () => safeResolve("");
          reader.readAsDataURL(file);
        }
      };

      img.onerror = () => {
        clearTimeout(timer);
        try { URL.revokeObjectURL(objectUrl); } catch { }
        const reader = new FileReader();
        reader.onload = () => safeResolve((reader.result as string) || "");
        reader.onerror = () => safeResolve("");
        reader.readAsDataURL(file);
      };

      img.src = objectUrl;
    } catch {
      clearTimeout(timer);
      const reader = new FileReader();
      reader.onload = () => safeResolve((reader.result as string) || "");
      reader.onerror = () => safeResolve("");
      reader.readAsDataURL(file);
    }
  });
}

export async function uploadGalleryPhoto(
  coupleId: string,
  file: File,
  caption: string,
  uploadedBy: string
): Promise<GalleryItem> {
  // Compress image instantly in browser (<100ms) into lightweight JPEG data URL
  const compressedDataUrl = await compressImageToBase64(file, 900, 0.75);

  const item: GalleryItem = {
    id: Date.now().toString(),
    url: compressedDataUrl,
    caption: caption.trim(),
    uploadedBy,
    uploadedAt: new Date().toISOString(),
  };

  await setDoc(
    doc(db, "lovepages", coupleId),
    {
      gallery: arrayUnion(item),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  return item;
}

export async function addGalleryPhotoByUrl(
  coupleId: string,
  url: string,
  caption: string,
  uploadedBy: string
): Promise<GalleryItem> {
  const item: GalleryItem = {
    id: Date.now().toString(),
    url: url.trim(),
    caption: caption.trim(),
    uploadedBy,
    uploadedAt: new Date().toISOString(),
  };

  await setDoc(
    doc(db, "lovepages", coupleId),
    {
      gallery: arrayUnion(item),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  return item;
}

export async function deleteGalleryPhoto(coupleId: string, photoId: string): Promise<void> {
  const lp = await getLovePage(coupleId);
  if (!lp) return;
  const updatedGallery = (lp.gallery || []).filter(item => item.id !== photoId);
  await updateDoc(doc(db, "lovepages", coupleId), {
    gallery: updatedGallery,
    updatedAt: serverTimestamp(),
  });
}

// ── TIMELINE ─────────────────────────────────────

export async function addTimelineItem(coupleId: string, item: Omit<TimelineItem, "id">): Promise<TimelineItem> {
  const newItem: TimelineItem = { ...item, id: Date.now().toString() };
  await updateDoc(doc(db, "lovepages", coupleId), {
    timeline: arrayUnion(newItem),
    updatedAt: serverTimestamp(),
  });
  return newItem;
}

export async function deleteTimelineItem(coupleId: string, itemId: string): Promise<void> {
  const lp = await getLovePage(coupleId);
  if (!lp) return;
  const updated = (lp.timeline || []).filter(item => item.id !== itemId);
  await updateDoc(doc(db, "lovepages", coupleId), {
    timeline: updated,
    updatedAt: serverTimestamp(),
  });
}

// ── LOVE LETTERS ─────────────────────────────────

export async function addLoveLetter(coupleId: string, letter: Omit<LoveLetter, "id">): Promise<LoveLetter> {
  const newLetter: LoveLetter = { ...letter, id: Date.now().toString() };
  await updateDoc(doc(db, "lovepages", coupleId), {
    loveLetters: arrayUnion(newLetter),
    updatedAt: serverTimestamp(),
  });
  return newLetter;
}

export async function deleteLoveLetter(coupleId: string, letterId: string): Promise<void> {
  const lp = await getLovePage(coupleId);
  if (!lp) return;
  const updated = (lp.loveLetters || []).filter(item => item.id !== letterId);
  await updateDoc(doc(db, "lovepages", coupleId), {
    loveLetters: updated,
    updatedAt: serverTimestamp(),
  });
}

// ── WISHLIST ─────────────────────────────────────

export async function addWishlistItem(coupleId: string, item: Omit<WishlistItem, "id">): Promise<WishlistItem> {
  const newItem: WishlistItem = { ...item, id: Date.now().toString() };
  await updateDoc(doc(db, "lovepages", coupleId), {
    wishlist: arrayUnion(newItem),
    updatedAt: serverTimestamp(),
  });
  return newItem;
}

export async function toggleWishlistItem(coupleId: string, itemId: string): Promise<void> {
  const lp = await getLovePage(coupleId);
  if (!lp) return;
  const updated = (lp.wishlist || []).map(item =>
    item.id === itemId ? { ...item, done: !item.done } : item
  );
  await updateDoc(doc(db, "lovepages", coupleId), {
    wishlist: updated,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteWishlistItem(coupleId: string, itemId: string): Promise<void> {
  const lp = await getLovePage(coupleId);
  if (!lp) return;
  const updated = (lp.wishlist || []).filter(item => item.id !== itemId);
  await updateDoc(doc(db, "lovepages", coupleId), {
    wishlist: updated,
    updatedAt: serverTimestamp(),
  });
}

// ── SONGS ────────────────────────────────────────

export async function addSong(coupleId: string, song: Omit<Song, "id">): Promise<Song> {
  const newSong: Song = { ...song, id: Date.now().toString() };
  await updateDoc(doc(db, "lovepages", coupleId), {
    songs: arrayUnion(newSong),
    updatedAt: serverTimestamp(),
  });
  return newSong;
}

export async function deleteSong(coupleId: string, songId: string): Promise<void> {
  const lp = await getLovePage(coupleId);
  if (!lp) return;
  const updated = (lp.songs || []).filter(item => item.id !== songId);
  await updateDoc(doc(db, "lovepages", coupleId), {
    songs: updated,
    updatedAt: serverTimestamp(),
  });
}

