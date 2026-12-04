/* Mandarin tones for speaking feedback: the tones a phrase is really said with
   (tone sandhi applied to the dictionary pinyin), the shape of each tone on
   the five-level scale, and a classifier that names the tone of a measured
   pitch contour. Pure functions; core/speech supplies the contours.

   Scale: 1 (lowest) … 5 (highest) of the speaker's own range.
     tone 1  55    high and level          tone 2  35   rising
     tone 3  214   low dip (full form)     tone 4  51   falling
             21    low (before another syllable: the "half third")
     neutral       short and light; its pitch follows the syllable before it */
import { syllables } from './pinyin.js';

const HAN = /\p{Script=Han}/u;
const NUMERAL = /[零〇一二三四五六七八九十]/;
const ORDINAL_AFTER = /[月号日楼]/;

export const TONE_SHAPES = {
  1: [5, 5, 5, 5, 5],
  2: [3, 3, 3.3, 4.1, 5],
  3: [2.1, 1.3, 1, 1.3, 2.6, 4],
  '3h': [2.2, 1.6, 1.2, 1, 1],
  4: [5, 4.4, 3.4, 2.2, 1],
  0: [3, 2.6]
};

/**
 * Tones as spoken. Input: the characters and their dictionary pinyin.
 * Returns one entry per syllable:
 *   { text, base, initial, final, tone (dictionary), say (spoken tone),
 *     accept: [tones that count as right], rule: null | 'third' | 'bu' | 'yi' | 'reduplication', char }
 * Rules:
 *   - third + third: the first is said as a second tone. In a run of three or
 *     more, every third tone but the last may rise; how a native speaker
 *     groups them varies, so 2 and 3 are both accepted for the earlier ones.
 *   - 不 (bù) is said bú before a fourth tone.
 *   - 一 (yī) is said yí before a fourth tone and yì before a first, second or
 *     third tone; it stays yī when counting, in ordinals (第一, 一月, 一号)
 *     and at the end of a phrase.
 *   - 一 or 不 between two identical characters (看一看, 是不是) is neutral.
 * A third tone that is not final in its phrase is the low "half third" (21).
 */
export function spokenTones(zh, pinyin) {
  const syl = syllables(String(pinyin || '').replace(/\[[^\]]+\]/g, ' '));
  const text = String(zh || '').replace(/\[[^\]]+\]/g, '，');
  // Characters with phrase breaks: a break after a syllable when punctuation follows its character.
  const chars = [];
  for (const ch of text) {
    if (HAN.test(ch)) chars.push({ ch, breakAfter: false });
    else if (/[\s]/.test(ch)) continue;
    else if (chars.length) chars[chars.length - 1].breakAfter = true;
  }
  // Erhua: 儿 that has no syllable of its own is folded into the one before.
  let aligned = null;
  if (chars.length === syl.length) aligned = chars;
  else {
    const folded = [];
    let si = 0;
    for (let i = 0; i < chars.length; i++) {
      if (chars[i].ch === '儿' && folded.length && syl[si - 1]?.erhua) { folded[folded.length - 1].breakAfter = chars[i].breakAfter; continue; }
      folded.push(chars[i]); si++;
    }
    if (folded.length === syl.length) aligned = folded;
  }
  const out = syl.map((s, i) => ({ text: s.text, base: s.base, initial: s.initial, final: s.final, tone: s.tone, say: s.tone, accept: [s.tone], rule: null, char: aligned ? aligned[i].ch : null, breakAfter: aligned ? aligned[i].breakAfter : false }));
  const n = out.length;
  if (n) out[n - 1].breakAfter = true;

  if (aligned) {
    for (let i = 0; i < n; i++) {
      const u = out[i], prev = out[i - 1], next = u.breakAfter ? null : out[i + 1];
      if ((u.char === '一' || u.char === '不') && prev && next && prev.char === next.char && !prev.breakAfter) {
        u.say = 0; u.accept = [0, u.tone]; u.rule = 'reduplication'; continue;
      }
      if (u.char === '不' && u.tone === 4 && next && next.tone === 4) { u.say = 2; u.accept = [2]; u.rule = 'bu'; continue; }
      if (u.char === '一' && u.tone === 1) {
        const counting = !next || NUMERAL.test(next.char || '') || ORDINAL_AFTER.test(next.char || '') || (prev && !prev.breakAfter && (prev.char === '第' || NUMERAL.test(prev.char || '')));
        if (counting) continue;
        if (next.tone === 4) { u.say = 2; u.accept = [2]; u.rule = 'yi'; }
        else if (next.tone >= 1 && next.tone <= 3) { u.say = 4; u.accept = [4]; u.rule = 'yi'; }
      }
    }
  }
  // Third-tone sandhi works on the dictionary tones, inside a phrase.
  let i = 0;
  while (i < n) {
    if (out[i].tone !== 3 || out[i].rule) { i++; continue; }
    let j = i;
    while (j + 1 < n && !out[j].breakAfter && out[j + 1].tone === 3 && !out[j + 1].rule) j++;
    const run = j - i + 1;
    for (let k = i; k < j; k++) {
      out[k].say = 2; out[k].rule = 'third';
      out[k].accept = run === 2 || k === j - 1 ? [2] : [2, 3];
    }
    i = j + 1;
  }
  return out;
}

function resample(values, points) {
  const out = [];
  for (let p = 0; p < points; p++) {
    const x = ((values.length - 1) * p) / (points - 1);
    const a = Math.floor(x), b = Math.min(values.length - 1, a + 1);
    out.push(values[a] + (values[b] - values[a]) * (x - a));
  }
  return out;
}
const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;

/** The drawn shape of a spoken tone (five-level scale). `final` picks the full third tone. */
export function toneShape(tone, { final = true } = {}) {
  if (tone === 3) return final ? TONE_SHAPES[3] : TONE_SHAPES['3h'];
  return TONE_SHAPES[tone] || TONE_SHAPES[0];
}

/**
 * Semitones per level for this recording. A wide-ranging utterance tells us
 * the speaker's range; a short or flat one does not, so a typical value is used
 * and height is not trusted (heightKnown false).
 */
export function levelScale(spanSemitones, unitCount) {
  const heightKnown = unitCount >= 2 && spanSemitones >= 4;
  const step = heightKnown ? Math.min(3, Math.max(1.6, spanSemitones / 4)) : 2.2;
  return { step, heightKnown };
}

/** Contour in semitones (relative to the speaker's median) -> five-level scale. */
export function toLevels(values, step, centre = 0) { return values.map((v) => 3 + (v - centre) / step); }

/**
 * Name the tone of one measured contour.
 * `levels` is the contour on the five-level scale (see toLevels). The shape
 * (how the pitch moves) always counts; the height (how high it sits in the
 * speaker's range) counts only when `heightKnown`.
 * Returns { tone, second, margin, distances: { 1, 2, 3, 4 } }; margin is how
 * much better the best tone fits than the runner-up (small = unsure).
 */
export function classifyTone(levels, { heightKnown = true } = {}) {
  const pts = 8;
  const obs = resample(levels, pts);
  const om = mean(obs);
  const wH = heightKnown ? 0.45 : 0;
  const dist = (tmpl) => {
    const tp = resample(tmpl, pts), tm = mean(tp);
    let shapeErr = 0;
    for (let i = 0; i < pts; i++) { const e = (obs[i] - om) - (tp[i] - tm); shapeErr += e * e; }
    return shapeErr / pts + wH * (om - tm) * (om - tm);
  };
  const distances = { 1: dist(TONE_SHAPES[1]), 2: dist(TONE_SHAPES[2]), 3: Math.min(dist(TONE_SHAPES[3]), dist(TONE_SHAPES['3h'])), 4: dist(TONE_SHAPES[4]) };
  // A real dip (down, then up again, with the low point inside the syllable) is the mark of a
  // third tone. Template distance alone confuses it with a late-rising second tone or, in a
  // narrow voice, with a level tone, so the dip is checked directly. A second tone may sag a
  // little before it rises; that counts as a dip only when it is deep relative to the rise.
  let min = Infinity, minAt = 0;
  obs.forEach((v, i) => { if (v < min) { min = v; minAt = i; } });
  const depth = obs[0] - min, riseAfter = obs[pts - 1] - min, pos = minAt / (pts - 1);
  if (pos >= 0.15 && pos <= 0.8 && depth >= 0.35 && riseAfter >= 0.3 && depth / riseAfter >= 0.22) {
    distances[3] *= 0.5;
    distances[1] += 0.15 + 0.3 * depth;
    distances[2] += 0.15 + 0.3 * depth;
  }
  const order = [1, 2, 3, 4].sort((a, b) => distances[a] - distances[b]);
  return { tone: order[0], second: order[1], margin: distances[order[1]] - distances[order[0]], distances };
}

/**
 * Does a measured contour count as the target tone?
 * Returns { ok, heard, sure }: ok when the best-fitting tone is accepted, or
 * an accepted tone fits nearly as well (within `slack`); sure is false when
 * the two best tones are too close to call.
 */
export function judgeTone(levels, accept, { heightKnown = true, slack = 0.35 } = {}) {
  const c = classifyTone(levels, { heightKnown });
  const bestAccepted = Math.min(...accept.filter((x) => x >= 1 && x <= 4).map((x) => c.distances[x]));
  const ok = accept.includes(c.tone) || bestAccepted - c.distances[c.tone] <= slack;
  return { ok, heard: c.tone, sure: c.margin > 0.25 || ok, distances: c.distances };
}
