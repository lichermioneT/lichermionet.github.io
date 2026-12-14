import { readFile, readdir, stat } from "node:fs/promises";
import { Parser } from "htmlparser2";
import { marked } from "marked";
import path from "node:path";
import process from "node:process";

const projectRoot = process.cwd();
const publicDir = path.join(projectRoot, "public");
const htmlFiles = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await walk(fullPath);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      htmlFiles.push(fullPath);
    }
  }
}

const checked = new Map();
function isFile(filePath) {
  if (!checked.has(filePath)) {
    checked.set(filePath, stat(filePath).then(info => info.isFile() && info.size > 0, () => false));
  }
  return checked.get(filePath);
}

function decodeUrlPath(value) {
  const cleanValue = value.split("#", 1)[0].split("?", 1)[0];
  try {
    return decodeURIComponent(cleanValue);
  } catch {
    return "";
  }
}

function isIgnoredUrl(value) {
  return (
    !value ||
    value.startsWith("#") ||
    value.startsWith("//") ||
    /^(?:https?:|mailto:|tel:|javascript:|data:)/i.test(value)
  );
}

function isExternalImage(value) {
  if (/^data:image\/[\w.+-]+(?:;[^,]*)?,.+/i.test(value)) return true;
  if (!/^(?:https?:)?\/\/[^/]/i.test(value)) return false;
  try {
    return Boolean(new URL(value, "https://localhost").hostname);
  } catch {
    return false;
  }
}

function candidatePaths(urlValue, htmlFile, image) {
  const decoded = decodeUrlPath(urlValue);
  if (!decoded || /[\\\0]/.test(decoded)) return [];
  if (image && (decoded.split("/").includes("..") || /^(?:[a-z][\w+.-]*:|\/\/)/i.test(decoded))) return [];
  const urlPath = decoded.replaceAll("/", path.sep);
  const target = urlValue.startsWith("/")
    ? path.join(publicDir, urlPath.replace(/^[/\\]+/, ""))
    : path.resolve(path.dirname(htmlFile), urlPath);

  const relative = path.relative(publicDir, target);
  if (relative === ".." || relative.startsWith(".." + path.sep) || path.isAbsolute(relative)) {
    return [];
  }

  if (image) return [target];
  if (decoded.endsWith("/")) {
    return [path.join(target, "index.html")];
  }

  if (path.extname(target)) {
    return [target];
  }

  return [target, `${target}.html`, path.join(target, "index.html")];
}

await walk(publicDir);

const broken = new Set();
const manifest = JSON.parse(await readFile(path.join(publicDir, "post-order-manifest.json"), "utf8"));
const posts = new Map(manifest.posts.map(post => [path.join(publicDir, post.path, "index.html"), post]));
let imageCount = 0;

function collectResources(html) {
  const resources = [];
  const articleImages = [];
  let inArticle = false;
  const parser = new Parser({
    onopentag(name, attrs) {
      if (name === "article" && attrs.id === "article-container") inArticle = true;
      const image = name === "img";
      for (const attr of ["href", "src", "data-lazy-src"]) {
        if (attr in attrs) resources.push({ value: attrs[attr].trim(), image: image && attr !== "href" });
      }
      if (!image) return;
      const src = (attrs["data-lazy-src"] ?? attrs.src ?? "").trim();
      if (!("src" in attrs) && !("data-lazy-src" in attrs)) resources.push({ value: "", image: true });
      if (inArticle) articleImages.push(src);
    },
    onclosetag(name) {
      if (name === "article") inArticle = false;
    }
  });
  parser.end(html);
  return { resources, articleImages };
}

async function checkPost(post, images) {
  const source = await readFile(path.join(projectRoot, "source", post.source), "utf8");
  const body = source.replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---[ \t]*\r?\n/, "");
  const remaining = new Map();
  for (const src of images) {
    const key = decodeUrlPath(src);
    remaining.set(key, (remaining.get(key) || 0) + 1);
  }
  marked.walkTokens(marked.lexer(body), token => {
    if (token.type !== "image") return;
    const expected = decodeUrlPath(token.href.replace(/^\.\.\/picture\//, "/picture/"));
    const count = remaining.get(expected) || 0;
    imageCount++;
    if (!expected || count === 0) broken.add(post.source + " -> 正文未渲染图片 " + token.href);
    else remaining.set(expected, count - 1);
  });
}

for (const htmlFile of htmlFiles) {
  const html = await readFile(htmlFile, "utf8");
  const { resources, articleImages } = collectResources(html);
  if (posts.has(htmlFile)) {
    await checkPost(posts.get(htmlFile), articleImages);
    posts.delete(htmlFile);
  }
  for (const { value, image } of resources) {
    if (image ? isExternalImage(value) : isIgnoredUrl(value)) continue;
    const candidates = candidatePaths(value, htmlFile, image);
    const found = (await Promise.all(candidates.map(isFile))).some(Boolean);
    if (!found) broken.add(path.relative(publicDir, htmlFile) + " -> " + (value || "空图片地址"));
  }
}
for (const post of posts.values()) broken.add(post.source + " -> 缺少生成页面");

const homeHtml = await readFile(path.join(publicDir, "index.html"), "utf8");
const seoProblems = [];

if (!/<meta name="description" content="[^"]+"/i.test(homeHtml)) {
  seoProblems.push("首页缺少非空 meta description");
}

for (const placeholder of ["code-xxx", 'content="xxx"', "qrcode-weichat", "qrcode-alipay"]) {
  if (homeHtml.includes(placeholder)) {
    seoProblems.push(`首页仍包含主题示例内容：${placeholder}`);
  }
}

if (broken.size > 0 || seoProblems.length > 0) {
  console.error("站点检查失败：");
  for (const problem of seoProblems) console.error(`- ${problem}`);
  for (const item of broken) console.error(`- 无效资源或渲染错误：${item}`);
  process.exitCode = 1;
} else {
  console.log(`正文图片检查通过：${manifest.posts.length} 篇文章，${imageCount} 处 Markdown 图片引用。`);
  console.log(`站点检查通过：${htmlFiles.length} 个 HTML 页面，未发现坏内部链接或示例 SEO 内容。`);
}
