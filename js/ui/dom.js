/* DOM helpers. The generic ones (h, append, icon, formatters, levelName) are
   shared and live in core/ui/dom.js; the Chinese-specific markup stays here. */
import { h } from '../../core/ui/dom.js';

export * from '../../core/ui/dom.js';

/** Chinese text span with lang="zh-Hans" so screen readers switch voices. */
export function zh(text, cls = '') {
  return h('span', { class: `zh ${cls}`.trim(), lang: 'zh-Hans' }, text);
}

/** Ruby text: base with pinyin above. */
export function ruby(base, reading) {
  const r = h('ruby', { lang: 'zh-Hans' }, base);
  r.append(h('rp', null, '('), h('rt', { class: 'py' }, reading), h('rp', null, ')'));
  return r;
}
