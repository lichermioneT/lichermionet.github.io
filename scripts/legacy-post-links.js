'use strict';

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
hexo.extend.generator.register('legacy-post-links', function (locals) {
  const posts = locals.posts.toArray();
  const routes = new Set(posts.map(post => post.path.replace(/^\/+/, '')));
  const prefix = (hexo.config.root || '/').replace(/\/$/, '');

  return posts.flatMap(post => {
    const postPath = post.path.replace(/^\/+/, '');
    const target = escapeHtml(encodeURI(prefix + '/' + postPath));
    const canonical = escapeHtml(post.permalink);
    return (post.legacy_paths || []).flatMap(alias => {
      if (alias === postPath) return [];
      if (routes.has(alias)) throw new Error(`文章旧网址重复：${alias}（${post.source}）`);
      routes.add(alias);
      return [{
        path: alias + 'index.html',
        data: `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=${target}"><link rel="canonical" href="${canonical}"><title>文章已更新</title></head><body><p>文章地址已更新，<a href="${target}">点击继续阅读</a>。</p></body></html>`
      }];
    });
  });
});
