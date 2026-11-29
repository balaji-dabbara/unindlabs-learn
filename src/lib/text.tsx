/** Renders `backtick` spans in lesson text as inline code. */
export const rich = (text: string) =>
  text.split(/(`[^`]+`)/g).map((part, index) =>
    part.startsWith('`') && part.endsWith('`') ? <code key={index}>{part.slice(1, -1)}</code> : part,
  );

/** Lower-cases a leading capital for mid-sentence use, but leaves acronyms like "SQL" or "HTTP" alone. */
export const lowerFirst = (text: string) =>
  /^[A-Z][a-z]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

export const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;
