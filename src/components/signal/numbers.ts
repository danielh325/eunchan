// Splits text into plain and highlighted segments so only real statistics are emphasised.
// Commas only group thousands ("7,400"), so a trailing sentence comma is never part of a number.
const numberToken = /(?:US\$|\$)?\d+(?:,\d{3})*(?:\.\d+)?(?:%|\+)?/g;

export type NumberSegment = { text: string; stat: boolean };

function isStat(text: string, start: number, token: string) {
  const before = text.slice(0, start);
  const after = text.slice(start + token.length);
  // digits glued to letters are names or codes ("3D CURE", "RF9"), not statistics
  if (/[a-z]$/i.test(before) || /^[a-z]/i.test(after)) return false;
  // bare four-digit years ("2026", "Class of 2030") stay muted; separators mean a count
  if (/^\d{4}$/.test(token)) {
    const year = Number(token);
    if (year >= 1900 && year <= 2099) return false;
  }
  // ranges ("aged 13 to 18") describe a span, not a result
  if (/^\s+to\s/i.test(after) || /\bto\s+$/i.test(before)) return false;
  return true;
}

export function numberSegments(text: string): NumberSegment[] {
  const segments: NumberSegment[] = [];
  let last = 0;
  for (const match of text.matchAll(numberToken)) {
    const start = match.index ?? 0;
    if (start > last) segments.push({ text: text.slice(last, start), stat: false });
    segments.push({ text: match[0], stat: isStat(text, start, match[0]) });
    last = start + match[0].length;
  }
  if (last < text.length) segments.push({ text: text.slice(last), stat: false });
  return segments;
}
