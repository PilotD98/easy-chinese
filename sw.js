/* Easy Chinese service worker: this app's configuration. The logic is shared with
   the sibling app and lives in core/sw-core.js (see the strategy notes there).

   Bump VERSION whenever shell files change so installed apps pick up the new
   build: the worker installs in the background, the app shows "A new version
   is ready", and the old shell cache is deleted when the new worker takes over.
   Pinyin and HSK 1 data are stored at install; the other levels (about 8 MB
   with stroke data) are stored when first opened or all at once from Settings.
   `node scripts/check-core.mjs` fails if a file under js/ or css/ is missing
   from `shell` below. Core's own files are listed in core/sw-files.js. */

const VERSION = '1.2.2';

self.SW_CONFIG = {
  version: VERSION,
  prefix: 'ec',   // cache names: ec-shell-<version>, ec-data, ec-fonts. Never change.

  // Content stored at install so the beginner path works offline straight away.
  // Higher levels are cached when first opened or via Settings → Offline content.
  coreData: [
    './data/index.json',
    './data/orientation.json',
    './data/pinyin.json',
    './data/speaking.json',
    './data/situations.json',
    './data/guides.json',
    './data/strokes/hsk1.json',
    './data/hsk1/chars.json',
    './data/hsk1/vocab.json',
    './data/hsk1/grammar.json',
    './data/hsk1/readings.json',
    './data/hsk1/listening.json',
    './data/hsk1/units.json'
  ],

  shell: [
    './',
    './index.html',
    './manifest.webmanifest',
    './css/hsk.css',
    './css/lesson.css',
    './css/theme.css',
    './js/app.js',
    './js/content/hsk.js',
    './js/content/ids.js',
    './js/content/loader.js',
    './js/content/pinyin-stage.js',
    './js/content/speaking.js',
    './js/engine/known.js',
    './js/engine/pinyin.js',
    './js/engine/placement.js',
    './js/engine/reading.js',
    './js/engine/scaffold.js',
    './js/engine/syllables.js',
    './js/engine/tones.js',
    './js/lang/en.js',
    './js/lang/ja.js',
    './js/lang/pack.js',
    './js/lang/pron.js',
    './js/ui/dom.js',
    './js/ui/exam-hsk.js',
    './js/ui/quiz-hsk.js',
    './js/ui/quiz.js',
    './js/ui/stroke.js',
    './js/ui/tone.js',
    './js/ui/tracepad.js',
    './js/ui/zhtext.js',
    './js/views/about.js',
    './js/views/exam.js',
    './js/views/guides.js',
    './js/views/home.js',
    './js/views/hsk-stage.js',
    './js/views/item.js',
    './js/views/learn.js',
    './js/views/lesson.js',
    './js/views/mock.js',
    './js/views/orientation.js',
    './js/views/pinyin-stage.js',
    './js/views/placement.js',
    './js/views/progress.js',
    './js/views/read.js',
    './js/views/reading.js',
    './js/views/review.js',
    './js/views/settings.js',
    './js/views/speak-session.js',
    './js/views/speak.js',
    './js/views/unit.js',
    './assets/icons/icon.svg',
    './assets/icons/icon-192.png',
    './assets/icons/icon-512.png',
    './assets/icons/icon-maskable-512.png',
    './assets/icons/apple-touch-icon.png'
  ]
};

importScripts('./core/sw-files.js', './core/sw-core.js');
