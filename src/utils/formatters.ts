/**
 * Format an amount in Pakistani Rupees (PKR).
 */
export function formatPKR(amount: number): string {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format duration in minutes into a readable string (e.g. "1h 30m").
 */
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
}

/**
 * Convert "HH:mm" string to total minutes since midnight.
 */
export function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

/**
 * Convert total minutes since midnight to "HH:mm" string.
 */
export function minutesToTime(totalMinutes: number): string {
  const hrs = Math.floor(totalMinutes / 60)
    .toString()
    .padStart(2, '0');
  const mins = (totalMinutes % 60).toString().padStart(2, '0');
  return `${hrs}:${mins}`;
}

/**
 * Format "HH:mm" to 12-hour display (e.g. "2:30 PM").
 */
export function formatTime12h(time: string): string {
  const [hStr, mStr] = time.split(':');
  const h = Number(hStr);
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr} ${period}`;
}

/**
 * Get today's date in local YYYY-MM-DD format.
 */
export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Add days to an ISO YYYY-MM-DD date string.
 */
export function addDaysISO(baseISO: string, days: number): string {
  const date = new Date(`${baseISO}T00:00:00`);
  date.setDate(date.getDate() + days);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Normalize Pakistani mobile numbers to "+923XXXXXXXXX".
 * Accepts "03XX-XXXXXXX", "03XXXXXXXXX", "+923XXXXXXXXX", "923XXXXXXXXX", etc.
 */
export function normalizePKPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('923') && digits.length === 12) {
    return `+${digits}`;
  }
  if (digits.startsWith('03') && digits.length === 11) {
    return `+92${digits.slice(1)}`;
  }
  if (digits.startsWith('3') && digits.length === 10) {
    return `+92${digits}`;
  }
  return phone.trim();
}

/**
 * Validate whether a phone string is a valid Pakistani mobile number.
 */
export function isValidPKPhone(phone: string): boolean {
  const normalized = normalizePKPhone(phone);
  return /^\+923\d{9}$/.test(normalized);
}

/**
 * Generate a unique internal ID.
 */
export function generateId(prefix = 'id'): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Generate a human-friendly booking reference code (e.g. "BB-2026-4821").
 */
export function generateReferenceCode(): string {
  const year = new Date().getFullYear();
  const num = Math.floor(1000 + Math.random() * 9000);
  return `BB-${year}-${num}`;
}
