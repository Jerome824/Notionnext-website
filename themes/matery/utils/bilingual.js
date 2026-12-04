const EN_MAP = {
  // Menu items
  HOME: 'Home',
  首页: 'Home',
  搜索: 'Search',
  往期整理: 'Archive',
  历史归档: 'Timeline',
  文章分类: 'Categories',
  文章标签: 'Tags',
  关于我: 'About',
  友情链接: 'Links',
  'Portfolio ↗': 'Portfolio ↗',
  // Categories
  工作: 'Work',
  生活: 'Life',
  心情随笔: 'Essays',
  // Tags
  科研: 'Research',
  推荐: 'Featured',
  旅行: 'Travel',
  思考: 'Reflections',
  新闻: 'News',
  看书: 'Reading',
  开发: 'Dev',
  运动: 'Sports',
  金钱: 'Finance',
  健康: 'Health'
}

const ZH_MAP = {
  HOME: '首页',
  Home: '首页',
  'Portfolio ↗': '个人主页 ↗'
}

/**
 * Strip accidental inline code backticks from Notion titles and map common labels
 * between English and Chinese according to the active UI locale.
 */
export function translateLabel(rawText, lang) {
  if (!rawText || typeof rawText !== 'string') return rawText
  const clean = rawText.replace(/^`+|`+$/g, '').trim()
  const isZh = String(lang || '').toLowerCase().startsWith('zh')
  if (isZh) {
    return ZH_MAP[clean] || clean
  }
  return EN_MAP[clean] || clean
}
