// ============================================
// LoveStory — Utility Functions
// ============================================

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  differenceInDays,
  differenceInMonths,
  differenceInYears,
  addYears,
  addMonths,
  isAfter,
  isSameDay,
  startOfDay,
} from "date-fns";
import type { RelationshipStats, MonthiversaryStats } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Calculate relationship stats from start date
export function getRelationshipStats(startDate: Date): RelationshipStats {
  const now = new Date();
  const days = Math.max(0, differenceInDays(now, startDate));
  const months = Math.max(0, differenceInMonths(now, startDate));
  const years = Math.max(0, differenceInYears(now, startDate));

  // Find next anniversary
  let nextAnniversary = addYears(startDate, years + 1);
  if (isAfter(startOfDay(now), startOfDay(nextAnniversary))) {
    nextAnniversary = addYears(startDate, years + 2);
  }
  const nextAnniversaryDays = Math.max(0, differenceInDays(startOfDay(nextAnniversary), startOfDay(now)));

  // Calculate Monthiversary (Mensiv Bulanan)
  const monthlyDay = startDate.getDate();
  const currentMonthiversaryDate = addMonths(startDate, months);
  const nextMonthiversaryDate = addMonths(startDate, months + 1);

  const isToday = isSameDay(startOfDay(now), startOfDay(currentMonthiversaryDate));

  let daysUntilNext = 0;
  let nextMonthNumber = months + 1;
  let targetNextDate = nextMonthiversaryDate;

  if (isToday) {
    daysUntilNext = 0;
    nextMonthNumber = months;
    targetNextDate = currentMonthiversaryDate;
  } else if (isAfter(startOfDay(now), startOfDay(currentMonthiversaryDate))) {
    daysUntilNext = Math.max(0, differenceInDays(startOfDay(nextMonthiversaryDate), startOfDay(now)));
    nextMonthNumber = months + 1;
    targetNextDate = nextMonthiversaryDate;
  } else {
    daysUntilNext = Math.max(0, differenceInDays(startOfDay(currentMonthiversaryDate), startOfDay(now)));
    nextMonthNumber = months;
    targetNextDate = currentMonthiversaryDate;
  }

  const monthiversary: MonthiversaryStats = {
    monthlyDay,
    currentMonthNumber: months,
    nextMonthNumber: Math.max(1, nextMonthNumber),
    nextMonthDate: targetNextDate,
    daysUntilNext,
    isToday,
  };

  return {
    days,
    months,
    years,
    nextAnniversaryDays,
    nextAnniversaryDate: nextAnniversary,
    startDate,
    monthiversary,
  };
}

// Generate a random 6-char invite code
export function generateInviteCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

// Generate slug from two names
export function generateSlug(name1: string, name2: string): string {
  const clean = (s: string) =>
    s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
  return `${clean(name1)}-and-${clean(name2)}-${Math.random().toString(36).slice(2, 6)}`;
}

// Format date to display
export function formatDate(date: Date | string, locale: string = "id-ID"): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Validate YouTube URL
export function getYouTubeEmbedUrl(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (match) return `https://www.youtube.com/embed/${match[1]}`;
  return null;
}

// Truncate text
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "…";
}

// Random GIF from dudububu set (1-20)
export function getRandomGif(seed?: number): string {
  const num = seed !== undefined ? (seed % 20) + 1 : Math.floor(Math.random() * 20) + 1;
  return `/gifs/dudububu${num}.gif`;
}

// Get GIF by index
export function getGif(index: number): string {
  const n = ((index - 1) % 20) + 1;
  return `/gifs/dudububu${n}.gif`;
}
