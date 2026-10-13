/**
 * Satori (next/og) has no right-to-left layout: it draws every line's words
 * and letters left to right, so Hebrew comes out backwards. A Hebrew line is
 * drawn instead as a row of words that flows right to left
 * (`flexDirection: "row-reverse"`, wrapping), each word with its characters
 * already in the order they are seen. This is a small slice of the Unicode
 * bidi algorithm, enough for titles:
 *
 * - Hebrew letters and the punctuation around them are reversed;
 * - Latin words and numbers keep their order, and a run of them
 *   ("GPT-LIVE-1 Realtime", "AI · hyper.sc") stays one piece, left to right;
 * - within a mixed word ("ב-WhatsApp") the pieces swap sides.
 */

// Hebrew letters (U+0590–U+05FF), and letters and digits that read left to right.
const HEBREW_CHARS = "\u0590-\u05FF";
const LTR_CHARS = "A-Za-z0-9\u00C0-\u024F";
const HEBREW = new RegExp(`[${HEBREW_CHARS}]`);
const STRONG_LTR = new RegExp(`[${LTR_CHARS}]`);
const PIECES = new RegExp(
  `[${HEBREW_CHARS}]+|[${LTR_CHARS}]+|[^${HEBREW_CHARS}${LTR_CHARS}]+`,
  "g",
);

const MIRROR: Record<string, string> = {
  "(": ")",
  ")": "(",
  "[": "]",
  "]": "[",
  "{": "}",
  "}": "{",
  "<": ">",
  ">": "<",
  "«": "»",
  "»": "«",
};

const reverse = (text: string) =>
  [...text]
    .reverse()
    .map((c) => MIRROR[c] ?? c)
    .join("");

/** One word with its characters in the order they are seen. */
function visualWord(word: string) {
  if (!HEBREW.test(word)) return word;
  type Piece = { text: string; ltr: boolean };
  const pieces: Piece[] = [];
  for (const text of word.match(PIECES) ?? [word]) {
    const ltr = STRONG_LTR.test(text);
    const last = pieces.at(-1);
    const before = pieces.at(-2);
    // Punctuation between two left-to-right pieces belongs to them ("v1.2").
    if (ltr && last && !last.ltr && !HEBREW.test(last.text) && before?.ltr) {
      pieces.pop();
      before.text += last.text + text;
    } else if (ltr && last?.ltr) last.text += text;
    else pieces.push({ text, ltr });
  }
  return pieces
    .reverse()
    .map((piece) => (piece.ltr ? piece.text : reverse(piece.text)))
    .join("");
}

/**
 * A right-to-left line as the words to lay out from the right, in reading
 * order, each ready to draw.
 */
export function rtlWords(line: string) {
  type Token = { text: string; latin: boolean };
  const tokens: Token[] = [];
  const words = line.split(/\s+/).filter(Boolean);
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const latin = !HEBREW.test(word) && STRONG_LTR.test(word);
    const neutral = !HEBREW.test(word) && !latin;
    const last = tokens.at(-1);
    const next = words[i + 1];
    const nextLatin = next && !HEBREW.test(next) && STRONG_LTR.test(next);
    // Latin words, and punctuation between them, stay one left-to-right run.
    if (last?.latin && (latin || (neutral && nextLatin)))
      last.text += ` ${word}`;
    else tokens.push({ text: word, latin });
  }
  return tokens.map((token) => visualWord(token.text));
}
