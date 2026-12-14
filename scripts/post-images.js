"use strict";

const { readFileSync } = require("node:fs");

// Hexo has already protected fenced code. Skip inline code and ordinary links.
hexo.extend.filter.register("before_post_render", data => {
  if (!data.content?.includes("../picture/")) return data;
  data.content = data.content.replace(
    /(`+)[^\n]*?\1|(!\[(?:\\.|[^\]\\\n])*\]\(\s*<?)\.\.\/picture\//g,
    (match, code, prefix) => code ? match : prefix + "/picture/"
  );
  return data;
}, 20);

hexo.extend.generator.register("local-lazyload", () => ({
  path: "js/vendor/lazyload.iife.min.js",
  data: readFileSync(require.resolve("vanilla-lazyload/dist/lazyload.iife.min.js"))
}));
