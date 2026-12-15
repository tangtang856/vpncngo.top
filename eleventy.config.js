import path from 'node:path';

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy('src/css');
  eleventyConfig.addPassthroughCopy('src/js');
  eleventyConfig.addPassthroughCopy('src/images');
  eleventyConfig.addPassthroughCopy('src/favicon.svg');
  eleventyConfig.addPassthroughCopy('src/robots.txt');
  eleventyConfig.addPassthroughCopy('src/CNAME');

  eleventyConfig.addFilter('rel', function (targetPath, pageUrl) {
    const current = pageUrl || this.page?.url || '/';
    const fromDir = current.endsWith('/') ? current : path.posix.dirname(current);
    const cleanTarget = '/' + String(targetPath || '').replace(/^\/+/, '');
    const relative = path.posix.relative(fromDir, cleanTarget);
    return relative || 'index.html';
  });

  eleventyConfig.addFilter('formatDate', (dateInput) => {
    const d = new Date(dateInput);
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, '0');
    const day = String(d.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  });

  eleventyConfig.addFilter('isoDate', (dateInput) => {
    return new Date(dateInput).toISOString();
  });

  eleventyConfig.addFilter('absUrl', (pageUrl) => {
    const clean = String(pageUrl || '/').replace(/^\/+/, '');
    return `https://vpncngo.top/${clean}`;
  });

  eleventyConfig.addFilter('json', (obj) => JSON.stringify(obj));

  eleventyConfig.addFilter('slugifyHeading', (text) => {
    return String(text || '')
      .toLowerCase()
      .trim()
      .replace(/[^\w\u4e00-\u9fa5\s-]/g, '')
      .replace(/\s+/g, '-');
  });

  eleventyConfig.addFilter('extractToc', (htmlContent) => {
    const regex = /<h2(?:\s+id="([^"]*)")?[^>]*>(.*?)<\/h2>/gi;
    const headings = [];
    let match;
    while ((match = regex.exec(String(htmlContent || ''))) !== null) {
      const rawText = match[2].replace(/<[^>]+>/g, '').trim();
      const id =
        match[1] ||
        rawText
          .toLowerCase()
          .replace(/[^\w\u4e00-\u9fa5\s-]/g, '')
          .replace(/\s+/g, '-');
      headings.push({ id, text: rawText });
    }
    return headings;
  });

  eleventyConfig.addTransform('addHeadingIds', function (content) {
    if (!this.page.outputPath || !this.page.outputPath.endsWith('.html')) {
      return content;
    }
    return content.replace(/<h2>(.*?)<\/h2>/gi, (_, inner) => {
      const text = inner.replace(/<[^>]+>/g, '').trim();
      const id = text
        .toLowerCase()
        .replace(/[^\w\u4e00-\u9fa5\s-]/g, '')
        .replace(/\s+/g, '-');
      return `<h2 id="${id}">${inner}</h2>`;
    });
  });

  eleventyConfig.addFilter('relatedArticles', (allArticles, currentUrl, currentTags = [], currentSection = '') => {
    const tagSet = new Set(currentTags || []);
    return (allArticles || [])
      .filter((item) => item.url !== currentUrl)
      .map((item) => {
        let score = 0;
        if (item.data.section === currentSection) score += 2;
        for (const t of item.data.tags || []) {
          if (tagSet.has(t)) score += 3;
        }
        return { item, score };
      })
      .sort((a, b) => b.score - a.score || new Date(b.item.data.updatedDate) - new Date(a.item.data.updatedDate))
      .slice(0, 3)
      .map((entry) => entry.item);
  });

  eleventyConfig.addFilter('prevNextArticle', (allArticles, currentUrl) => {
    const list = allArticles || [];
    const idx = list.findIndex((item) => item.url === currentUrl);
    if (idx === -1 || list.length < 2) return { prev: null, next: null };
    const prev = list[(idx - 1 + list.length) % list.length];
    const next = list[(idx + 1) % list.length];
    return { prev, next };
  });

  eleventyConfig.addCollection('articles', (api) => {
    return api
      .getFilteredByGlob('src/articles/**/*.md')
      .filter((item) => !item.data.draft)
      .sort((a, b) => new Date(b.data.updatedDate) - new Date(a.data.updatedDate));
  });

  for (const sec of ['recommendations', 'reviews', 'knowledge', 'tutorials', 'blog']) {
    eleventyConfig.addCollection(sec, (api) => {
      return api
        .getFilteredByGlob(`src/articles/${sec}/*.md`)
        .filter((item) => !item.data.draft)
        .sort((a, b) => new Date(b.data.updatedDate) - new Date(a.data.updatedDate));
    });
  }

  eleventyConfig.addCollection('tagList', (api) => {
    const map = new Map();
    for (const item of api.getFilteredByGlob('src/articles/**/*.md')) {
      if (item.data.draft) continue;
      for (const tag of item.data.tags || []) {
        map.set(tag, (map.get(tag) || 0) + 1);
      }
    }
    return Array.from(map.entries())
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, 'zh-CN'));
  });

  return {
    dir: {
      input: 'src',
      output: '_site',
      includes: '_includes',
      data: '_data',
    },
    templateFormats: ['njk', 'md', 'html'],
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk',
  };
}
