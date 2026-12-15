export default {
  name: 'VPNcnGo 节点指南',
  shortName: 'VPNcnGo',
  domain: 'vpncngo.top',
  url: 'https://vpncngo.top',
  lang: 'zh-CN',
  locale: 'zh_CN',
  email: 'xintangtang888@gmail.com',
  telegram: '@xintangtang',
  telegramUrl: 'https://t.me/xintangtang',
  author: 'VPNcnGo 编辑团队',
  copyrightYear: '2026',
  defaultOgImage: 'images/og-default.svg',
  title: '机场VPN推荐与节点测评指南 — VPNcnGo',
  description:
    '专注于机场节点与机场VPN推荐的独立信息站，提供客观的套餐对比、节点测评、协议知识库、客户端使用教程与常见问题解答。',
  sections: {
    recommendations: { label: '机场推荐', path: 'recommendations/index.html', urlPath: '/recommendations/' },
    rankings: { label: '机场排行', path: 'rankings/index.html', urlPath: '/rankings/' },
    reviews: { label: '机场测评', path: 'reviews/index.html', urlPath: '/reviews/' },
    knowledge: { label: '知识库', path: 'knowledge/index.html', urlPath: '/knowledge/' },
    tutorials: { label: '使用教程', path: 'tutorials/index.html', urlPath: '/tutorials/' },
    blog: { label: '博客文章', path: 'blog/index.html', urlPath: '/blog/' },
  },
  navGroups: [
    {
      title: '核心选型',
      items: [
        { label: '首页概览', path: 'index.html', match: '/' },
        { label: '机场推荐', path: 'recommendations/index.html', match: '/recommendations/' },
        { label: '机场排行', path: 'rankings/index.html', match: '/rankings/' },
        { label: '机场测评', path: 'reviews/index.html', match: '/reviews/' },
      ],
    },
    {
      title: '学习与实战',
      items: [
        { label: '知识库', path: 'knowledge/index.html', match: '/knowledge/' },
        { label: '使用教程', path: 'tutorials/index.html', match: '/tutorials/' },
        { label: '博客文章', path: 'blog/index.html', match: '/blog/' },
      ],
    },
    {
      title: '索引与说明',
      items: [
        { label: '标签索引', path: 'tags/index.html', match: '/tags/' },
        { label: '关于我们', path: 'about/index.html', match: '/about/' },
        { label: '联系与反馈', path: 'contact/index.html', match: '/contact/' },
        { label: '隐私说明', path: 'privacy/index.html', match: '/privacy/' },
      ],
    },
  ],
};
