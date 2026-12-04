import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spokenTones, classifyTone, judgeTone, toLevels, levelScale, TONE_SHAPES } from '../js/engine/tones.js';
import { trackF0 } from '../core/speech/f0.js';
import { speakerRange, segmentUnits, unitContour } from '../core/speech/contour.js';
import { synth, st } from '../core/speech/synth.js';

const say = (zh, py) => spokenTones(zh, py).map((s) => s.say).join('');
const rules = (zh, py) => spokenTones(zh, py).map((s) => s.rule || '-').join(' ');

test('third-tone sandhi: 3 3 -> 2 3', () => {
  assert.equal(say('你好', 'nǐ hǎo'), '23');
  assert.equal(say('很好', 'hěn hǎo'), '23');
  assert.equal(say('可以', 'kě yǐ'), '23');
  assert.equal(rules('你好', 'nǐ hǎo'), 'third -');
});

test('third-tone sandhi in a run of three accepts both groupings for the first', () => {
  const s = spokenTones('我很好', 'wǒ hěn hǎo');
  assert.deepEqual(s.map((x) => x.say), [2, 2, 3]);
  assert.deepEqual(s[0].accept, [2, 3]);
  assert.deepEqual(s[1].accept, [2]);
  assert.deepEqual(s[2].accept, [3]);
});

test('third tones separated by punctuation or another tone do not change', () => {
  assert.equal(say('好，我来', 'hǎo, wǒ lái'), '332');
  assert.equal(say('我是', 'wǒ shì'), '34');
  assert.equal(say('你们好', 'nǐ men hǎo'), '303');
});

test('不 becomes second tone before a fourth tone only', () => {
  assert.equal(say('不是', 'bù shì'), '24');
  assert.equal(say('不对', 'bù duì'), '24');
  assert.equal(say('不好', 'bù hǎo'), '43');
  assert.equal(say('不来', 'bù lái'), '42');
  assert.equal(say('不吃', 'bù chī'), '41');
  assert.equal(rules('不是', 'bù shì'), 'bu -');
});

test('一 changes before other syllables', () => {
  assert.equal(say('一个', 'yī gè'), '24');
  assert.equal(say('一样', 'yī yàng'), '24');
  assert.equal(say('一天', 'yī tiān'), '41');
  assert.equal(say('一年', 'yī nián'), '42');
  assert.equal(say('一起', 'yī qǐ'), '43');
  assert.equal(say('一点儿', 'yī diǎnr'), '43');
});

test('一 stays first tone when counting, in ordinals and at the end', () => {
  assert.equal(say('一', 'yī'), '1');
  assert.equal(say('第一', 'dì yī'), '41');
  assert.equal(say('十一', 'shí yī'), '21');
  assert.equal(say('一月', 'yī yuè'), '14');
  assert.equal(say('一二三', 'yī èr sān'), '141');
  assert.equal(say('二十一岁', 'èr shí yī suì'), '4214');
});

test('一 and 不 between repeated characters are neutral', () => {
  assert.equal(say('看一看', 'kàn yī kàn'), '404');
  assert.equal(say('是不是', 'shì bù shì'), '404');
  assert.equal(say('好不好', 'hǎo bù hǎo'), '303');
});

test('sandhi is skipped safely when characters and pinyin do not line up', () => {
  const s = spokenTones('你好吗朋友', 'nǐ hǎo');
  assert.deepEqual(s.map((x) => x.say), [2, 3]);     // third-tone rule needs only the tones
  assert.equal(s[0].char, null);
  assert.equal(say('[name]不是', '[name] bù shì'), '24');
});

test('neutral tones written in the data are kept', () => {
  assert.equal(say('谢谢', 'xiè xie'), '40');
  assert.equal(say('妈妈', 'mā ma'), '10');
});

test('classifyTone names the four textbook shapes', () => {
  for (const tone of [1, 2, 4]) assert.equal(classifyTone(TONE_SHAPES[tone]).tone, tone);
  assert.equal(classifyTone(TONE_SHAPES[3]).tone, 3);
  assert.equal(classifyTone(TONE_SHAPES['3h']).tone, 3);
});

test('classifyTone on synthetic contours with a narrow, learner-like range', () => {
  assert.equal(classifyTone([4.2, 4.3, 4.2, 4.3, 4.2]).tone, 1);
  assert.equal(classifyTone([2.6, 2.7, 3.0, 3.6, 4.2]).tone, 2);
  assert.equal(classifyTone([2.2, 1.8, 1.6, 1.9, 2.6]).tone, 3);
  assert.equal(classifyTone([4.4, 3.9, 3.2, 2.4, 1.8]).tone, 4);
  assert.equal(classifyTone([1.8, 1.6, 1.5, 1.4, 1.4]).tone, 3, 'low and nearly level is a half third, not a first tone');
});

test('without height information a level contour is called first tone and flagged by judgeTone', () => {
  const flat = [3, 3, 3.05, 3, 3];
  assert.equal(classifyTone(flat, { heightKnown: false }).tone, 1);
  assert.equal(judgeTone(flat, [1], { heightKnown: false }).ok, true);
  assert.equal(judgeTone(flat, [4], { heightKnown: false }).ok, false);
  assert.equal(judgeTone(flat, [2], { heightKnown: false }).ok, false);
});

test('judgeTone accepts either tone where sandhi allows both', () => {
  assert.equal(judgeTone([2.6, 2.7, 3.0, 3.6, 4.2], [2, 3]).ok, true);
  assert.equal(judgeTone([2.2, 1.6, 1.2, 1, 1], [2, 3]).ok, true);
  assert.equal(judgeTone([5, 4.4, 3.4, 2.2, 1], [2, 3]).ok, false);
  assert.equal(judgeTone([5, 4.4, 3.4, 2.2, 1], [2, 3]).heard, 4);
});

/* End to end: synthesise "syllables" with real pitch movement, track them, cut them, classify them. */
function tonesOf(pieces) {
  const audio = synth([{ ms: 150, silence: true }, ...pieces, { ms: 150, silence: true }], 16000, { noise: 0.002 });
  const track = trackF0(audio, 16000);
  const n = pieces.filter((p) => !p.silence).length;
  const seg = segmentUnits(track, n);
  const range = speakerRange(track);
  const { step, heightKnown } = levelScale(range.span, n);
  const centre = (range.low + range.high) / 2;
  return seg.units.map((u) => classifyTone(toLevels(unitContour(track, u, range.median).values, step, centre), { heightKnown }).tone);
}
const B = 180;      // a mid voice
const T = {
  1: { ms: 280, from: st(B, 4), to: st(B, 4) },
  2: { ms: 280, from: st(B, -1), to: st(B, 4) },
  3: { ms: 360, from: st(B, -3), via: st(B, -6), to: st(B, 1) },
  4: { ms: 240, from: st(B, 5), to: st(B, -5) }
};
const gap = { ms: 90, silence: true };

test('synthetic audio: the four tones in sequence are tracked, cut and classified', () => {
  assert.deepEqual(tonesOf([T[1], gap, T[2], gap, T[3], gap, T[4]]), [1, 2, 3, 4]);
  assert.deepEqual(tonesOf([T[4], gap, T[1], gap, T[2]]), [4, 1, 2]);
});

test('synthetic audio: single syllables are classified by shape alone', () => {
  assert.deepEqual(tonesOf([T[2]]), [2]);
  assert.deepEqual(tonesOf([T[4]]), [4]);
  assert.deepEqual(tonesOf([T[3]]), [3]);
  assert.deepEqual(tonesOf([T[1]]), [1]);
});

test('synthetic audio: a low voice and a high voice give the same answers', () => {
  for (const base of [105, 260]) {
    const t = (a, b, ms = 280) => ({ ms, from: st(base, a), to: st(base, b) });
    assert.deepEqual(tonesOf([t(4, 4), gap, t(5, -5, 240), gap, t(-1, 4)]), [1, 4, 2], `base ${base} Hz`);
  }
});
