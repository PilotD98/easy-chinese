/* Easy Chinese language pack: everything the shared engine (core/) needs to
   know about this app. See core/pack.js for the interface. Registering the
   pack is this module's side effect, so js/app.js imports it first.

   Storage names here are what existing installs already use. Never change
   them: progress, settings, profiles, backups and friend links hang off them. */
import { definePack } from '../../core/pack.js';
import { t } from '../../core/i18n.js';
import { afterAnswer } from '../engine/scaffold.js';
import * as pron from './pron.js';
import en from './en.js';

const SLOT = /\[[^\]]+\]/g;

/** 0 = Mandarin (mainland), 1 = Mandarin (Taiwan), 2 = other Chinese, 3 = Cantonese. */
function region(v) {
  const l = v?.lang || '';
  return /zh[-_]CN|cmn[-_]Hans|zh[-_]Hans|^cmn$|^zh$/i.test(l) ? 0 : /zh[-_]TW|zh[-_]Hant|cmn[-_]Hant/i.test(l) ? 1 : /zh[-_]HK|zh[-_]MO|yue/i.test(l) ? 3 : 2;
}

export const pack = definePack({
  id: 'zh',
  appName: 'Easy Chinese',
  appVersion: '1.2.2',

  storage: {
    ns: 'ec',
    baseDb: 'easy-chinese',
    lsPrefix: (dbName) => `ec:db:${dbName}:`,
    backupMarker: 'easy-chinese',
    backupFilePrefix: 'easy-chinese-backup'
  },

  settings: {
    defaults: Object.freeze({
      // Interface
      language: 'en',         // en | ja
      // Appearance
      theme: 'system',        // system | light | dark
      fontSize: 'medium',     // small | medium | large | xlarge
      zhFont: 'sans',         // sans | serif
      motion: 'system',       // system | reduce | full
      // Script support
      pinyin: 'auto',         // auto | always | never  (pinyin above characters)
      traditional: false,     // show traditional forms next to simplified
      // Study plan
      dailyNew: 10,           // new items per day
      dailyReviewCap: 100,    // max reviews scheduled per day; the rest spill to later days
      audioRate: 1.0,         // 0.7 | 1.0
      voice: '',              // voiceURI (or name) of a speechSynthesis voice; '' = best available
      autoplayAudio: true,
      // Flags
      onboarded: false
    }),
    /* Option lists: [value, i18n key]. Labels are translated by the Settings view. */
    options: Object.freeze({
      language: [['en', 'English'], ['ja', '日本語']],
      theme: [['system', 'opt_system'], ['light', 'opt_light'], ['dark', 'opt_dark']],
      fontSize: [['small', 'opt_small'], ['medium', 'opt_medium'], ['large', 'opt_large'], ['xlarge', 'opt_xlarge']],
      zhFont: [['sans', 'opt_font_sans'], ['serif', 'opt_font_serif']],
      motion: [['system', 'opt_system'], ['reduce', 'opt_reduced'], ['full', 'opt_full']],
      pinyin: [['auto', 'opt_pinyin_auto'], ['always', 'opt_pinyin_always'], ['never', 'opt_pinyin_never']],
      audioRate: [['0.7', 'opt_rate_slow'], ['1', 'opt_rate_natural']]
    }),
    appearanceKeys: ['theme', 'fontSize', 'zhFont', 'motion'],
    mirrorKeys: ['theme', 'fontSize', 'zhFont', 'motion', 'language']
  },

  progress: {
    itemTypes: ['sound', 'hanzi', 'vocab', 'grammar', 'reading'],
    recordDefaults: { display: 3, known: false },   // 3 = pinyin shown, 4 = hidden
    defaultDisplay: () => 3,
    afterAnswer
  },

  i18n: {
    languages: [['en', 'English'], ['ja', '日本語']],
    tables: { en },
    loaders: { ja: () => import('./ja.js') },
    locale: (lang) => (lang === 'ja' ? 'ja-JP' : undefined)
  },

  script: { cls: 'zh', lang: 'zh-Hans' },

  levels: {
    /* "hsk1" -> "HSK 1", "pinyin" -> translated. */
    name(id) {
      if (id === 'pinyin') return t('stage_pinyin_short');
      const m = /^hsk([1-6])$/.exec(id);
      return m ? `HSK ${m[1]}` : String(id).toUpperCase();
    }
  },

  speech: {
    locale: 'zh-CN',
    /* Mandarin, Taiwanese Mandarin or Cantonese. */
    isVoice: (v) => /^(zh|cmn|yue)([-_]|$)/i.test(v?.lang || ''),
    region,
    /* Higher-quality voices first: premium/enhanced downloads, then the natural
       system voices, then whatever else is installed. */
    preferred: [/premium/i, /enhanced/i, /tingting|婷婷/i, /lili|莉莉/i, /google 普通话|google 中文|google.*zh-cn/i, /xiaoxiao/i, /yunxi/i, /xiaoyi/i, /yunyang/i, /huihui/i, /yaoyao/i, /kangkang/i, /microsoft .*chinese/i],
    prepareText: (text) => String(text || '').replace(SLOT, ''),
    sample: '你好'
  },

  routes: {
    home: () => import('../views/home.js'),
    learn: () => import('../views/learn.js'),
    review: () => import('../views/review.js'),
    speak: () => import('../views/speak.js'),
    read: () => import('../views/read.js'),
    progress: () => import('../views/progress.js'),
    settings: () => import('../views/settings.js'),
    about: () => import('../views/about.js'),
    lesson: () => import('../views/lesson.js'),
    unit: () => import('../views/unit.js'),
    placement: () => import('../views/placement.js'),
    mock: () => import('../views/mock.js'),
    exam: () => import('../views/exam.js'),
    guides: () => import('../views/guides.js')
  },

  search: {
    available: async () => (await (await import('../content/loader.js')).availableLevels()).length > 0,
    run: async (query) => (await (await import('../content/loader.js')).searchContent(query)).map((r) => ({ ...r, text: r.zh }))
  },

  /* Pronunciation feedback: syllables from the recogniser, tones from the recording. */
  pron
});
