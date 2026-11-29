/** Renders `backtick` spans in lesson text as inline code. */
export const rich = (text: string) =>
  text.split(/(`[^`]+`)/g).map((part, index) =>
    part.startsWith('`') && part.endsWith('`') ? <code key={index}>{part.slice(1, -1)}</code> : part,
  );

/** Lower-cases a leading capital for mid-sentence use, but leaves acronyms like "SQL" or "HTTP" alone. */
export const lowerFirst = (text: string) =>
  /^[A-Z][a-z]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

export const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

/** Formats an effort estimate: "25 min", "1 h 30 min", "12 h". Totals over 10 hours round to the hour. */
export const formatMinutes = (minutes: number) => {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours >= 10) return `${Math.round(minutes / 60)} h`;
  return rest ? `${hours} h ${rest} min` : `${hours} h`;
};
