"use strict";
(function () {
  const LANGS = [
    { code: "en", short: "EN", label: "English" },
    { code: "vi", short: "VI", label: "Tiếng Việt" },
    { code: "ja", short: "JA", label: "日本語" },
    { code: "zh", short: "ZH", label: "中文" },
    { code: "es", short: "ES", label: "Español" },
    { code: "ko", short: "KO", label: "한국어" }
  ];

  const I18N = {
    en: {
      navArcade: "Mian Arcade",
      heroTitle: "XDissect",
      heroSub: "Paste any X post or Article link to pull plain Markdown, original media, and real reach metrics. No login, no cookies.",
      placeholder: "https://x.com/handle/status/...",
      btnExtract: "Extract",
      btnLoading: "Extracting...",
      tryLive: "Trending now",
      mOutlier: "Reach / Followers",
      mBmLike: "Bookmarks / Likes",
      mViews: "Views",
      mFollowers: "Followers",
      actCopyMd: "Copy Markdown",
      actCopyAi: "Copy for Claude / Cursor",
      actDownload: "Download .md",
      quoteTitle: "Quote on X",
      btnShuffle: "Shuffle",
      btnCopyQuote: "Copy Quote",
      actQuoteX: "Quote on X →",
      aiQuoteLbl: "Deep Quote with AI",
      btnCopyPrompt: "Copy Prompt",
      copiedPrompt: "Master prompt copied",
      secPreview: "Markdown Output",
      secMedia: "Original Media",
      cliTitle: "CLI (Node 18+, zero dependencies)",
      tierMega: "Mega Outlier",
      tierStrong: "Strong Outlier",
      tierAbove: "Above Avg",
      tierNormal: "Normal",
      bmTrap: "High Save Ratio",
      bmNormal: "Standard save ratio",
      articlePill: "Article",
      postPill: "Post",
      combosSuffix: "combos",
      copiedMd: "Markdown copied",
      copiedAi: "Markdown + prompt copied",
      copiedQuote: "Quote copied",
      downloaded: "Saved .md file",
      dlPhoto: "Open image ↗",
      dlVideo: "Download MP4 ↗",
      errInvalid: "Enter a valid x.com or twitter.com post URL.",
      errFetch: "Could not fetch this post (private, deleted, or upstream timeout).",
      promptPrefix: "Read this X post and break down the core idea, structure, and 3 practical takeaways:\n\n---\n\n"
    },
    vi: {
      navArcade: "Mian Arcade",
      heroTitle: "XDissect",
      heroSub: "Dán link bài X hoặc X Article để lấy văn bản Markdown sạch, ảnh/video gốc và số liệu tiếp cận thật. Không cần đăng nhập hay cookie.",
      placeholder: "https://x.com/handle/status/...",
      btnExtract: "Trích xuất",
      btnLoading: "Đang tải...",
      tryLive: "Đang thịnh hành",
      mOutlier: "Views / Followers",
      mBmLike: "Bookmarks / Likes",
      mViews: "Lượt xem",
      mFollowers: "Followers",
      actCopyMd: "Copy Markdown",
      actCopyAi: "Copy cho Claude / Cursor",
      actDownload: "Tải .md",
      quoteTitle: "Quote trên X",
      btnShuffle: "Đổi câu khác",
      btnCopyQuote: "Copy câu Quote",
      actQuoteX: "Quote trên X →",
      aiQuoteLbl: "Viết Quote sâu bằng AI",
      btnCopyPrompt: "Copy Prompt",
      copiedPrompt: "Đã copy Master Prompt",
      secPreview: "Nội dung Markdown",
      secMedia: "Ảnh / Video gốc",
      cliTitle: "CLI (Node 18+, không thư viện ngoài)",
      tierMega: "Mega Outlier",
      tierStrong: "Strong Outlier",
      tierAbove: "Vượt trung bình",
      tierNormal: "Bình thường",
      bmTrap: "Tỉ lệ lưu cao",
      bmNormal: "Tỉ lệ lưu thường",
      articlePill: "X Article",
      postPill: "Bài viết",
      combosSuffix: "tổ hợp",
      copiedMd: "Đã copy Markdown",
      copiedAi: "Đã copy kèm prompt AI",
      copiedQuote: "Đã copy câu Quote",
      downloaded: "Đã tải file .md",
      dlPhoto: "Mở ảnh gốc ↗",
      dlVideo: "Tải MP4 ↗",
      errInvalid: "Vui lòng nhập đúng link bài viết x.com hoặc twitter.com.",
      errFetch: "Không lấy được bài viết (có thể bị ẩn, đã xóa hoặc quá tải).",
      promptPrefix: "Đọc bài X bên dưới, tóm tắt ý cốt lõi, cấu trúc và 3 điểm có thể áp dụng ngay:\n\n---\n\n"
    },
    ja: {
      navArcade: "Mian Arcade",
      heroTitle: "XDissect",
      heroSub: "Xの投稿やArticleのURLを貼るだけで、クリーンなMarkdown・元メディア・実リーチ指標を取得できます。ログイン不要。",
      placeholder: "https://x.com/handle/status/...",
      btnExtract: "抽出",
      btnLoading: "読み込み中...",
      tryLive: "トレンド",
      mOutlier: "表示 / フォロワー",
      mBmLike: "保存 / いいね",
      mViews: "表示回数",
      mFollowers: "フォロワー",
      actCopyMd: "Markdownコピー",
      actCopyAi: "Claude / Cursor用コピー",
      actDownload: ".md保存",
      quoteTitle: "Xで引用ポスト",
      btnShuffle: "別の案",
      btnCopyQuote: "引用文をコピー",
      actQuoteX: "Xで引用する →",
      aiQuoteLbl: "AIで深い引用を作る",
      btnCopyPrompt: "プロンプトをコピー",
      copiedPrompt: "マスタープロンプトをコピーしました",
      secPreview: "Markdown出力",
      secMedia: "元メディア",
      cliTitle: "CLI (Node 18+・依存ゼロ)",
      tierMega: "Mega Outlier",
      tierStrong: "Strong Outlier",
      tierAbove: "平均超え",
      tierNormal: "通常",
      bmTrap: "高保存率",
      bmNormal: "通常の保存率",
      articlePill: "Article",
      postPill: "Post",
      combosSuffix: "通り",
      copiedMd: "Markdownをコピーしました",
      copiedAi: "プロンプト付きでコピーしました",
      copiedQuote: "引用文をコピーしました",
      downloaded: ".mdを保存しました",
      dlPhoto: "元画像を開く ↗",
      dlVideo: "MP4を保存 ↗",
      errInvalid: "有効な x.com / twitter.com のURLを入力してください。",
      errFetch: "投稿を取得できませんでした（非公開・削除済み等）。",
      promptPrefix: "以下のX投稿を読み、要点・構成・すぐ使える3つの学びを整理してください:\n\n---\n\n"
    },
    zh: {
      navArcade: "Mian Arcade",
      heroTitle: "XDissect",
      heroSub: "粘贴任意 X 帖子或 Article 链接，提取纯文本 Markdown、原图/视频直链和真实传播数据。免登录、免 Cookie。",
      placeholder: "https://x.com/handle/status/...",
      btnExtract: "提取",
      btnLoading: "提取中...",
      tryLive: "热门趋势",
      mOutlier: "浏览 / 粉丝",
      mBmLike: "收藏 / 点赞",
      mViews: "浏览量",
      mFollowers: "粉丝数",
      actCopyMd: "复制 Markdown",
      actCopyAi: "复制给 Claude / Cursor",
      actDownload: "下载 .md",
      quoteTitle: "引用到 X",
      btnShuffle: "换一句",
      btnCopyQuote: "复制文案",
      actQuoteX: "去 X 引用 →",
      aiQuoteLbl: "用 AI 深度写 Quote",
      btnCopyPrompt: "复制完整 Prompt",
      copiedPrompt: "已复制完整 Prompt",
      secPreview: "Markdown 内容",
      secMedia: "原始媒体",
      cliTitle: "CLI (Node 18+, 零依赖)",
      tierMega: "Mega Outlier",
      tierStrong: "Strong Outlier",
      tierAbove: "高于均值",
      tierNormal: "常规",
      bmTrap: "高收藏比",
      bmNormal: "常规收藏比",
      articlePill: "Article",
      postPill: "帖子",
      combosSuffix: "种组合",
      copiedMd: "已复制 Markdown",
      copiedAi: "已复制 Markdown + 提示词",
      copiedQuote: "已复制引用文案",
      downloaded: "已下载 .md",
      dlPhoto: "打开原图 ↗",
      dlVideo: "下载 MP4 ↗",
      errInvalid: "请输入有效的 x.com 或 twitter.com 帖子链接。",
      errFetch: "无法读取该帖子（可能已删除或设为私密）。",
      promptPrefix: "阅读下方 X 帖子，拆解核心观点、结构和 3 条可直接落地的启发:\n\n---\n\n"
    },
    es: {
      navArcade: "Mian Arcade",
      heroTitle: "XDissect",
      heroSub: "Pega cualquier enlace de X o Article para obtener Markdown limpio, archivos originales y métricas reales. Sin login ni cookies.",
      placeholder: "https://x.com/handle/status/...",
      btnExtract: "Extraer",
      btnLoading: "Extrayendo...",
      tryLive: "Tendencias",
      mOutlier: "Alcance / Seguidores",
      mBmLike: "Guardados / Likes",
      mViews: "Vistas",
      mFollowers: "Seguidores",
      actCopyMd: "Copiar Markdown",
      actCopyAi: "Copiar para Claude / Cursor",
      actDownload: "Descargar .md",
      quoteTitle: "Citar en X",
      btnShuffle: "Cambiar",
      btnCopyQuote: "Copiar cita",
      actQuoteX: "Citar en X →",
      aiQuoteLbl: "Citar con AI",
      btnCopyPrompt: "Copiar Prompt",
      copiedPrompt: "Prompt completo copiado",
      secPreview: "Salida Markdown",
      secMedia: "Archivos originales",
      cliTitle: "CLI (Node 18+, cero dependencias)",
      tierMega: "Mega Outlier",
      tierStrong: "Strong Outlier",
      tierAbove: "Sobre promedio",
      tierNormal: "Normal",
      bmTrap: "Alta tasa de guardado",
      bmNormal: "Tasa estándar",
      articlePill: "Article",
      postPill: "Post",
      combosSuffix: "combinaciones",
      copiedMd: "Markdown copiado",
      copiedAi: "Copiado con prompt",
      copiedQuote: "Cita copiada",
      downloaded: "Archivo .md guardado",
      dlPhoto: "Abrir imagen ↗",
      dlVideo: "Descargar MP4 ↗",
      errInvalid: "Introduce una URL válida de x.com o twitter.com.",
      errFetch: "No se pudo obtener la publicación (privada o eliminada).",
      promptPrefix: "Lee esta publicación de X y resume la idea central, su estructura y 3 puntos prácticos:\n\n---\n\n"
    },
    ko: {
      navArcade: "Mian Arcade",
      heroTitle: "XDissect",
      heroSub: "X 게시물이나 아티클 링크를 붙여넣으면 깔끔한 Markdown, 원본 미디어, 실제 도달 지표를 바로 추출합니다. 로그인 불필요.",
      placeholder: "https://x.com/handle/status/...",
      btnExtract: "추출",
      btnLoading: "불러오는 중...",
      tryLive: "트렌드",
      mOutlier: "도달 / 팔로워",
      mBmLike: "북마크 / 좋아요",
      mViews: "조회수",
      mFollowers: "팔로워",
      actCopyMd: "Markdown 복사",
      actCopyAi: "Claude / Cursor용 복사",
      actDownload: ".md 저장",
      quoteTitle: "X에서 인용하기",
      btnShuffle: "다른 문구",
      btnCopyQuote: "문구 복사",
      actQuoteX: "X에서 인용하기 →",
      aiQuoteLbl: "AI로 깊은 인용 작성",
      btnCopyPrompt: "프롬프트 복사",
      copiedPrompt: "마스터 프롬프트 복사 완료",
      secPreview: "Markdown 출력",
      secMedia: "원본 미디어",
      cliTitle: "CLI (Node 18+, 의존성 없음)",
      tierMega: "Mega Outlier",
      tierStrong: "Strong Outlier",
      tierAbove: "평균 이상",
      tierNormal: "보통",
      bmTrap: "높은 저장 비율",
      bmNormal: "일반 저장 비율",
      articlePill: "Article",
      postPill: "Post",
      combosSuffix: "조합",
      copiedMd: "Markdown 복사 완료",
      copiedAi: "프롬프트와 함께 복사 완료",
      copiedQuote: "인용 문구 복사 완료",
      downloaded: ".md 파일 저장 완료",
      dlPhoto: "원본 이미지 ↗",
      dlVideo: "MP4 다운로드 ↗",
      errInvalid: "올바른 x.com 또는 twitter.com 게시물 URL을 입력하세요.",
      errFetch: "게시물을 불러올 수 없습니다 (비공개 또는 삭제됨).",
      promptPrefix: "아래 X 게시물의 핵심 아이디어, 구조, 바로 써먹을 3가지 포인트를 정리해 주세요:\n\n---\n\n"
    }
  };

  const state = { lang: "en", mood: "deadpan", current: null, markdown: "", lastQuote: "" };

  function t(k) {
    return (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k;
  }

  function safeHttpsUrl(u) {
    if (!u) return "";
    try {
      const parsed = new URL(String(u));
      return parsed.protocol === "https:" ? parsed.toString() : "";
    } catch {
      return "";
    }
  }

  function track(eventName, params) {
    try {
      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, { lang: state.lang, ...(params || {}) });
      }
    } catch (_) {}
  }

  function fmtCompact(n) {
    const v = Number(n || 0);
    if (v >= 1e9) return (v / 1e9).toFixed(2) + "B";
    if (v >= 1e6) return (v / 1e6).toFixed(2) + "M";
    if (v >= 1e3) return (v / 1e3).toFixed(1) + "K";
    return String(Math.round(v));
  }

  function parseXUrl(raw) {
    const input = String(raw || "").trim();
    if (!input) return null;
    let u;
    try { u = new URL(input.startsWith("http") ? input : `https://${input}`); } catch { return null; }
    const host = u.hostname.toLowerCase().replace(/^www\./, "");
    if (!["x.com", "twitter.com", "mobile.twitter.com", "mobile.x.com", "fxtwitter.com", "vxtwitter.com"].includes(host)) return null;
    const parts = u.pathname.split("/").filter(Boolean);
    const idx = parts.findIndex((p) => p.toLowerCase() === "status" || p.toLowerCase() === "statuses");
    if (idx < 1 || !parts[idx + 1]) return null;
    let handle = parts[idx - 1];
    if (handle.toLowerCase() === "web" && parts[idx - 2]?.toLowerCase() === "i") handle = "i";
    const id = parts[idx + 1].replace(/\D/g, "");
    if (!/^[A-Za-z0-9_]{1,20}$/.test(handle) || !/^\d{10,22}$/.test(id)) return null;
    return { handle, id };
  }

  function buildMarkdown(d) {
    const a = d.analytics;
    const lines = [
      "---",
      `author: "${String(d.author.name || d.author.handle).replace(/"/g, '\\"')}"`,
      `handle: "@${d.author.handle}"`,
      `url: "${d.url}"`,
      `created_at: "${d.createdAt || ""}"`,
      `views: ${a.views}`,
      `likes: ${a.likes}`,
      `bookmarks: ${a.bookmarks}`,
      `replies: ${a.replies}`,
      `retweets: ${a.retweets}`,
      `followers: ${a.followers}`,
      `outlier_score: ${a.outlierRatio ?? "null"}`,
      `bookmark_like_ratio: ${a.bookmarkLikeRatio ?? "null"}`,
      "---",
      ""
    ];
    if (d.articleMarkdown) lines.push(d.articleMarkdown, "");
    else if (d.text) lines.push(d.text, "");

    if (d.quote && d.quote.text) {
      lines.push(`> **Quoted @${d.quote.handle}** (${d.quote.url}):`);
      d.quote.text.split("\n").forEach((l) => lines.push(`> ${l}`));
      lines.push("");
    }
    if (d.media && d.media.length) {
      lines.push("## Media", "");
      d.media.forEach((m, i) => {
        lines.push(m.type === "video" ? `- [Video #${i + 1} (MP4)](${m.url})` : `- ![Image #${i + 1}](${m.url})`);
      });
      lines.push("");
    }
    return lines.join("\n").trim() + "\n";
  }

  function tierLabel(tier) {
    if (tier === "MEGA_OUTLIER") return t("tierMega");
    if (tier === "STRONG_OUTLIER") return t("tierStrong");
    if (tier === "ABOVE_AVG") return t("tierAbove");
    return t("tierNormal");
  }

  function showToast(msg) {
    const el = document.getElementById("xtm-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 1800);
  }

  function buildDeepQuotePrompt(forUrl) {
    if (!state.current) return "";
    const d = state.current;
    const Q = window.XTM_QUOTES;
    const langMeta = LANGS.find((l) => l.code === state.lang) || LANGS[0];
    const moodLabel = (Q && Q.MOOD_LABELS && (Q.MOOD_LABELS[state.lang]?.[state.mood] || Q.MOOD_LABELS.en?.[state.mood])) || state.mood;
    const body = (d.articleMarkdown || d.text || "").trim();

    const header = [
      `Write 5 high-engagement X Quote Post options in ${langMeta.label} (${langMeta.short}) for the post below.`,
      `Active mood: ${moodLabel}.`,
      "",
      "Rules (strict):",
      "1. Apply MrBeast audience psychology (instant hook, curiosity gap, zero throat-clearing) and the South Park BUT / THEREFORE narrative turn.",
      "2. Output exactly 5 ready-to-post variants:",
      "   - Options 1-2: Ultra-short deadpan one-liners (max 14 words each).",
      "   - Options 3-4: Sharp BUT / THEREFORE contrast takes referencing the real point.",
      "   - Option 5: Clean 3-5 bullet distillation (bobu_youtube style, high save value).",
      "3. 0% AI voice: ZERO @handle or @username tags (the original post is already embedded below on X), ZERO em-dashes (—), ZERO hashtags, ZERO 'bookmark this', ZERO corporate hype. Use natural native referents instead and sound like a real sharp builder on X.",
      "4. Output ONLY the 5 numbered options, ready to paste.",
      "",
      `Source post by @${d.author.handle} (${d.url}):`,
      `Metrics: ${fmtCompact(d.analytics.views)} views | ${fmtCompact(d.analytics.likes)} likes | ${fmtCompact(d.analytics.bookmarks)} bookmarks`,
      "---"
    ].join("\n");

    if (!forUrl) return `${header}\n${body}`;

    let budget = Math.min(body.length, 1600);
    let candidate = `${header}\n${body.slice(0, budget).trimEnd()}${body.length > budget ? "\n[...truncated for URL]" : ""}`;
    while (encodeURIComponent(candidate).length > 3200 && budget > 160) {
      budget = Math.floor(budget * 0.78);
      candidate = `${header}\n${body.slice(0, budget).trimEnd()}\n[...truncated for URL]`;
    }
    return candidate;
  }

  function syncAiQuoteLinks() {
    if (!state.current) return;
    const urlPrompt = buildDeepQuotePrompt(true);
    const q = encodeURIComponent(urlPrompt);
    const cg = document.getElementById("btn-ai-chatgpt");
    const cl = document.getElementById("btn-ai-claude");
    const gr = document.getElementById("btn-ai-grok");
    if (cg) cg.href = `https://chatgpt.com/?q=${q}`;
    if (cl) cl.href = `https://claude.ai/new?q=${q}`;
    if (gr) gr.href = `https://grok.com/?q=${q}`;
  }

  function syncQuoteIntentHref() {
    const link = document.getElementById("btn-quote-x");
    const ta = document.getElementById("quote-textarea");
    if (!link || !state.current) return;
    const text = (ta?.value || "").trim();
    const payload = text ? `${text}\n${state.current.url}` : state.current.url;
    link.href = `https://x.com/intent/tweet?text=${encodeURIComponent(payload)}`;
  }

  function refreshGeneratedQuote() {
    const Q = window.XTM_QUOTES;
    const ta = document.getElementById("quote-textarea");
    const pill = document.getElementById("quote-combos-pill");
    if (!Q || !ta) return;
    const contextText = state.current
      ? `${state.current.articleTitle || ""} ${state.current.text || ""} ${(state.current.articleMarkdown || "").slice(0, 500)}`
      : "";
    const gen = Q.generateQuote({
      lang: state.lang,
      mood: state.mood,
      contextText,
      avoid: state.lastQuote
    });
    state.lastQuote = gen.text;
    ta.value = gen.text;
    if (pill) pill.textContent = `${gen.totalCombosLabel || gen.totalCombos.toLocaleString("en-US")} ${t("combosSuffix")}`;
    syncQuoteIntentHref();
    syncAiQuoteLinks();
  }

  function renderMoodBar() {
    const Q = window.XTM_QUOTES;
    const bar = document.getElementById("mood-bar");
    if (!Q || !bar) return;
    const labels = Q.MOOD_LABELS[state.lang] || Q.MOOD_LABELS.en;
    bar.textContent = "";
    Q.MOODS.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mood-pill" + (m === state.mood ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(m === state.mood));
      btn.textContent = labels[m] || m;
      btn.addEventListener("click", () => {
        state.mood = m;
        renderMoodBar();
        refreshGeneratedQuote();
      });
      bar.appendChild(btn);
    });
  }

  function renderResult(d) {
    state.current = d;
    state.markdown = buildMarkdown(d);

    document.getElementById("xtm-result")?.classList.remove("hidden");

    const av = document.getElementById("res-avatar");
    if (av) {
      const safeAv = safeHttpsUrl(d.author.avatar);
      if (safeAv) {
        av.src = safeAv;
        av.alt = d.author.name;
        av.classList.remove("hidden");
      } else {
        av.classList.add("hidden");
      }
    }
    document.getElementById("res-name").textContent = d.author.name || d.author.handle;
    document.getElementById("res-handle").textContent = `@${d.author.handle}`;
    document.getElementById("res-date").textContent = d.createdAt || "";

    const typePill = document.getElementById("res-type-badge");
    if (typePill) {
      typePill.textContent = d.isArticle ? t("articlePill") : t("postPill");
      typePill.classList.remove("hidden");
    }

    const a = d.analytics;
    const badges = document.getElementById("res-badges");
    if (badges) {
      badges.textContent = "";
      if (a.outlierTier !== "NORMAL") {
        const b = document.createElement("span");
        b.className = "signal-badge " + (a.outlierTier === "MEGA_OUTLIER" ? "mega" : a.outlierTier === "STRONG_OUTLIER" ? "strong" : "above");
        b.textContent = tierLabel(a.outlierTier);
        badges.appendChild(b);
      }
      if (a.isBookmarkTrap) {
        const b = document.createElement("span");
        b.className = "signal-badge trap";
        b.textContent = t("bmTrap");
        badges.appendChild(b);
      }
    }

    document.getElementById("m-outlier").textContent = a.outlierRatio !== null ? `${a.outlierRatio}x` : "N/A";
    document.getElementById("m-outlier-tier").textContent = tierLabel(a.outlierTier);
    document.getElementById("m-bmlike").textContent = a.bookmarkLikeRatio !== null ? `${a.bookmarkLikeRatio}x` : "N/A";
    document.getElementById("m-bm-flag").textContent = a.isBookmarkTrap ? t("bmTrap") : t("bmNormal");
    document.getElementById("m-views").textContent = fmtCompact(a.views);
    document.getElementById("m-eng-rate").textContent = a.engagementRate !== null ? `ER ${a.engagementRate}%` : "";
    document.getElementById("m-followers").textContent = fmtCompact(a.followers);
    document.getElementById("m-likes-bms").textContent = `${fmtCompact(a.likes)} likes · ${fmtCompact(a.bookmarks)} saves`;

    document.getElementById("md-output").textContent = state.markdown;
    document.getElementById("md-char-count").textContent = `${state.markdown.length.toLocaleString("en-US")} chars`;

    const mediaCard = document.getElementById("media-card");
    const mediaGrid = document.getElementById("media-grid");
    const mediaCount = document.getElementById("media-count");
    if (mediaCard && mediaGrid) {
      mediaGrid.textContent = "";
      if (d.media && d.media.length) {
        mediaCard.classList.remove("hidden");
        if (mediaCount) mediaCount.textContent = String(d.media.length);
        d.media.forEach((m) => {
          const cleanUrl = safeHttpsUrl(m.url);
          if (!cleanUrl) return;
          const cleanThumb = safeHttpsUrl(m.thumb) || cleanUrl;
          const item = document.createElement("div");
          item.className = "media-item";
          if (cleanThumb) {
            const img = document.createElement("img");
            img.src = cleanThumb;
            img.alt = m.type === "video" ? "Video thumbnail" : "Post image";
            img.loading = "lazy";
            item.appendChild(img);
          }
          const link = document.createElement("a");
          link.className = "media-dl mono";
          link.href = cleanUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = m.type === "video" ? t("dlVideo") : t("dlPhoto");
          item.appendChild(link);
          mediaGrid.appendChild(item);
        });
      } else {
        mediaCard.classList.add("hidden");
      }
    }

    renderMoodBar();
    refreshGeneratedQuote();
  }

  async function extractUrl(rawUrl) {
    const errEl = document.getElementById("xtm-error");
    const btn = document.getElementById("xtm-submit");
    const btnTxt = document.getElementById("xtm-submit-txt");
    errEl?.classList.add("hidden");

    const parsed = parseXUrl(rawUrl);
    if (!parsed) {
      if (errEl) { errEl.textContent = t("errInvalid"); errEl.classList.remove("hidden"); }
      return;
    }

    if (btn) btn.disabled = true;
    if (btnTxt) btnTxt.textContent = t("btnLoading");

    try {
      let data = null;
      try {
        const res = await fetch(`/api/xdissect?handle=${encodeURIComponent(parsed.handle)}&id=${encodeURIComponent(parsed.id)}`);
        if (res.ok) {
          const json = await res.json();
          if (json && json.ok) data = json;
        }
      } catch (_) {}

      if (!data) {
        const r2 = await fetch(`https://api.vxtwitter.com/${parsed.handle}/status/${parsed.id}`);
        if (r2.ok) {
          const raw = await r2.json();
          data = {
            ok: true,
            provider: "vxtwitter",
            id: String(raw.tweetID || parsed.id),
            url: `https://x.com/${raw.user_screen_name || parsed.handle}/status/${raw.tweetID || parsed.id}`,
            createdAt: raw.date || "",
            author: {
              name: raw.user_name || parsed.handle,
              handle: raw.user_screen_name || parsed.handle,
              avatar: safeHttpsUrl(raw.user_profile_image_url),
              followers: 0
            },
            isArticle: false,
            articleTitle: "",
            text: String(raw.text || "").trim(),
            articleMarkdown: "",
            quote: null,
            media: (raw.media_extended || []).map((m) => ({
              type: m.type === "video" || m.type === "gif" ? "video" : "photo",
              url: safeHttpsUrl(m.url),
              thumb: safeHttpsUrl(m.thumbnail_url) || safeHttpsUrl(m.url)
            })).filter((m) => m.url),
            analytics: {
              views: 0, likes: Number(raw.likes || 0), bookmarks: 0,
              replies: Number(raw.replies || 0), retweets: Number(raw.retweets || 0),
              followers: 0, outlierRatio: null, outlierTier: "NORMAL",
              bookmarkLikeRatio: null, isBookmarkTrap: false, engagementRate: null
            }
          };
        }
      }

      if (!data) throw new Error(t("errFetch"));
      renderResult(data);
      track("xdissect_extract", { is_article: data.isArticle, provider: data.provider || "api" });
    } catch (err) {
      if (errEl) {
        errEl.textContent = err.message || t("errFetch");
        errEl.classList.remove("hidden");
      }
    } finally {
      if (btn) btn.disabled = false;
      if (btnTxt) btnTxt.textContent = t("btnExtract");
    }
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k) el.textContent = t(k);
    });
    const inp = document.getElementById("xtm-input");
    if (inp) inp.placeholder = t("placeholder");
    const code = document.getElementById("lang-code");
    const meta = LANGS.find((l) => l.code === state.lang);
    if (code && meta) code.textContent = meta.short;
    renderMoodBar();
    if (state.current) renderResult(state.current);
  }

  function buildLangMenu() {
    const menu = document.getElementById("lang-menu");
    const btn = document.getElementById("lang-btn");
    if (!menu || !btn) return;
    menu.textContent = "";
    LANGS.forEach((l) => {
      const opt = document.createElement("button");
      opt.type = "button";
      opt.className = "lang-opt" + (l.code === state.lang ? " active" : "");
      opt.textContent = l.label;
      opt.addEventListener("click", () => {
        state.lang = l.code;
        try { localStorage.setItem("xtm_lang", l.code); } catch (_) {}
        menu.classList.add("hidden");
        btn.setAttribute("aria-expanded", "false");
        buildLangMenu();
        applyI18n();
      });
      menu.appendChild(opt);
    });
  }

  async function loadTrendingSamples(input) {
    const wrap = document.getElementById("xtm-samples");
    const list = document.getElementById("xtm-samples-list");
    if (!wrap || !list) return;
    try {
      const res = await fetch("/api/xdissect/trending");
      if (!res.ok) return;
      const data = await res.json();
      if (!data?.ok || !Array.isArray(data.items) || !data.items.length) return;
      list.textContent = "";
      data.items.slice(0, 3).forEach((item) => {
        const cleanUrl = safeHttpsUrl(item.url);
        if (!cleanUrl) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sample-chip mono";
        btn.setAttribute("data-url", cleanUrl);
        btn.textContent = `@${item.handle} · ${item.title || "Live"}`;
        btn.addEventListener("click", () => {
          if (input) input.value = cleanUrl;
          extractUrl(cleanUrl);
        });
        list.appendChild(btn);
      });
      if (list.childElementCount > 0) wrap.classList.remove("hidden");
    } catch (_) {}
  }

  function init() {
    try {
      const qLang = new URLSearchParams(window.location.search).get("lang");
      const saved = localStorage.getItem("xtm_lang");
      const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
      if (qLang && I18N[qLang]) state.lang = qLang;
      else if (saved && I18N[saved]) state.lang = saved;
      else if (I18N[nav]) state.lang = nav;
    } catch (_) {}

    buildLangMenu();
    applyI18n();

    const langBtn = document.getElementById("lang-btn");
    const langMenu = document.getElementById("lang-menu");
    langBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = langMenu.classList.contains("hidden");
      langMenu.classList.toggle("hidden", !open);
      langBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", () => {
      langMenu?.classList.add("hidden");
      langBtn?.setAttribute("aria-expanded", "false");
    });

    const input = document.getElementById("xtm-input");
    document.getElementById("xtm-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      extractUrl(input?.value || "");
    });

    loadTrendingSamples(input);

    document.getElementById("btn-copy-md")?.addEventListener("click", async () => {
      if (!state.markdown) return;
      try { await navigator.clipboard.writeText(state.markdown); track("xdissect_copy_md"); showToast(t("copiedMd")); } catch (_) {}
    });

    document.getElementById("btn-copy-ai")?.addEventListener("click", async () => {
      if (!state.markdown) return;
      try { await navigator.clipboard.writeText(t("promptPrefix") + state.markdown); track("xdissect_copy_claude"); showToast(t("copiedAi")); } catch (_) {}
    });

    document.getElementById("btn-dl-md")?.addEventListener("click", () => {
      if (!state.markdown || !state.current) return;
      const blob = new Blob([state.markdown], { type: "text/markdown;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${state.current.author.handle}_${state.current.id}.md`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      track("xdissect_download");
      showToast(t("downloaded"));
    });

    document.getElementById("quote-textarea")?.addEventListener("input", syncQuoteIntentHref);
    document.getElementById("btn-quote-shuffle")?.addEventListener("click", () => {
      refreshGeneratedQuote();
      track("xdissect_quote_shuffle", { mood: state.mood });
    });
    document.getElementById("btn-quote-copy")?.addEventListener("click", async () => {
      const txt = (document.getElementById("quote-textarea")?.value || "").trim();
      if (!txt) return;
      try { await navigator.clipboard.writeText(txt); track("xdissect_copy_quote", { mood: state.mood }); showToast(t("copiedQuote")); } catch (_) {}
    });
    document.getElementById("btn-quote-x")?.addEventListener("click", () => {
      syncQuoteIntentHref();
      track("xdissect_quote_x", { mood: state.mood });
    });

    document.getElementById("btn-ai-chatgpt")?.addEventListener("click", () => {
      syncAiQuoteLinks();
      track("xdissect_ai_chatgpt", { mood: state.mood });
    });
    document.getElementById("btn-ai-claude")?.addEventListener("click", () => {
      syncAiQuoteLinks();
      track("xdissect_ai_claude", { mood: state.mood });
    });
    document.getElementById("btn-ai-grok")?.addEventListener("click", () => {
      syncAiQuoteLinks();
      track("xdissect_ai_grok", { mood: state.mood });
    });
    document.getElementById("btn-ai-copy-prompt")?.addEventListener("click", async () => {
      const fullPrompt = buildDeepQuotePrompt(false);
      if (!fullPrompt) return;
      try {
        await navigator.clipboard.writeText(fullPrompt);
        track("xdissect_ai_copy_prompt", { mood: state.mood });
        showToast(t("copiedPrompt"));
      } catch (_) {}
    });

    const initUrl = new URLSearchParams(window.location.search).get("url");
    if (initUrl && input) {
      input.value = initUrl;
      extractUrl(initUrl);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
