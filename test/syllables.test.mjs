import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installDom } from '../core/test/helpers.mjs';

installDom();
await import('../js/lang/pack.js');
const { toSyllables, align, compare, bestOf } = await import('../js/engine/syllables.js');
const { readingDict, toPinyin, numberToChars } = await import('../js/engine/reading.js');
const { syllables, toNumbered, toMarked } = await import('../js/engine/pinyin.js');
const pron = await import('../js/lang/pron.js');
const { trackF0 } = await import('../core/speech/f0.js');
const { synth, st } = await import('../core/speech/synth.js');

test('pinyin is split into initial, final and tone', () => {
  const s = syllables('nǐ hǎo ma');
  assert.deepEqual(s.map((x) => [x.initial, x.final, x.tone]), [['n', 'i', 3], ['h', 'ao', 3], ['m', 'a', 0]]);
  assert.deepEqual(syllables('zhōngguó').map((x) => x.initial + '|' + x.final + x.tone), ['zh|ong1', 'g|uo2']);
  assert.deepEqual(syllables('xuéxí').map((x) => x.final), ['üe', 'i']);
  assert.equal(toNumbered('nǚ ér'), 'nü3 er2');
  assert.equal(toMarked('lv4 se4'), 'lǜ sè');
});

test('syllable alignment scores initial, final and tone separately', () => {
  const ops = (a, b) => align(toSyllables(a), toSyllables(b)).ops;
  assert.deepEqual(ops('nǐ hǎo', 'nǐ hǎo').map((o) => o.type), ['match', 'match']);
  const tone = ops('mā', 'mà')[0];
  assert.deepEqual([tone.type, tone.ini, tone.fin, tone.tone], ['sub', true, true, false]);
  const ini = ops('zhī dào', 'zī dào')[0];
  assert.deepEqual([ini.type, ini.ini, ini.fin, ini.tone], ['sub', false, true, true]);
  const fin = ops('shān', 'shāng')[0];
  assert.deepEqual([fin.ini, fin.fin], [true, false]);
  assert.deepEqual(ops('wǒ hěn hǎo', 'wǒ hǎo').map((o) => o.type).sort(), ['del', 'match', 'match']);
  assert.deepEqual(ops('hǎo', 'hěn hǎo').map((o) => o.type).sort(), ['ins', 'match']);
});

test('scores and tips', () => {
  assert.equal(compare('nǐ hǎo', 'ni3 hao3').score, 100);
  assert.equal(compare('mā', 'mà').score, 70);                 // right sounds, wrong tone
  assert.ok(compare('zhī dào', 'zī dào').score < 100);
  assert.ok(compare('zhī dào', 'zī dào').tips.length > 0);
  assert.equal(compare('wǒ jiào [name]', 'wo3 jiao4 li3 ming2').score, 100, 'a [slot] matches any syllables');
  assert.equal(bestOf('nǐ hǎo', ['li3 hao3', 'ni3 hao3']).score, 100);
});

test("the recogniser's characters are read back to pinyin", () => {
  const dict = readingDict([{ zh: '你好', pinyin: 'nǐ hǎo' }, { zh: '银行', num: 'yin2 hang2' }], [{ char: '行', pinyin: ['xíng'] }, { char: '我', num: ['wo3'] }]);
  assert.equal(toPinyin('你好！', dict), 'ni3 hao3');
  assert.equal(toPinyin('银行', dict), 'yin2 hang2');          // word reading beats the single character
  assert.equal(toPinyin('我行', dict), 'wo3 xing2');
  assert.equal(toPinyin('我爱', dict), 'wo3 ?');               // unknown characters are flagged, not guessed
  assert.equal(numberToChars(21), '二十一');
  assert.equal(numberToChars(105), '一百零五');
});

/* The adapter the shared coach calls. */
const B = 180;
const T = { 1: { ms: 280, from: st(B, 4), to: st(B, 4) }, 2: { ms: 280, from: st(B, -1), to: st(B, 4) }, 3: { ms: 360, from: st(B, -3), via: st(B, -6), to: st(B, 1) }, 4: { ms: 240, from: st(B, 5), to: st(B, -5) } };
const gap = { ms: 100, silence: true };
const track = (pieces) => trackF0(synth([{ ms: 150, silence: true }, ...pieces, { ms: 150, silence: true }], 16000, { noise: 0.002 }), 16000);

test('adapter: 你好 said with the sandhi tones (2 3) is right; said 4 4 it names what was heard', () => {
  const target = pron.targetFor({ id: 'x', zh: '你好', pinyin: 'nǐ hǎo', en: 'Hello' });
  assert.deepEqual(target.tones.map((t) => t.say), [2, 3]);
  const good = pron.scoreProsody(target, track([T[2], gap, T[3]]));
  assert.deepEqual([good.kind, good.confident, good.score], ['tone', true, 100]);
  assert.deepEqual(good.sounds, [{ key: 'sandhi:third', ok: true }, { key: 'tone:3', ok: true }]);
  assert.equal(good.units[0].target.length, 5);
  const bad = pron.scoreProsody(target, track([T[4], gap, T[4]]));
  assert.equal(bad.score, 0);
  assert.match(bad.tips[0], /4th tone/);
  assert.deepEqual(bad.units.map((u) => u.state), ['bad', 'bad']);
  const dictTones = pron.scoreProsody(target, track([T[3], gap, T[3]]));
  assert.equal(dictTones.units[0].state, 'bad', 'two full third tones in a row is the classic mistake');
});

test('adapter: 不是 and 一个 use the changed tones as the target', () => {
  const bu = pron.targetFor({ id: 'b', zh: '不是', pinyin: 'bù shì' });
  assert.equal(pron.scoreProsody(bu, track([T[2], gap, T[4]])).score, 100);
  assert.equal(pron.scoreProsody(bu, track([T[4], gap, T[4]])).score, 50);
  const yi = pron.targetFor({ id: 'y', zh: '一天', pinyin: 'yī tiān' });
  assert.equal(pron.scoreProsody(yi, track([T[4], gap, T[1]])).score, 100);
});

test('adapter: a long phrase said in one breath is drawn but not scored as confident', () => {
  const target = pron.targetFor({ id: 'l', zh: '我今天想吃面', pinyin: 'wǒ jīn tiān xiǎng chī miàn' });
  const res = pron.scoreProsody(target, track([{ ms: 1400, from: st(B, 3), to: st(B, -3) }]));
  assert.equal(res.confident, false);
  assert.match(res.reason, /ran together/);
  assert.equal(res.units.length, 6);
});

test('adapter: sounds from the recogniser', () => {
  const dict = readingDict([{ zh: '你好', pinyin: 'nǐ hǎo' }], [{ char: '里', pinyin: ['lǐ'] }, { char: '好', pinyin: ['hǎo'] }]);
  const target = pron.targetFor({ id: 'x', zh: '你好', pinyin: 'nǐ hǎo' }, { dict });
  const right = pron.scoreTranscript(target, ['里好', '你好']);
  assert.equal(right.score, 100);
  assert.deepEqual(right.chips.map((c) => c.state), ['ok', 'ok']);
  const wrong = pron.scoreTranscript(target, ['里好']);
  assert.ok(wrong.score < 100);
  assert.deepEqual(wrong.sounds.find((s) => s.key === 'ini:n'), { key: 'ini:n', ok: false });
  assert.deepEqual(wrong.sounds.find((s) => s.key === 'fin:i'), { key: 'fin:i', ok: true });
  assert.equal(pron.soundLabel('tone:3'), '3rd tone (low dip)');
  assert.equal(pron.soundLabel('ini:zh'), 'Initial zh');
});
