import {MINI_KINDS} from '../public/js/mini-core.js';
import {TOOL_CATALOG,SUITE_KINDS} from '../public/js/tool-catalog.js';
import { toolText } from '../public/js/tools-text.js';
import { t, LOCALES, localeBase } from '../public/js/i18n.js';
export const escapeHTML = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
// A visible, text-free game illustration for search; social cards retain their page titles.
export const SEARCH_PREVIEW = { path: 'assets/previews/memory-card-game.png', width: 1200, height: 900, caption: '六張翻牌卡牌，隨行杯、相機與運動鞋各成一對' };
export function previewFor(page, config = {}) {
  const kind = page==='sixTeam' ? 'tournament' : (page === 'home' || page === 'guide') && config.toolsPortal ? 'portal' : ['picker','groups','scoreboard','timer','workspace','bingo','tournament','quiz',...SUITE_KINDS,...MINI_KINDS,'materials'].includes(page) ? page : null;
  return kind ? { path: `assets/previews/tools-${kind}.png`, width: 1200, height: 900, caption: toolText(kind === 'portal' ? 'homeMetaTitle' : kind, 'zh-Hant') } : SEARCH_PREVIEW;
}
export function siteAddress(config) {
  const parts = config.basePath.split('/').filter(Boolean);
  if (parts.some(p => p === '.' || p === '..') || !parts.every(p => /^[a-zA-Z0-9\u3400-\u9fff_.-]+$/.test(p))) throw Error('basePath 格式不正確');
  const base = parts.length ? `/${parts.join('/')}/` : '/';
  let domain = '';
  if (config.domain) {
    const url = new URL(config.domain);
    if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) throw Error('正式網域請使用 https://你的網域（不含子路徑）');
    domain = url.origin;
  }
  return { base, domain };
}
export function pageMetadata({ page, route, title, description }, config, { base, domain }, language = 'zh-Hant') {
  const tr = source => t(source, language);
  const name = tr(config.name);
  const localizedBase = localeBase(base, language);
  const documentTitle = page === 'home' ? `${name}｜${config.toolsPortal ? toolText('homeMetaTitle',language) : tr('上傳圖片、線上配對與好友對戰')}` : `${title}｜${name}`;
  const preview = previewFor(page, config);
  const canonical = domain && route !== null && !['display','join'].includes(page) ? `${domain}${localizedBase}${route ? route + '/' : ''}` : '';
  const tags = [
    `<meta name="robots" content="${page === '404' || ['display','join'].includes(page) || !domain ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">`,
    `<meta property="og:type" content="website">`, `<meta property="og:locale" content="${LOCALES[language].og}">`,
    `<meta property="og:site_name" content="${escapeHTML(name)}">`,
    `<meta property="og:title" content="${escapeHTML(documentTitle)}">`,
    `<meta property="og:description" content="${escapeHTML(description)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHTML(documentTitle)}">`,
    `<meta name="twitter:description" content="${escapeHTML(description)}">`,
  ];
  if (canonical) {
    const home = domain + localizedBase;
    const assetBase = domain + base;
    const image = `${assetBase}assets/social/${language === 'zh-Hant' ? '' : language + '/'}${page==='sixTeam'?'tournament':['privacy','guide'].includes(page) ? 'home' : page}.png`;
    const searchImage = assetBase + preview.path;
    const imageAlt = page==='sixTeam'?toolText('tournament',language):['privacy','guide'].includes(page) && config.toolsPortal ? `${name}: ${toolText('homeMetaTitle',language)}` : ['picker','groups','scoreboard','timer','workspace','bingo','tournament','quiz',...SUITE_KINDS,...MINI_KINDS,'materials'].includes(page) || page === 'home' && config.toolsPortal ? `${name}: ${page === 'home' ? toolText('homeMetaTitle',language) : title}` : `${name}: ${tr(page === 'help' ? '圖片上傳與構圖設定教學' : '上傳照片，自訂記憶配對卡牌')} · ${tr('可替換圖案、卡背、背景與 LOGO')}`;
    tags.push(`<link rel="canonical" href="${escapeHTML(canonical)}">`, `<meta property="og:url" content="${escapeHTML(canonical)}">`);
    for (const [id, info] of Object.entries(LOCALES)) {
      tags.push(`<link rel="alternate" hreflang="${id}" href="${escapeHTML(domain + localeBase(base, id) + (route ? route + '/' : ''))}">`);
      if (id !== language) tags.push(`<meta property="og:locale:alternate" content="${info.og}">`);
    }
    tags.push(`<link rel="alternate" hreflang="x-default" href="${escapeHTML(domain + base + (route ? route + '/' : ''))}">`);
    for (const [property, value] of Object.entries({ 'og:image': image, 'og:image:secure_url': image, 'og:image:type': 'image/png', 'og:image:width': '1200', 'og:image:height': '630', 'og:image:alt': imageAlt })) tags.push(`<meta property="${property}" content="${escapeHTML(value)}">`);
    tags.push(`<meta name="twitter:image" content="${escapeHTML(image)}">`, `<meta name="twitter:image:alt" content="${escapeHTML(imageAlt)}">`);
    if (page === 'home' && config.googleSiteVerification) tags.push(`<meta name="google-site-verification" content="${escapeHTML(config.googleSiteVerification)}">`);
    const graph = [
      { '@type': 'WebSite', '@id': home + '#website', url: home, name, alternateName: new URL(domain).hostname, description: tr(config.description || description), inLanguage: language },
      { '@type': 'WebPage', '@id': canonical + '#webpage', url: canonical, name: documentTitle, description, inLanguage: language, isPartOf: { '@id': home + '#website' }, primaryImageOfPage: { '@id': canonical + '#image' } },
      { '@type': 'ImageObject', '@id': canonical + '#image', url: searchImage, contentUrl: searchImage, width: preview.width, height: preview.height, caption: tr(preview.caption) },
    ];
    if (page === 'privacy') { delete graph[1].primaryImageOfPage; graph.pop(); }
    if (page === 'game') graph[1].mainEntity = { '@type': 'WebApplication', name: tr('翻牌遊戲'), url: canonical, image: searchImage, applicationCategory: 'GameApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', inLanguage: language, isAccessibleForFree: true, description, featureList: ['上傳照片或圖片，自訂 12 種配對圖案', '自訂卡背、背景與 LOGO', '圖片縮放、位置、旋轉、透明度與裁切調整', '2 至 12 對卡牌、限時或不限時挑戰', '本機成績紀錄與 CSV 匯出', '自訂圖片，邀請朋友線上 PK', '線上配對對戰，雙方同意即可再來一場'].map(tr) };
    if (['picker','groups','scoreboard','timer','workspace','bingo','tournament','quiz',...SUITE_KINDS,...MINI_KINDS,'materials'].includes(page)) graph[1].mainEntity = { '@type': 'WebApplication', name: title, url: canonical, image: searchImage, applicationCategory: MINI_KINDS.includes(page)?'GameApplication':'UtilitiesApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript', inLanguage: language, isAccessibleForFree: true, description };
    if (page === 'home' && config.toolsPortal) { graph[1]['@type'] = 'CollectionPage'; graph[1].mainEntity = { '@type': 'ItemList', itemListElement: TOOL_CATALOG.map(({id:key,path},i) => ({ '@type': 'ListItem', position:i+1, name:toolText(key,language), url:home+path })) }; }
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return { documentTitle, canonical, meta: tags.join('\n  ') };
}
