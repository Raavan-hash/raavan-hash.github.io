// Business layer: shared formatting rules.
import type { Money } from "@/types/domain";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function formatMoney(m: Money): string {
  return `€${m.amount % 1 === 0 ? m.amount : m.amount.toFixed(2)}`;
}

/** "10–13 Dec", or "29 Jan – 1 Feb" when the range crosses a month. */
export function formatDateRange(startIso: string, endIso: string): string {
  const s = new Date(`${startIso}T00:00:00`);
  const e = new Date(`${endIso}T00:00:00`);
  if (s.getMonth() === e.getMonth()) return `${s.getDate()}–${e.getDate()} ${MONTHS[s.getMonth()]}`;
  return `${s.getDate()} ${MONTHS[s.getMonth()]} – ${e.getDate()} ${MONTHS[e.getMonth()]}`;
}
