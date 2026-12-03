import { getServiceById, parsePrice, supplementTotal } from "@/lib/services";
import { MAX_BOOKING_DAYS_AHEAD, CLOSED_WEEKDAYS, toDateKey } from "@/lib/slots";
import type { PetHairLevel } from "@/lib/types";

export function computeTotal(serviceId: string | null, pet: PetHairLevel, stains: boolean | null): number | null {
  const s = serviceId ? getServiceById(serviceId) : undefined;
  if (!s) return null;
  return parsePrice(s.price) + supplementTotal(pet, stains === true);
}

export interface DayCell {
  key: string;
  date: Date;
  closed: boolean;
}

/** Les 60 prochains jours, de J+1 à J+60. */
export function nextDays(now: Date = new Date()): DayCell[] {
  const out: DayCell[] = [];
  for (let i = 1; i <= MAX_BOOKING_DAYS_AHEAD; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    out.push({ key: toDateKey(d), date: d, closed: CLOSED_WEEKDAYS.includes(d.getDay()) });
  }
  return out;
}

export const euro = (n: number) => `${n} €`;

/** "≈ 1 h 30" → 90 (minutes). */
export function durationMinutes(label: string): number {
  const h = label.match(/(\d+)\s*h/);
  const m = label.match(/h\s*(\d+)/);
  const onlyMin = !h ? label.match(/(\d+)\s*min/) : null;
  return (h ? Number(h[1]) * 60 : 0) + (m ? Number(m[1]) : 0) + (onlyMin ? Number(onlyMin[1]) : 0) || 90;
}

const pad = (n: number) => String(n).padStart(2, "0");
const stamp = (d: Date) =>
  `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

export function buildIcs(opts: {
  title: string;
  dateKey: string;
  time: string;
  minutes: number;
  location: string;
  description: string;
}): string {
  const start = new Date(`${opts.dateKey}T${opts.time}:00`);
  const end = new Date(start.getTime() + opts.minutes * 60000);
  const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ProClean Auto & Textil//FR",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${opts.dateKey}-${opts.time.replace(":", "")}@proclean`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART;TZID=Europe/Paris:${stamp(start)}`,
    `DTEND;TZID=Europe/Paris:${stamp(end)}`,
    `SUMMARY:${esc(opts.title)}`,
    `LOCATION:${esc(opts.location)}`,
    `DESCRIPTION:${esc(opts.description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadIcs(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_RE = /^(\+33|0)[1-9](?:[\s.-]?\d{2}){4}$/;
