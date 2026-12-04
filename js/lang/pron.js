/* Easy Chinese pronunciation adapter for the shared coach (core/views/pron-coach.js).
   - Sounds: the recogniser's characters are read back to pinyin and compared
     with the target syllable by syllable (engine/syllables.js): initial,
     final, and the tone of the word the recogniser chose.
   - Tones: the pitch of the recording is cut into syllables and each contour
     is classified against the tones the phrase is really said with
     (engine/tones.js: third-tone, 不 and 一 sandhi applied to the target).
   Tones are only scored when the syllables can be told apart; a long phrase
   said in one breath gets its contour drawn but no tone score. */
import { spokenTones, toneShape, levelScale, toLevels, judgeTone } from '../engine/tones.js';
import { compare } from '../engine/syllables.js';
import { readingDict, toPinyin } from '../engine/reading.js';
import { toMarked } from '../engine/pinyin.js';
import { speakerRange, segmentUnits, unitContour } from '../../core/speech/contour.js';
import { t, tr, meaningOf } from '../../core/i18n.js';
import { zhRuby } from '../ui/zhtext.js';

const SLOT = /\[[^\]]+\]/g;
const MAX_ESTIMATED = 4;     // syllables whose boundaries may be estimated and still be scored

/** Build a coach target from a speaking step or a word ({ id, zh, pinyin, en/ja or meaning }). */
export function targetFor(item, { dict = null } = {}) {
  const pinyin = item.pinyin || '';
  return {
    id: item.id,
    text: item.zh,
    reading: pinyin,
    meaning: tr(item, 'en', 'ja') || meaningOf(item) || '',
    speak: { text: item.zh, opts: {} },
    tones: spokenTones(item.zh, pinyin),
    hasSlots: SLOT.test(item.zh) || SLOT.test(pinyin),
    dict
  };
}

/** Progress keys for the sounds an alignment exercised (initials and finals). */
export function soundsOf(ops) {
  const out = [];
  for (const o of ops) {
    if (o.type !== 'match' && o.type !== 'sub' && o.type !== 'del') continue;
    const s = o.t;
    if (!s || s.wild) continue;
    if (s.initial) out.push({ key: `ini:${s.initial}`, ok: o.type === 'match' || (o.type === 'sub' && o.ini) });
    if (s.final) out.push({ key: `fin:${s.final}`, ok: o.type === 'match' || (o.type === 'sub' && o.fin) });
  }
  return out;
}

export function scoreTranscript(target, alternatives) {
  let best = null;
  for (const raw of alternatives) {
    const py = toPinyin(raw, target.dict);
    const r = compare(target.reading, py);
    if (!best || r.score > best.score) best = { ...r, transcript: raw, pinyin: py };
  }
  if (!best) return null;
  const chips = [];
  for (const o of best.ops) {
    if (o.type === 'match') chips.push({ text: o.t.text, state: 'ok' });
    else if (o.type === 'sub') chips.push({ text: o.t.text, sub: o.s.text, state: o.ini && o.fin && !o.tone ? 'tone' : 'bad', title: t('heard_x', { x: o.s.text }) });
    else if (o.type === 'del') chips.push({ text: o.t.text, state: 'missing', title: t('missing') });
    else if (o.type === 'wild') chips.push({ text: o.s.text, state: 'wild' });
    else if (o.type === 'ins') chips.push({ text: o.s.text, state: 'extra', title: t('extra') });
  }
  return {
    score: best.score,
    heard: `${best.transcript}${best.pinyin ? ` · ${toMarked(best.pinyin)}` : ''}`,
    chips,
    tips: best.tips,
    note: best.unknown ? t('unknown_chars_note') : null,
    sounds: soundsOf(best.ops)
  };
}

const clampLevel = (v) => Math.max(0.6, Math.min(5.4, v));

export function scoreProsody(target, track) {
  const tones = target.tones || [];
  const n = tones.length;
  if (!n || target.hasSlots) return null;
  const seg = segmentUnits(track, n);
  if (!seg) return null;
  const range = speakerRange(track);
  const { step, heightKnown } = levelScale(range.span, n);
  const centre = (range.low + range.high) / 2;
  const estimated = seg.method !== 'runs';
  const fullLens = seg.units.filter((_, i) => tones[i].say !== 0).map((u) => u.end - u.start);
  const meanFull = fullLens.length ? fullLens.reduce((a, b) => a + b, 0) / fullLens.length : 0;

  const units = [], tips = [], sounds = [], notes = [];
  let judged = 0, right = 0, wanted = 0;
  tones.forEach((tn, i) => {
    const u = seg.units[i];
    const c = unitContour(track, u, range.median);
    const levels = c && c.coverage >= 0.4 ? toLevels(c.values, step, centre) : null;
    const unit = { label: tn.text, target: toneShape(tn.say, { final: tn.breakAfter }), heard: levels ? levels.map(clampLevel) : null, state: 'unknown' };
    if (tn.say === 0) {
      // Neutral tone has no shape of its own: only its length can be judged, and only with real boundaries.
      if (!estimated && meanFull) {
        const ok = (u.end - u.start) <= meanFull * 0.9;
        unit.state = ok ? 'ok' : 'bad'; judged++; if (ok) right++;
        sounds.push({ key: 'tone:0', ok });
        if (!ok) tips.push(`${tn.text}: ${t('tone_tip_0')}`);
      }
    } else {
      wanted++;
      if (levels) {
        const j = judgeTone(levels, tn.accept, { heightKnown });
        unit.state = j.ok ? 'ok' : 'bad'; judged++; if (j.ok) right++;
        if (!j.ok) {
          unit.sub = t('ptone_heard_short', { n: j.heard });
          tips.push(`${t('ptone_tip', { syl: tn.text, target: t(`tone_name_${tn.say}`), heard: t(`tone_name_${j.heard}`) })} ${t(`tone_tip_${tn.say}`)}`);
        }
        sounds.push({ key: tn.rule && tn.rule !== 'reduplication' ? `sandhi:${tn.rule}` : `tone:${tn.say}`, ok: j.ok });
      }
    }
    if (tn.rule === 'third') notes.push(t('ptone_note_third', { syl: tn.text }));
    else if (tn.rule === 'bu') notes.push(t('ptone_note_bu'));
    else if (tn.rule === 'yi') notes.push(t('ptone_note_yi', { n: tn.say }));
    units.push(unit);
  });

  let confident = true, reason = '';
  if (wanted && judged < Math.ceil(wanted * 0.6)) { confident = false; reason = t('ptone_reason_unvoiced'); }
  else if (estimated && n > MAX_ESTIMATED) { confident = false; reason = t('ptone_reason_run', { n }); }
  else if (!judged) { confident = false; reason = t('ptone_reason_unvoiced'); }
  if (!heightKnown && confident && n === 1) notes.push(t('ptone_note_single'));
  return {
    kind: 'tone', confident, reason,
    score: judged ? Math.round((right / judged) * 100) : null,
    even: estimated && confident,
    units, continuous: false,
    tips: [...new Set(tips)].slice(0, 4),
    notes: [...new Set(notes)].slice(0, 2),
    sounds
  };
}

export function soundLabel(key) {
  const [kind, x] = String(key).split(':');
  if (kind === 'tone') return t(`tone_name_${x}`);
  if (kind === 'sandhi') return t(`ptone_label_${x}`);
  if (kind === 'ini') return t('ptone_label_initial', { x });
  if (kind === 'fin') return t('ptone_label_final', { x });
  return key;
}

/** Sound keys a target exercises (for choosing drill items). */
function keysOf(target) {
  const keys = new Set();
  for (const tn of target.tones) {
    keys.add(tn.rule && tn.rule !== 'reduplication' ? `sandhi:${tn.rule}` : `tone:${tn.say}`);
    if (tn.initial) keys.add(`ini:${tn.initial}`);
    if (tn.final) keys.add(`fin:${tn.final}`);
  }
  return [...keys];
}

/** Reading dictionary for the recogniser's characters: loaded levels, the pinyin stage, and the given lines. */
export async function buildDict(steps = []) {
  const [{ loadAllHsk }, { loadPinyin }] = await Promise.all([import('../content/hsk.js'), import('../content/pinyin-stage.js')]);
  const hsk = await loadAllHsk();
  const py = await loadPinyin().catch(() => null);
  const words = [], chars = [];
  for (const lv of Object.values(hsk)) { words.push(...lv.vocab); chars.push(...lv.chars); }
  if (py) words.push(...py.allWords);
  for (const s of steps) {
    for (const [text, pinyin] of [[s.zh, s.pinyin], [s.q, s.qPinyin]]) if (text && pinyin) words.push({ zh: text.replace(SLOT, ''), pinyin: pinyin.replace(SLOT, '') });
    for (const alt of s.alt || []) if (s.pinyin) words.push({ zh: alt, pinyin: s.pinyin.replace(SLOT, '') });
  }
  return readingDict(words.filter((w) => w.zh && !/[\s\p{P}]/u.test(w.zh)), chars);
}

let poolCache = null;
/** Everything that can be practised now: pinyin-stage words and the lines of unlocked speaking sets. */
export function pool() {
  if (!poolCache) {
    poolCache = (async () => {
      const [{ speakingMenu, stepsFor }, { loadPinyin, passedGroups }] = await Promise.all([import('../content/speaking.js'), import('../content/pinyin-stage.js')]);
      const items = [];
      const py = await loadPinyin().catch(() => null);
      if (py) {
        // Words of the sound groups already passed, plus the first group so a new learner has something to say.
        const passed = await passedGroups().catch(() => new Set());
        const first = py.groups[0]?.id;
        for (const w of py.allWords) if (passed.has(w.group) || w.group === first) items.push(w);
      }
      const menu = await speakingMenu().catch(() => ({}));
      for (const sets of Object.values(menu)) {
        for (const set of sets) {
          if (!set.unlocked) continue;
          for (const s of stepsFor(set)) if (s.kind !== 'listen' && s.zh && s.pinyin) items.push(s);
        }
      }
      const dict = await buildDict(items).catch(() => null);
      const seen = new Set();
      const out = [];
      for (const it of items) {
        if (!it.id || seen.has(it.id)) continue;
        seen.add(it.id);
        const target = targetFor(it, { dict });
        if (target.hasSlots || !target.tones.length || target.tones.length > 8) continue;
        out.push({ target, sounds: keysOf(target) });
      }
      return out;
    })();
    poolCache.catch(() => { poolCache = null; });
  }
  return poolCache;
}

/** The phrase as the app shows Chinese everywhere else: characters with pinyin above. */
export function renderTarget(target) { return zhRuby(target.text, target.reading, { cls: 'zh' }); }
