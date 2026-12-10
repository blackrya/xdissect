#!/usr/bin/env node
/**
 * XDissect — Zero-dependency CLI to dissect X (Twitter) posts & full X Articles
 * into clean Markdown + Outlier / Bookmark Trap analytics.
 * No login, no cookies, no $200/mo X API key required.
 */
import fs from "node:fs";
import path from "node:path";

const PROMPT_PREFIX = {
  en: "Analyze this X post below. Break down its hook formula, why it earned this Outlier / Bookmark ratio, and draft 3 original takeaways I can apply to my own work:\n\n---\n\n",
  vi: "Phân tích bài X bên dưới. Bóc tách công thức hook, lý do đạt chỉ số Outlier / Bookmark này, và gợi ý 3 góc triển khai gốc để áp dụng ngay:\n\n---\n\n",
  ja: "以下のX投稿を分析してください。フックの構造、このOutlier/ブックマーク比率を達成した理由、そしてすぐ応用できる3つの切り口を提案してください：\n\n---\n\n",
  zh: "分析下方这条 X 帖子：拆解它的开头 Hook 结构、获得该 Outlier / 收藏点赞比的原因，并给出 3 个可直接复用的原创角度：\n\n---\n\n",
  es: "Analiza esta publicación de X. Desglosa su hook, por qué logró este ratio de Outlier / Bookmarks, y propón 3 ángulos originales aplicables:\n\n---\n\n",
  ko: "아래 X 게시물을 분석해 주세요. 훅 공식, 이 Outlier/북마크 비율을 달성한 이유, 그리고 바로 적용할 수 있는 3가지 아이디어를 정리해 주세요:\n\n---\n\n"
};

export function parseXUrl(raw) {
  const input = String(raw || "").trim();
  if (!input) return null;
  let u;
  try {
    u = new URL(input.startsWith("http") ? input : `https://${input}`);
  } catch {
    return null;
  }
  const host = u.hostname.toLowerCase().replace(/^www\./, "");
  if (!["x.com", "twitter.com", "mobile.twitter.com", "mobile.x.com", "fxtwitter.com", "vxtwitter.com"].includes(host)) {
    return null;
  }
  const parts = u.pathname.split("/").filter(Boolean);
  // Supports /<handle>/status/<id> and /i/status/<id> and /i/web/status/<id>
  const statusIdx = parts.findIndex((p) => p.toLowerCase() === "status" || p.toLowerCase() === "statuses");
  if (statusIdx < 1 || !parts[statusIdx + 1]) return null;
  const id = parts[statusIdx + 1].replace(/\D/g, "");
  let handle = parts[statusIdx - 1];
  if (handle.toLowerCase() === "web" && parts[statusIdx - 2]?.toLowerCase() === "i") handle = "i";
  if (!/^[A-Za-z0-9_]{1,20}$/.test(handle) || !/^\d{10,22}$/.test(id)) return null;
  return { handle, id, canonicalUrl: `https://x.com/${handle}/status/${id}` };
}

function renderArticleBlocks(article) {
  if (!article) return "";
  const lines = [];
  if (article.title) lines.push(`# ${article.title.trim()}`, "");
  const coverUrl = article.cover_media?.media_info?.original_img_url;
  if (coverUrl) lines.push(`![Cover](${coverUrl})`, "");

  const blocks = article.content?.blocks || [];
  let olCount = 0;
  for (const b of blocks) {
    const type = b.type || "unstyled";
    const text = String(b.text || "").trim();
    if (type !== "ordered-list-item") olCount = 0;
    if (!text) continue;
    if (type === "header-one") lines.push(`# ${text}`, "");
    else if (type === "header-two") lines.push(`## ${text}`, "");
    else if (type === "header-three") lines.push(`### ${text}`, "");
    else if (type === "unordered-list-item") lines.push(`- ${text}`);
    else if (type === "ordered-list-item") {
      olCount += 1;
      lines.push(`${olCount}. ${text}`);
    } else if (type === "blockquote") lines.push(`> ${text}`, "");
    else if (type === "code-block") lines.push("```", text, "```", "");
    else if (type !== "atomic") lines.push(text, "");
  }
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

function collectMedia(tweet) {
  const out = [];
  const seen = new Set();
  const pushItem = (type, url, thumb) => {
    if (!url || seen.has(url)) return;
    seen.add(url);
    out.push({ type, url, thumb: thumb || url });
  };

  // fxtwitter media.all
  const all = tweet.media?.all || [];
  for (const m of all) {
    if (m.type === "video" || m.type === "gif") {
      pushItem("video", m.url, m.thumbnail_url);
    } else {
      pushItem("photo", m.url, m.url);
    }
  }
  // X Article cover & inline media_entities
  const coverUrl = tweet.article?.cover_media?.media_info?.original_img_url;
  if (coverUrl) pushItem("photo", coverUrl, coverUrl);
  const entities = tweet.article?.media_entities || [];
  for (const ent of entities) {
    const u = ent?.media_info?.original_img_url;
    if (u) pushItem("photo", u, u);
  }
  // vxtwitter fallback media_extended
  const vxMedia = tweet.media_extended || [];
  for (const m of vxMedia) {
    pushItem(m.type === "video" || m.type === "gif" ? "video" : "photo", m.url, m.thumbnail_url || m.url);
  }
  return out;
}

export function computeAnalytics(tweet) {
  const views = Number(tweet.views || 0);
  const likes = Number(tweet.likes || 0);
  const bookmarks = Number(tweet.bookmarks || 0);
  const replies = Number(tweet.replies || 0);
  const retweets = Number(tweet.retweets || 0);
  const followers = Number(tweet.author?.followers || 0);

  const outlierRatio = followers > 0 && views > 0 ? Number((views / followers).toFixed(2)) : null;
  let outlierTier = "NORMAL";
  if (outlierRatio !== null) {
    if (outlierRatio >= 50) outlierTier = "MEGA_OUTLIER";
    else if (outlierRatio >= 10) outlierTier = "STRONG_OUTLIER";
    else if (outlierRatio >= 3) outlierTier = "ABOVE_AVG";
  }

  const bookmarkLikeRatio = likes > 0 && bookmarks > 0 ? Number((bookmarks / likes).toFixed(2)) : null;
  const isBookmarkTrap = bookmarkLikeRatio !== null && bookmarkLikeRatio >= 1.0;

  const totalEng = likes + bookmarks + replies + retweets;
  const engagementRate = views > 0 ? Number(((totalEng / views) * 100).toFixed(2)) : null;

  return {
    views,
    likes,
    bookmarks,
    replies,
    retweets,
    followers,
    outlierRatio,
    outlierTier,
    bookmarkLikeRatio,
    isBookmarkTrap,
    engagementRate
  };
}

function tierBadge(tier) {
  if (tier === "MEGA_OUTLIER") return "🔥 MEGA OUTLIER";
  if (tier === "STRONG_OUTLIER") return "⚡ STRONG OUTLIER";
  if (tier === "ABOVE_AVG") return "✨ ABOVE AVG";
  return "NORMAL";
}

export function normalizePayload(raw, parsed, provider) {
  // fxtwitter shape: { code: 200, tweet: {...} }; vxtwitter shape: top-level object
  const tw = raw?.tweet || raw;
  if (!tw || (!tw.text && !tw.article && !tw.tweetID)) {
    throw new Error("Post not found or unavailable (may be private/deleted).");
  }
  const author = tw.author || {
    name: tw.user_name || parsed.handle,
    screen_name: tw.user_screen_name || parsed.handle,
    avatar_url: tw.user_profile_image_url || "",
    followers: 0
  };
  const screenName = author.screen_name || parsed.handle;
  const id = String(tw.id || tw.tweetID || parsed.id);
  const url = `https://x.com/${screenName}/status/${id}`;
  const articleMd = renderArticleBlocks(tw.article);
  const text = String(tw.text || "").trim();
  const quote = tw.quote
    ? {
        authorName: tw.quote.author?.name || "",
        handle: tw.quote.author?.screen_name || "",
        url: tw.quote.url || "",
        text: String(tw.quote.text || "").trim()
      }
    : null;
  const media = collectMedia(tw);
  const analytics = computeAnalytics({
    views: tw.views ?? 0,
    likes: tw.likes ?? 0,
    bookmarks: tw.bookmarks ?? 0,
    replies: tw.replies ?? 0,
    retweets: tw.retweets ?? 0,
    author
  });

  const mdLines = [
    "---",
    `author: "${(author.name || screenName).replace(/"/g, '\\"')}"`,
    `handle: "@${screenName}"`,
    `url: "${url}"`,
    `created_at: "${tw.created_at || tw.date || ""}"`,
    `views: ${analytics.views}`,
    `likes: ${analytics.likes}`,
    `bookmarks: ${analytics.bookmarks}`,
    `replies: ${analytics.replies}`,
    `retweets: ${analytics.retweets}`,
    `followers: ${analytics.followers}`,
    `outlier_score: ${analytics.outlierRatio ?? "null"}`,
    `outlier_tier: "${analytics.outlierTier}"`,
    `bookmark_like_ratio: ${analytics.bookmarkLikeRatio ?? "null"}`,
    `bookmark_trap: ${analytics.isBookmarkTrap}`,
    "---",
    ""
  ];

  if (articleMd) {
    mdLines.push(articleMd, "");
  } else if (text) {
    mdLines.push(text, "");
  }

  if (quote && quote.text) {
    mdLines.push(`> **Quoted @${quote.handle}** (${quote.url}):`);
    for (const qLine of quote.text.split("\n")) {
      mdLines.push(`> ${qLine}`);
    }
    mdLines.push("");
  }

  if (media.length) {
    mdLines.push("## Media", "");
    media.forEach((m, i) => {
      if (m.type === "video") mdLines.push(`- [Video #${i + 1} (MP4)](${m.url})`);
      else mdLines.push(`- ![Image #${i + 1}](${m.url})`);
    });
    mdLines.push("");
  }

  mdLines.push(
    "## Analytics",
    "",
    `- **Outlier Score:** ${analytics.outlierRatio !== null ? `${analytics.outlierRatio}x (${tierBadge(analytics.outlierTier)})` : "N/A"}`,
    `- **Bookmark / Like:** ${analytics.bookmarkLikeRatio !== null ? `${analytics.bookmarkLikeRatio}x${analytics.isBookmarkTrap ? " (📌 BOOKMARK TRAP)" : ""}` : "N/A"}`,
    `- **Engagement Rate:** ${analytics.engagementRate !== null ? `${analytics.engagementRate}%` : "N/A"}`,
    ""
  );

  return {
    ok: true,
    provider,
    id,
    url,
    createdAt: tw.created_at || tw.date || "",
    author: {
      name: author.name || screenName,
      handle: screenName,
      avatar: author.avatar_url || "",
      followers: analytics.followers
    },
    isArticle: Boolean(articleMd),
    articleTitle: tw.article?.title || "",
    text,
    articleMarkdown: articleMd,
    quote,
    media,
    analytics,
    markdown: mdLines.join("\n").trim() + "\n"
  };
}

export async function fetchXPost(rawUrl) {
  const parsed = parseXUrl(rawUrl);
  if (!parsed) throw new Error("Invalid X/Twitter status URL. Example: https://x.com/handle/status/1234567890");

  const endpoints = [
    { provider: "fxtwitter", url: `https://api.fxtwitter.com/${parsed.handle}/status/${parsed.id}` },
    { provider: "vxtwitter", url: `https://api.vxtwitter.com/${parsed.handle}/status/${parsed.id}` }
  ];

  let lastErr = null;
  for (const ep of endpoints) {
    try {
      const res = await fetch(ep.url, {
        headers: { "User-Agent": "xdissect/1.0 (+https://minhanh.fun/xdissect/)" },
        signal: AbortSignal.timeout(8000)
      });
      if (!res.ok) throw new Error(`${ep.provider} HTTP ${res.status}`);
      const json = await res.json();
      return normalizePayload(json, parsed, ep.provider);
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error("Failed to fetch post from X.");
}

async function main() {
  const args = process.argv.slice(2);
  if (!args.length || args.includes("-h") || args.includes("--help")) {
    console.log(`XDissect - Dissect any X post or X Article into clean Markdown + reach stats

Usage:
  xdissect <x-url> [options]

Options:
  --json                 Output structured JSON instead of Markdown
  --prompt               Prepend an AI analysis prompt (Claude / Cursor / Codex)
  --lang <en|vi|ja|zh|es|ko>  Language for --prompt (default: en)
  --out <file.md>        Save output to a file
  -h, --help             Show this help`);
    process.exit(0);
  }

  let url = "";
  let asJson = false;
  let withPrompt = false;
  let lang = "en";
  let outFile = "";

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--json") asJson = true;
    else if (a === "--prompt") withPrompt = true;
    else if (a === "--lang" && args[i + 1]) lang = args[++i].toLowerCase();
    else if (a === "--out" && args[i + 1]) outFile = args[++i];
    else if (!a.startsWith("-") && !url) url = a;
  }

  if (!url) {
    console.error("Error: Please provide an X status URL.");
    process.exit(1);
  }

  try {
    const result = await fetchXPost(url);
    const output = asJson
      ? JSON.stringify(result, null, 2) + "\n"
      : (withPrompt ? (PROMPT_PREFIX[lang] || PROMPT_PREFIX.en) : "") + result.markdown;

    if (outFile) {
      fs.writeFileSync(path.resolve(outFile), output, "utf8");
      console.error(`Saved -> ${outFile} (${result.isArticle ? "X Article" : "Post"}, Outlier: ${result.analytics.outlierRatio ?? "N/A"}x)`);
    } else {
      process.stdout.write(output);
    }
  } catch (err) {
    console.error(`xdissect error: ${err.message || err}`);
    process.exit(1);
  }
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isDirectRun) {
  main();
}
