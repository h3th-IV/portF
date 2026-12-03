const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2025-09" -> "Sep 2025" */
export function formatMonth(ym: string): string {
  const [y, m] = ym.split("-").map(Number);
  if (!y || !m) return ym;
  return `${MONTHS[m - 1]} ${y}`;
}

export function formatPeriod(start?: string, end?: string | null, label?: string): string {
  if (label) return label;
  if (!start) return "";
  return `${formatMonth(start)} — ${end ? formatMonth(end) : "Present"}`;
}

/** Human duration like "1y 5m"; computed against `now` for current roles. */
export function formatDuration(start?: string, end?: string | null, now = new Date()): string | null {
  if (!start) return null;
  const [sy, sm] = start.split("-").map(Number);
  let ey: number;
  let em: number;
  if (end) {
    [ey, em] = end.split("-").map(Number);
  } else {
    ey = now.getUTCFullYear();
    em = now.getUTCMonth() + 1;
  }
  const months = (ey - sy) * 12 + (em - sm) + 1;
  if (months <= 0) return null;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y ? `${y}y` : "", m ? `${m}m` : ""].filter(Boolean).join(" ");
}
