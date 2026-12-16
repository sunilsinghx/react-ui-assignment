const MS_PER_MINUTE = 60 * 1000;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;
const MS_PER_DAY = 24 * MS_PER_HOUR;

// Ordered largest first: the first unit that fits wins.
const RELATIVE_UNITS = [
  { label: 'day', ms: MS_PER_DAY },
  { label: 'hour', ms: MS_PER_HOUR },
  { label: 'min', ms: MS_PER_MINUTE },
];

/** 1 -> "st", 2 -> "nd", 3 -> "rd", 11 -> "th" */
function getOrdinalSuffix(day) {
  if (day >= 11 && day <= 13) return 'th';
  return { 1: 'st', 2: 'nd', 3: 'rd' }[day % 10] ?? 'th';
}

/** Format seconds as "Xm Ysec", or "Ysec" when under a minute. */
export function formatDuration(seconds) {
  if (!seconds) return '0m 0sec';

  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;

  return mins === 0 ? `${secs}sec` : `${mins}m ${secs}sec`;
}

/** Format a date string as relative time, e.g. "2 days ago". */
export function formatRelativeTime(dateString) {
  if (!dateString) return '—';

  const elapsedMs = Date.now() - new Date(dateString).getTime();

  for (const { label, ms } of RELATIVE_UNITS) {
    const count = Math.floor(elapsedMs / ms);
    if (count > 0) return `${count} ${label}${count > 1 ? 's' : ''} ago`;
  }

  return 'Just now';
}

/** Format a date string as "April 29th". */
export function formatDateLabel(dateString) {
  const date = new Date(dateString);
  const month = date.toLocaleString('en-US', { month: 'long' });
  const day = date.getDate();

  return `${month} ${day}${getOrdinalSuffix(day)}`;
}

/** Format a date string as "11:00 am". */
export function formatTime(dateString) {
  return new Date(dateString)
    .toLocaleString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
    .toLowerCase();
}

/** Group call sessions by their date label. */
export function groupCallsByDate(calls) {
  const groups = {};

  for (const call of calls) {
    const label = formatDateLabel(call.started_at);
    (groups[label] ??= []).push(call);
  }

  return groups;
}

/** Get up to two uppercase initials from a name. */
export function getInitials(name) {
  if (!name) return '?';

  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/** Get the first entry of the lastSession array, or null if there is none. */
export function getLastSessionDate(lastSessionArr) {
  return lastSessionArr?.[0] ?? null;
}