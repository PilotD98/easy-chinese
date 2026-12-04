import { test } from 'node:test';
import assert from 'node:assert/strict';
import { installDom } from '../core/test/helpers.mjs';

installDom();
const { pack } = await import('../js/lang/pack.js');
const { validatePack } = await import('../core/pack.js');

test('the Easy Chinese pack is valid', () => { assert.deepEqual(validatePack(pack), []); });

/* These names are where existing learners' data lives. A change here orphans
   progress, settings, profiles, backups or friend links. */
test('storage names are exactly what installed apps already use', async () => {
  assert.equal(pack.id, 'zh');
  assert.deepEqual({ ...pack.storage, lsPrefix: undefined }, { ns: 'ec', baseDb: 'easy-chinese', lsPrefix: undefined, backupMarker: 'easy-chinese', backupFilePrefix: 'easy-chinese-backup' });
  assert.equal(pack.storage.lsPrefix('easy-chinese'), 'ec:db:easy-chinese:');
  assert.equal(pack.storage.lsPrefix('easy-chinese--p-abc'), 'ec:db:easy-chinese--p-abc:');
  const p = await import('../core/store/profiles.js');
  assert.equal(p.dbNameFor('default'), 'easy-chinese');
  assert.equal(p.dbNameFor('p-abc'), 'easy-chinese--p-abc');
  assert.equal(p.appearanceKeyFor('default'), 'ec:appearance');
  assert.equal(p.appearanceKeyFor('p-abc'), 'ec:appearance:p-abc');
  const sw = (await import('node:fs')).readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  assert.match(sw, /prefix: 'ec'/);
});

test('settings keys and defaults are unchanged from 1.1.0', () => {
  assert.deepEqual(pack.settings.defaults, { language: 'en', theme: 'system', fontSize: 'medium', zhFont: 'sans', motion: 'system', pinyin: 'auto', traditional: false, dailyNew: 10, dailyReviewCap: 100, audioRate: 1.0, voice: '', autoplayAudio: true, onboarded: false });
  assert.deepEqual(pack.settings.mirrorKeys, ['theme', 'fontSize', 'zhFont', 'motion', 'language']);
  assert.deepEqual(pack.progress.itemTypes, ['sound', 'hanzi', 'vocab', 'grammar', 'reading']);
  assert.deepEqual(pack.progress.recordDefaults, { display: 3, known: false });
});

test('a backup written by 1.1.0 still validates and imports', async () => {
  const backup = await import('../core/store/backup.js');
  const { progress } = await import('../core/store/progress.js');
  const { settings } = await import('../core/store/settings.js');
  const old = { app: 'easy-chinese', schema: 1, appVersion: '1.1.0', exportedAt: '2026-12-01T10:00:00.000Z',
    settings: { language: 'ja', pinyin: 'never', dailyNew: 15, voice: 'com.apple.voice.compact.zh-CN.Tingting' },
    progress: [{ id: 'hanzi:爱', type: 'hanzi', state: 2, due: '2026-12-05T00:00:00.000Z', stability: 12, difficulty: 5, reps: 4, lapses: 0, lastReview: '2026-12-01T00:00:00.000Z', stage: 'familiar', display: 4, streak: 4, known: false, createdAt: '2026-11-01T00:00:00.000Z', updatedAt: '2026-12-01T00:00:00.000Z' }],
    days: [{ id: '2026-12-01', seconds: 300, reviews: 12, newItems: 5, answered: 12, correct: 10 }],
    meta: [{ id: 'pinyin:passed', value: ['py-tones'] }, { id: 'unlocked', value: ['hsk1'] }] };
  assert.equal(backup.validateImport(old).ok, true);
  await settings.load();
  await backup.applyImport(old, { mode: 'replace' });
  assert.equal((await progress.get('hanzi:爱')).display, 4);
  assert.equal(settings.get('language'), 'ja');
  assert.equal(settings.get('pinyin'), 'never');
  const again = await backup.buildExport();
  assert.equal(again.app, 'easy-chinese');
  assert.deepEqual(again.meta.map((m) => m.id).sort(), ['pinyin:passed', 'unlocked']);
  assert.equal(backup.validateImport({ ...old, app: 'kotoba-path' }).ok, false, 'an Easy Nihongo backup is refused');
});

test('levels, speech and scaffolding hooks', () => {
  assert.equal(pack.levels.name('hsk3'), 'HSK 3');
  assert.equal(pack.speech.isVoice({ lang: 'zh-CN' }), true);
  assert.equal(pack.speech.isVoice({ lang: 'ja-JP' }), false);
  assert.deepEqual([{ lang: 'zh-HK' }, { lang: 'zh-TW' }, { lang: 'zh-CN' }].map(pack.speech.region), [3, 1, 0]);
  assert.equal(pack.speech.prepareText('我叫[name]。'), '我叫。');
  assert.equal(pack.progress.defaultDisplay('vocab'), 3);
});
