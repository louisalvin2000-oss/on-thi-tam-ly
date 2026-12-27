(function () {
  "use strict";

  const STORAGE_KEY = "tlhql_progress_v1";
  const THEME_KEY = "tlhql_theme_v1";
  const LETTERS = ["A", "B", "C", "D"];

  const loadedChapters = Array.isArray(window.QUIZ_DATA) ? window.QUIZ_DATA : [];
  const catalog = Array.isArray(window.TEXTBOOK_CHAPTERS) ? window.TEXTBOOK_CHAPTERS : [];
  const chapterMap = new Map(loadedChapters.map((ch) => [ch.id, ch]));

  const state = {
    view: loadedChapters.length ? loadedChapters[0].id : "combined", // chapterId | "combined"
    tab: "summary", // "summary" | "flashcard" | "quiz" | "essay"
    fcFilter: "all", // "all" | "review"
    fcIndex: 0,
    fcFlipped: false,
    fcOrder: null, // array of card keys when shuffled
    quiz: {
      activeKey: null,
      items: [],
      index: 0,
      selected: null,
      wrongIds: [],
      correctCount: 0,
      streak: 0,
      maxSessionStreak: 0,
      sessionXp: 0,
      finished: false,
      retryMode: false,
      shuffled: false
    },
    essayOpen: {}
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { flashcards: {}, bestScores: {}, xp: 0, bestStreak: 0 };
      const parsed = JSON.parse(raw);
      return {
        flashcards: parsed && typeof parsed.flashcards === "object" ? parsed.flashcards : {},
        bestScores: parsed && typeof parsed.bestScores === "object" ? parsed.bestScores : {},
        xp: typeof parsed?.xp === "number" ? parsed.xp : 0,
        bestStreak: typeof parsed?.bestStreak === "number" ? parsed.bestStreak : 0
      };
    } catch {
      return { flashcards: {}, bestScores: {}, xp: 0, bestStreak: 0 };
    }
  }

  let progress = loadProgress();

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }
  }

  // Theme Sáng / Tối
  function initTheme() {
    let saved = "light";
    try {
      saved = localStorage.getItem(THEME_KEY) || "light";
    } catch {
      saved = "light";
    }
    applyTheme(saved === "dark" ? "dark" : "light");
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const iconEl = document.getElementById("theme-icon");
    const labelEl = document.getElementById("theme-label");
    if (iconEl && labelEl) {
      if (theme === "dark") {
        iconEl.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
        labelEl.textContent = "Giao diện Sáng";
      } else {
        iconEl.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
        labelEl.textContent = "Giao diện Tối";
      }
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }

  function showXpToast(text) {
    const box = document.getElementById("xp-toast-container");
    if (!box) return;
    const el = document.createElement("div");
    el.className = "xp-toast";
    el.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
      </svg>
      <span>${escapeHtml(text)}</span>
    `;
    box.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 1850);
  }

  function addXp(amount, toastMessage) {
    progress.xp = Math.max(0, (progress.xp || 0) + amount);
    saveProgress();
    renderHud();
    if (toastMessage) showXpToast(toastMessage);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getCardStatus(chapterId, cardId) {
    return progress.flashcards[chapterId]?.[cardId] || null;
  }

  function setCardStatus(chapterId, cardId, status) {
    if (!progress.flashcards[chapterId]) progress.flashcards[chapterId] = {};
    const prev = progress.flashcards[chapterId][cardId];
    if (prev === status) {
      delete progress.flashcards[chapterId][cardId];
    } else {
      progress.flashcards[chapterId][cardId] = status;
      if (status === "mastered" && prev !== "mastered") {
        addXp(10, "+10 XP · Đã thuộc thẻ!");
      }
    }
    saveProgress();
  }

  function updateBestScore(scopeId, correct, total) {
    if (!total) return;
    const pct = Math.round((correct / total) * 100);
    const prev = progress.bestScores[scopeId];
    if (!prev || pct > prev.pct || (pct === prev.pct && total > prev.total)) {
      progress.bestScores[scopeId] = { correct, total, pct };
      saveProgress();
    }
  }

  function getChapterStats(ch) {
    const totalCards = ch.flashcards.length;
    const mastered = ch.flashcards.filter((c) => getCardStatus(ch.id, c.id) === "mastered").length;
    const fcPct = totalCards ? (mastered / totalCards) * 100 : 0;
    const best = progress.bestScores[ch.id] || null;
    const quizPct = best ? best.pct : 0;
    const overallPct = Math.round((fcPct + quizPct) / 2);
    return { totalCards, mastered, fcPct: Math.round(fcPct), best, overallPct };
  }

  function getCombinedFlashcards() {
    const all = [];
    loadedChapters.forEach((ch) => {
      ch.flashcards.forEach((c) => {
        all.push({ ...c, _chapterId: ch.id, _chapterTitle: `Chương ${ch.number}` });
      });
    });
    return all;
  }

  function getCombinedQuestions() {
    const all = [];
    loadedChapters.forEach((ch) => {
      ch.questions.forEach((q, idx) => {
        all.push({
          ...q,
          _chapterId: ch.id,
          _chapterTitle: `Chương ${ch.number}`,
          _uid: `${ch.id}:${q.id}`,
          _origNo: idx + 1
        });
      });
    });
    return all;
  }

  function getActiveFlashcards() {
    let cards;
    if (state.view === "combined") {
      cards = getCombinedFlashcards();
      if (state.fcOrder) {
        const orderMap = new Map(cards.map((c) => [`${c._chapterId}:${c.id}`, c]));
        cards = state.fcOrder.map((k) => orderMap.get(k)).filter(Boolean);
      }
    } else {
      const ch = chapterMap.get(state.view);
      if (mobileActiveLabel) mobileActiveLabel.textContent = `Chương ${ch.number}`;
      cards = ch ? ch.flashcards.map((c) => ({ ...c, _chapterId: ch.id, _chapterTitle: `Chương ${ch.number}` })) : [];
      if (state.fcOrder) {
        const orderMap = new Map(cards.map((c) => [`${c._chapterId}:${c.id}`, c]));
        const ordered = state.fcOrder.map((k) => orderMap.get(k)).filter(Boolean);
        if (ordered.length === cards.length) cards = ordered;
      }
    }
    if (state.fcFilter === "review") {
      cards = cards.filter((c) => getCardStatus(c._chapterId, c.id) === "review");
    }
    return cards;
  }

  function initQuizForCurrentView(options = {}) {
    const baseKey = state.view;
    let source = [];
    if (baseKey === "combined") {
      source = getCombinedQuestions();
    } else {
      const ch = chapterMap.get(baseKey);
      if (ch) {
        source = ch.questions.map((q, idx) => ({
          ...q,
          _chapterId: ch.id,
          _chapterTitle: `Chương ${ch.number}`,
          _uid: `${ch.id}:${q.id}`,
          _origNo: idx + 1
        }));
      }
    }
    if (options.retryIds && options.retryIds.length) {
      const retrySet = new Set(options.retryIds);
      source = source.filter((q) => retrySet.has(q._uid));
    }
    const items = options.shuffle ? shuffleArray(source) : source;
    state.quiz = {
      activeKey: baseKey,
      items,
      index: 0,
      selected: null,
      wrongIds: [],
      correctCount: 0,
      streak: 0,
      maxSessionStreak: 0,
      sessionXp: 0,
      finished: false,
      retryMode: Boolean(options.retryIds),
      shuffled: Boolean(options.shuffle)
    };
  }

  // ---- Rendering ----

  function renderHud() {
    const xpEl = document.getElementById("hud-xp-val");
    const streakEl = document.getElementById("hud-streak-val");
    if (xpEl) xpEl.textContent = `${progress.xp || 0} XP`;
    if (streakEl) streakEl.textContent = `${progress.bestStreak || 0} câu`;
  }

  function renderSidebar() {
    renderHud();
    const listEl = document.getElementById("chapter-nav");
    const combinedBtn = document.getElementById("nav-combined");
    const combinedCount = document.getElementById("combined-count");

    const rows = catalog.map((meta) => {
      const numStr = String(meta.number).padStart(2, "0");
      const ch = chapterMap.get(meta.id);
      if (!ch) {
        return `
          <button type="button" class="nav-item" disabled title="Chưa nạp dữ liệu">
            <div class="nav-ch-row">
              <span class="ch-num-pill">${numStr}</span>
              <div class="nav-ch-content">
                <div class="nav-item-top">
                  <span class="nav-item-title">${escapeHtml(meta.title)}</span>
                </div>
                <div class="nav-item-meta">Chờ nạp dữ liệu · Trang ${escapeHtml(meta.tocPages)}</div>
              </div>
            </div>
          </button>
        `;
      }
      const stats = getChapterStats(ch);
      const isActive = state.view === ch.id;
      return `
        <button type="button" class="nav-item ${isActive ? "active" : ""}" data-chapter-id="${escapeHtml(ch.id)}">
          <div class="nav-ch-row">
            <span class="ch-num-pill">${numStr}</span>
            <div class="nav-ch-content">
              <div class="nav-item-top">
                <span class="nav-item-title">${escapeHtml(ch.title)}</span>
                <span class="nav-pct">${stats.overallPct}%</span>
              </div>
              <div class="nav-item-meta">${stats.mastered}/${stats.totalCards} thẻ thuộc · Kỷ lục: ${stats.best ? stats.best.pct + "%" : "—"}</div>
              <div class="progress-track" aria-hidden="true">
                <div class="progress-fill" style="width:${stats.overallPct}%"></div>
              </div>
            </div>
          </div>
        </button>
      `;
    });

    listEl.innerHTML = rows.join("");
    listEl.querySelectorAll("[data-chapter-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-chapter-id");
        if (state.view !== id) {
          state.view = id;
          state.fcIndex = 0;
          state.fcFlipped = false;
          state.fcFilter = "all";
          state.fcOrder = null;
          initQuizForCurrentView({ shuffle: false });
          renderAll();
        }
        closeMobileSidebar();
      });
    });

    const totalCards = getCombinedFlashcards().length;
    const totalQs = getCombinedQuestions().length;
    combinedCount.textContent = `${totalCards} thẻ · ${totalQs} câu`;
    combinedBtn.classList.toggle("active", state.view === "combined");
  }

  function renderHeaderAndTabs() {
    const eyebrow = document.getElementById("page-eyebrow");
    const title = document.getElementById("page-title");
    const meta = document.getElementById("page-meta");
    const statsEl = document.getElementById("header-stats");
    const tabsBar = document.getElementById("tabs-bar");

    const cSummary = document.getElementById("tab-count-summary");
    const cFlash = document.getElementById("tab-count-flashcard");
    const cQuiz = document.getElementById("tab-count-quiz");
    const cEssay = document.getElementById("tab-count-essay");
    const mobileActiveLabel = document.getElementById("mobile-active-label");

    if (state.view === "combined") {
      if (mobileActiveLabel) mobileActiveLabel.textContent = "Ôn tổng hợp";
      const allCards = getCombinedFlashcards();
      const mastered = allCards.filter((c) => getCardStatus(c._chapterId, c.id) === "mastered").length;
      const totalQs = getCombinedQuestions().length;
      const best = progress.bestScores.combined || null;

      eyebrow.textContent = `Đấu trường tổng hợp · ${loadedChapters.length} chương đã nạp`;
      title.textContent = "Ôn tổng hợp";
      meta.textContent = "Tự động gộp toàn bộ Flashcard và câu hỏi Trắc nghiệm từ các chương đã nạp, hỗ trợ trộn đề ngẫu nhiên.";
      statsEl.innerHTML = `
        <div class="stat-pill accent-emerald">
          <div class="stat-pill-label">Thẻ đã thuộc</div>
          <div class="stat-pill-value">${mastered}/${allCards.length}</div>
        </div>
        <div class="stat-pill accent-flame">
          <div class="stat-pill-label">Điểm cao nhất</div>
          <div class="stat-pill-value">${best ? best.pct + "%" : "—"}</div>
        </div>
        <div class="stat-pill accent-indigo">
          <div class="stat-pill-label">Tổng câu hỏi</div>
          <div class="stat-pill-value">${totalQs}</div>
        </div>
      `;

      if (cSummary) cSummary.textContent = "";
      if (cFlash) cFlash.textContent = String(allCards.length);
      if (cQuiz) cQuiz.textContent = String(totalQs);
      if (cEssay) cEssay.textContent = "";

      if (state.tab !== "flashcard" && state.tab !== "quiz") {
        state.tab = "flashcard";
      }
      tabsBar.querySelectorAll(".tab-btn").forEach((btn) => {
        const t = btn.getAttribute("data-tab");
        const hidden = t === "summary" || t === "essay";
        btn.style.display = hidden ? "none" : "";
        btn.classList.toggle("active", t === state.tab);
        btn.setAttribute("aria-selected", t === state.tab ? "true" : "false");
      });
    } else {
      const ch = chapterMap.get(state.view);
      if (mobileActiveLabel) mobileActiveLabel.textContent = `Chương ${ch.number}`;
      const stats = getChapterStats(ch);
      eyebrow.textContent = `Chương ${ch.number} · ${ch.pageRange || ""}`;
      title.textContent = ch.title;
      meta.textContent = ch.subtitle || "";
      statsEl.innerHTML = `
        <div class="stat-pill accent-emerald">
          <div class="stat-pill-label">Flashcard thuộc</div>
          <div class="stat-pill-value">${stats.mastered}/${stats.totalCards}</div>
        </div>
        <div class="stat-pill accent-flame">
          <div class="stat-pill-label">Điểm cao nhất</div>
          <div class="stat-pill-value">${stats.best ? `${stats.best.correct}/${stats.best.total} (${stats.best.pct}%)` : "—"}</div>
        </div>
        <div class="stat-pill accent-indigo">
          <div class="stat-pill-label">Tiến độ chương</div>
          <div class="stat-pill-value">${stats.overallPct}%</div>
        </div>
      `;

      if (cSummary) cSummary.textContent = String((ch.sections?.length || 0) + (ch.comparisons?.length || 0));
      if (cFlash) cFlash.textContent = String(ch.flashcards?.length || 0);
      if (cQuiz) cQuiz.textContent = String(ch.questions?.length || 0);
      if (cEssay) cEssay.textContent = String(ch.essays?.length || 0);

      tabsBar.querySelectorAll(".tab-btn").forEach((btn) => {
        const t = btn.getAttribute("data-tab");
        btn.style.display = "";
        btn.classList.toggle("active", t === state.tab);
        btn.setAttribute("aria-selected", t === state.tab ? "true" : "false");
      });
    }
  }

  function renderSummaryTab(ch) {
    const sectionsHtml = ch.sections
      .map((sec, idx) => {
        const idxStr = String(idx + 1).padStart(2, "0");
        const bullets = sec.bullets.map((b) => `<li>${b}</li>`).join("");
        const diagramHtml = sec.diagram
          ? `
            <div class="diagram-box" aria-label="Sơ đồ minh họa giáo trình">
              <div class="diagram-top">${escapeHtml(sec.diagram.root)}</div>
              <div class="diagram-arrows" aria-hidden="true">↕ &nbsp; ↕ &nbsp; ↕</div>
              <div class="diagram-row">
                ${sec.diagram.children.map((n) => `<div class="diagram-node">${escapeHtml(n)}</div>`).join("")}
              </div>
            </div>
          `
          : "";
        return `
          <article class="card section-card">
            <div class="section-card-head">
              <div class="section-title-wrap">
                <span class="section-idx" aria-hidden="true">${idxStr}</span>
                <h3>${escapeHtml(sec.heading)}</h3>
              </div>
              ${sec.sourceRef ? `<span class="section-ref">${escapeHtml(sec.sourceRef)}</span>` : ""}
            </div>
            <ul class="bullet-list">${bullets}</ul>
            ${diagramHtml}
          </article>
        `;
      })
      .join("");

    const tablesHtml = (ch.comparisons || [])
      .map((tbl) => {
        const head = tbl.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("");
        const body = tbl.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
          .join("");
        return `
          <article class="card comparison-card">
            <div class="comparison-head">
              <h3>${escapeHtml(tbl.title)}</h3>
              ${tbl.note ? `<p>${escapeHtml(tbl.note)}</p>` : ""}
            </div>
            <div class="table-wrap">
              <table>
                <thead><tr>${head}</tr></thead>
                <tbody>${body}</tbody>
              </table>
            </div>
          </article>
        `;
      })
      .join("");

    const notesHtml =
      ch.sourceNotes && ch.sourceNotes.length
        ? `
          <aside class="note-box">
            <div class="note-box-head">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <h3>Ghi chú đối chiếu chỗ thiếu / mờ trong giáo trình gốc</h3>
            </div>
            <ul class="bullet-list">
              ${ch.sourceNotes.map((n) => `<li>${n}</li>`).join("")}
            </ul>
          </aside>
        `
        : "";

    return `
      <div class="stack">
        <div class="summary-grid">${sectionsHtml}</div>
        ${tablesHtml}
        ${notesHtml}
      </div>
    `;
  }

  function renderFlashcardTab() {
    const allInScope =
      state.view === "combined"
        ? getCombinedFlashcards()
        : chapterMap.get(state.view).flashcards.map((c) => ({ ...c, _chapterId: state.view }));
    const reviewCount = allInScope.filter((c) => getCardStatus(c._chapterId, c.id) === "review").length;
    const masteredCount = allInScope.filter((c) => getCardStatus(c._chapterId, c.id) === "mastered").length;
    const totalScope = allInScope.length || 1;
    const masteredPct = Math.round((masteredCount / totalScope) * 100);
    const reviewPct = Math.round((reviewCount / totalScope) * 100);

    const cards = getActiveFlashcards();
    if (state.fcIndex >= cards.length) state.fcIndex = 0;

    const toolbar = `
      <div class="toolbar">
        <div class="btn-group">
          <button type="button" class="btn-chip ${state.fcFilter === "all" ? "active" : ""}" id="fc-filter-all">
            Tất cả (${allInScope.length})
          </button>
          <button type="button" class="btn-chip ${state.fcFilter === "review" ? "active" : ""}" id="fc-filter-review">
            Cần ôn lại (${reviewCount})
          </button>
        </div>
        <div class="btn-group">
          <span style="font-size:0.85rem;color:var(--text-secondary);">
            Đã thuộc: <strong style="color:var(--success);">${masteredCount}</strong> · Cần ôn: <strong style="color:var(--warning);">${reviewCount}</strong>
          </span>
          <button type="button" class="btn" id="fc-shuffle">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="16 3 21 3 21 8"></polyline>
              <line x1="4" y1="20" x2="21" y2="3"></line>
              <polyline points="21 16 21 21 16 21"></polyline>
              <line x1="15" y1="15" x2="21" y2="21"></line>
              <line x1="4" y1="4" x2="9" y2="9"></line>
            </svg>
            <span>Trộn ngẫu nhiên</span>
          </button>
        </div>
      </div>
      <div class="fc-mastery-bar" aria-hidden="true" title="Tỷ lệ thuộc thẻ">
        <div class="fc-seg-mastered" style="width:${masteredPct}%"></div>
        <div class="fc-seg-review" style="width:${reviewPct}%"></div>
      </div>
    `;

    if (!cards.length) {
      return `
        <div class="fc-studio">
          ${toolbar}
          <div class="card empty-state">
            <p style="margin:0 0 14px;font-weight:700;font-size:1.02rem;">Hiện chưa có thẻ nào trong danh sách "Cần ôn lại".</p>
            <button type="button" class="btn btn-primary" id="fc-show-all-empty">Xem lại toàn bộ thẻ</button>
          </div>
        </div>
      `;
    }

    const card = cards[state.fcIndex];
    const status = getCardStatus(card._chapterId, card.id);
    const statusBadge =
      status === "mastered"
        ? `<span class="fc-status mastered">✓ Đã thuộc</span>`
        : status === "review"
        ? `<span class="fc-status review">↻ Cần ôn lại</span>`
        : `<span class="fc-status" style="color:var(--text-muted);background:var(--surface-muted);">Chưa đánh dấu</span>`;

    return `
      <div class="fc-studio">
        ${toolbar}
        <div class="flashcard-stage">
          <button type="button" class="flashcard ${state.fcFlipped ? "flipped" : ""}" id="fc-card" aria-label="Nhấn hoặc bấm phím Space để lật thẻ">
            <div class="flashcard-face flashcard-front">
              <div class="fc-top">
                <span class="fc-tag">${escapeHtml(card._chapterTitle || "")} · Thẻ ${state.fcIndex + 1}/${cards.length}</span>
                ${statusBadge}
              </div>
              <div class="fc-front-center">
                <div class="fc-front-kicker">Khái niệm / Học thuyết</div>
                <div class="fc-front-term">${escapeHtml(card.front)}</div>
              </div>
              <div class="fc-hint">
                <span>Nguồn: ${escapeHtml(card.sourceRef)}</span>
                <span>Nhấn chuột hoặc phím <span class="kbd">Space</span> để lật thẻ</span>
              </div>
            </div>

            <div class="flashcard-face flashcard-back">
              <div class="fc-top">
                <span class="fc-tag">${escapeHtml(card.sourceRef)}</span>
                ${statusBadge}
              </div>
              <div class="fc-back-body">
                <p class="fc-def"><strong>Định nghĩa:</strong> ${escapeHtml(card.definition)}</p>
                <div class="fc-example"><strong>Ví dụ doanh nghiệp:</strong> ${escapeHtml(card.example)}</div>
              </div>
              <div class="fc-hint">
                <span>${escapeHtml(card._chapterTitle || "")} · Thẻ ${state.fcIndex + 1}/${cards.length}</span>
                <span>Phím <span class="kbd">←</span> <span class="kbd">→</span> chuyển thẻ · <span class="kbd">Space</span> lật lại</span>
              </div>
            </div>
          </button>
        </div>

        <div class="fc-controls">
          <div class="btn-group">
            <button type="button" class="btn" id="fc-prev" ${state.fcIndex === 0 ? "disabled" : ""}>← Thẻ trước</button>
            <button type="button" class="btn" id="fc-next" ${state.fcIndex >= cards.length - 1 ? "disabled" : ""}>Thẻ sau →</button>
          </div>
          <div class="btn-group">
            <button type="button" class="btn btn-warning-outline ${status === "review" ? "selected" : ""}" id="fc-mark-review">
              ↻ Cần ôn lại
            </button>
            <button type="button" class="btn btn-success-outline ${status === "mastered" ? "selected" : ""}" id="fc-mark-mastered">
              ✓ Đã thuộc (+10 XP)
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderQuizTab() {
    if (state.quiz.activeKey !== state.view || !state.quiz.items.length) {
      initQuizForCurrentView({ shuffle: false });
    }
    const qState = state.quiz;
    const total = qState.items.length;
    const isCombined = state.view === "combined";
    const ch = !isCombined ? chapterMap.get(state.view) : null;

    const coverageHtml =
      ch && ch.coverage && ch.coverage.length
        ? `
          <details class="coverage-box">
            <summary>
              <span>Bảng kiểm tra độ phủ trắc nghiệm (${ch.coverage.length} mục giáo trình → ${ch.questions.length} câu hỏi)</span>
              <span class="section-ref">Nhấn để mở / đóng</span>
            </summary>
            <div class="table-wrap" style="margin-top:14px;">
              <table>
                <thead>
                  <tr>
                    <th style="width:58%;">Tên mục trong giáo trình</th>
                    <th>Các số thứ tự câu hỏi tương ứng</th>
                  </tr>
                </thead>
                <tbody>
                  ${ch.coverage
                    .map(
                      (row) => `
                      <tr>
                        <td>${escapeHtml(row.section)}</td>
                        <td class="q-pill-text">${escapeHtml(row.questions)}</td>
                      </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </details>
        `
        : "";

    const streakHot = qState.streak >= 2;
    const topBar = `
      <div class="quiz-hud-bar">
        <div class="btn-group">
          <span class="streak-pill ${streakHot ? "hot" : ""}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
            </svg>
            <span>Chuỗi đúng: ${qState.streak}</span>
          </span>
          <span style="font-size:0.86rem;color:var(--text-secondary);">
            ${qState.retryMode ? "<strong>Làm lại câu sai</strong> · " : ""}
            ${qState.shuffled ? "Đề đã trộn · " : ""}
            Đúng: <strong>${qState.correctCount}/${total}</strong>
          </span>
        </div>
        <div class="btn-group">
          <button type="button" class="btn" id="quiz-shuffle">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="16 3 21 3 21 8"></polyline>
              <line x1="4" y1="20" x2="21" y2="3"></line>
              <polyline points="21 16 21 21 16 21"></polyline>
              <line x1="15" y1="15" x2="21" y2="21"></line>
              <line x1="4" y1="4" x2="9" y2="9"></line>
            </svg>
            <span>Trộn ngẫu nhiên</span>
          </button>
          <button type="button" class="btn" id="quiz-restart">Làm lại từ đầu</button>
        </div>
      </div>
    `;

    if (qState.finished) {
      const pct = total ? Math.round((qState.correctCount / total) * 100) : 0;
      const best = progress.bestScores[state.view];
      const radius = 54;
      const circum = 2 * Math.PI * radius;
      const dashOffset = circum - (pct / 100) * circum;

      return `
        <div class="quiz-wrap">
          ${topBar}
          <div class="card quiz-card">
            <div class="quiz-result-hero">
              <div class="score-ring-wrap" aria-hidden="true">
                <svg width="132" height="132" viewBox="0 0 132 132">
                  <circle cx="66" cy="66" r="${radius}" fill="none" stroke="var(--surface-muted)" stroke-width="11"></circle>
                  <circle cx="66" cy="66" r="${radius}" fill="none" stroke="var(--primary)" stroke-width="11"
                    stroke-linecap="round"
                    stroke-dasharray="${circum.toFixed(1)}"
                    stroke-dashoffset="${dashOffset.toFixed(1)}"
                    transform="rotate(-90 66 66)"></circle>
                </svg>
                <div class="score-ring-label">
                  <span class="score-ring-pct">${pct}%</span>
                  <span class="score-ring-sub">${qState.correctCount}/${total} câu</span>
                </div>
              </div>

              <div style="flex:1;min-width:240px;">
                <div class="eyebrow">Hoàn thành lượt làm bài</div>
                <h3 style="margin:0 0 8px;font-family:var(--font-display);font-size:1.45rem;font-weight:800;">
                  ${pct >= 85 ? "Phong độ xuất sắc!" : pct >= 60 ? "Kết quả khá tốt, ôn thêm câu sai nhé!" : "Cần củng cố lại kiến thức trọng tâm!"}
                </h3>
                <p style="margin:0 0 18px;color:var(--text-secondary);font-size:0.93rem;">
                  Chuỗi đúng cao nhất lượt này: <strong>${qState.maxSessionStreak} câu</strong> · Điểm thưởng nhận được: <strong>+${qState.sessionXp} XP</strong>
                  ${!qState.retryMode && best ? ` · Kỷ lục đã lưu: <strong>${best.correct}/${best.total} (${best.pct}%)</strong>` : ""}
                </p>
                <div class="btn-group">
                  ${qState.wrongIds.length ? `<button type="button" class="btn btn-primary" id="quiz-retry-wrong">Làm lại câu sai (${qState.wrongIds.length} câu)</button>` : ""}
                  <button type="button" class="btn" id="quiz-finish-restart">Làm lại toàn bộ</button>
                </div>
              </div>
            </div>
          </div>
          ${coverageHtml}
        </div>
      `;
    }

    const item = qState.items[qState.index];
    const progressPct = Math.round(((qState.index + (qState.selected !== null ? 1 : 0)) / total) * 100);
    const answered = qState.selected !== null;
    const isCorrect = answered && qState.selected === item.answer;

    const optionsHtml = item.options
      .map((opt, idx) => {
        let cls = "option-btn";
        if (answered) {
          if (idx === item.answer) cls += " correct";
          else if (idx === qState.selected) cls += " wrong";
        }
        return `
          <button type="button" class="${cls}" data-opt-idx="${idx}" ${answered ? "disabled" : ""}>
            <span class="option-letter">${LETTERS[idx]}</span>
            <span class="option-text">${escapeHtml(opt)}</span>
          </button>
        `;
      })
      .join("");

    const feedbackHtml = answered
      ? `
        <div class="feedback-box ${isCorrect ? "correct" : "wrong"}">
          <div class="feedback-title">
            ${isCorrect ? `✓ Chính xác!${qState.streak >= 2 ? ` (Combo ${qState.streak} câu liên tiếp!)` : ""}` : `✕ Chưa đúng — Đáp án đúng là phương án ${LETTERS[item.answer]}.`}
          </div>
          <div>${escapeHtml(item.explanation)}</div>
          <span class="feedback-ref">Nguồn giáo trình: ${escapeHtml(item.sourceRef)}</span>
        </div>
      `
      : "";

    return `
      <div class="quiz-wrap">
        ${topBar}
        <div class="card quiz-card">
          <div class="quiz-progress-bar" aria-hidden="true">
            <div class="progress-fill" style="width:${progressPct}%"></div>
          </div>
          <div class="quiz-meta-row" style="margin-top:16px;">
            <span class="fc-tag">Câu ${qState.index + 1}/${total}${qState.shuffled ? "" : ` · Thứ tự gốc #${item._origNo}`}</span>
            <span class="section-ref">${escapeHtml(item._chapterTitle)}</span>
          </div>
          <p class="quiz-question">${escapeHtml(item.question)}</p>
          <div class="options-list">${optionsHtml}</div>
          ${feedbackHtml}
          <div class="quiz-footer">
            <span style="font-size:0.81rem;color:var(--text-muted);">
              ${answered ? `Nhấn <span class="kbd">Enter</span> hoặc nút bên phải để qua câu tiếp.` : `Mẹo: Bấm phím <span class="kbd">A</span> <span class="kbd">B</span> <span class="kbd">C</span> <span class="kbd">D</span> để chọn nhanh.`}
            </span>
            <button type="button" class="btn btn-primary" id="quiz-next" ${answered ? "" : "disabled"}>
              ${qState.index >= total - 1 ? "Hoàn thành & Xem điểm →" : "Câu tiếp theo →"}
            </button>
          </div>
        </div>
        ${coverageHtml}
      </div>
    `;
  }

  function renderEssayTab(ch) {
    const items = ch.essays || [];
    return `
      <div class="essay-list">
        ${items
          .map((item, idx) => {
            const key = `${ch.id}:${item.id}`;
            const isOpen = Boolean(state.essayOpen[key]);
            const isCase = (item.type || "").toLowerCase().includes("tình huống");
            return `
              <article class="card essay-card ${isCase ? "is-case" : ""}">
                <div class="fc-top">
                  <span class="fc-tag ${isCase ? "case-tag" : ""}">Câu ${idx + 1} · ${escapeHtml(item.type || "Tự luận")}</span>
                  <span class="section-ref">${escapeHtml(item.sourceRef)}</span>
                </div>
                <h3>${escapeHtml(item.question)}</h3>
                <div>
                  <button type="button" class="btn ${isOpen ? "btn-primary" : ""}" data-essay-key="${escapeHtml(key)}">
                    ${isOpen ? "Ẩn gợi ý dàn ý" : "Xem gợi ý dàn ý"}
                  </button>
                </div>
                ${
                  isOpen
                    ? `
                      <div class="essay-outline">
                        <div class="essay-outline-title">Gợi ý dàn ý triển khai theo giáo trình:</div>
                        <ol>${item.outline.map((p) => `<li>${p}</li>`).join("")}</ol>
                      </div>
                    `
                    : ""
                }
              </article>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderPanel() {
    const panel = document.getElementById("tab-panel");
    const ch = state.view === "combined" ? null : chapterMap.get(state.view);

    if (state.tab === "summary" && ch) {
      panel.innerHTML = renderSummaryTab(ch);
    } else if (state.tab === "flashcard") {
      panel.innerHTML = renderFlashcardTab();
      bindFlashcardEvents();
    } else if (state.tab === "quiz") {
      panel.innerHTML = renderQuizTab();
      bindQuizEvents();
    } else if (state.tab === "essay" && ch) {
      panel.innerHTML = renderEssayTab(ch);
      panel.querySelectorAll("[data-essay-key]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = btn.getAttribute("data-essay-key");
          state.essayOpen[k] = !state.essayOpen[k];
          renderPanel();
        });
      });
    }
  }

  function bindFlashcardEvents() {
    const cardEl = document.getElementById("fc-card");
    const prevBtn = document.getElementById("fc-prev");
    const nextBtn = document.getElementById("fc-next");
    const markReview = document.getElementById("fc-mark-review");
    const markMastered = document.getElementById("fc-mark-mastered");
    const filterAll = document.getElementById("fc-filter-all");
    const filterReview = document.getElementById("fc-filter-review");
    const showAllEmpty = document.getElementById("fc-show-all-empty");
    const shuffleBtn = document.getElementById("fc-shuffle");

    filterAll?.addEventListener("click", () => {
      state.fcFilter = "all";
      state.fcIndex = 0;
      state.fcFlipped = false;
      renderPanel();
    });
    filterReview?.addEventListener("click", () => {
      state.fcFilter = "review";
      state.fcIndex = 0;
      state.fcFlipped = false;
      renderPanel();
    });
    showAllEmpty?.addEventListener("click", () => {
      state.fcFilter = "all";
      state.fcIndex = 0;
      state.fcFlipped = false;
      renderPanel();
    });
    shuffleBtn?.addEventListener("click", () => {
      const sourceCards =
        state.view === "combined"
          ? getCombinedFlashcards()
          : chapterMap.get(state.view).flashcards.map((c) => ({ ...c, _chapterId: state.view }));
      state.fcOrder = shuffleArray(sourceCards.map((c) => `${c._chapterId}:${c.id}`));
      state.fcIndex = 0;
      state.fcFlipped = false;
      renderPanel();
    });

    const cards = getActiveFlashcards();
    if (!cards.length) return;
    const current = cards[state.fcIndex];

    cardEl?.addEventListener("click", () => {
      state.fcFlipped = !state.fcFlipped;
      cardEl.classList.toggle("flipped", state.fcFlipped);
    });
    prevBtn?.addEventListener("click", () => {
      if (state.fcIndex > 0) {
        state.fcIndex--;
        state.fcFlipped = false;
        renderPanel();
      }
    });
    nextBtn?.addEventListener("click", () => {
      if (state.fcIndex < cards.length - 1) {
        state.fcIndex++;
        state.fcFlipped = false;
        renderPanel();
      }
    });
    markReview?.addEventListener("click", () => {
      setCardStatus(current._chapterId, current.id, "review");
      renderAll();
    });
    markMastered?.addEventListener("click", () => {
      setCardStatus(current._chapterId, current.id, "mastered");
      renderAll();
    });
  }

  function handleQuizAnswer(idx) {
    const qState = state.quiz;
    if (qState.finished || qState.selected !== null) return;
    const item = qState.items[qState.index];
    if (!item || idx < 0 || idx >= item.options.length) return;

    qState.selected = idx;
    if (idx === item.answer) {
      qState.correctCount++;
      qState.streak++;
      if (qState.streak > qState.maxSessionStreak) {
        qState.maxSessionStreak = qState.streak;
      }
      if (qState.streak > (progress.bestStreak || 0)) {
        progress.bestStreak = qState.streak;
        saveProgress();
      }
      const bonus = qState.streak >= 3 ? 5 : 0;
      const earned = 15 + bonus;
      qState.sessionXp += earned;
      addXp(
        earned,
        bonus ? `+${earned} XP · Chuỗi ${qState.streak} câu liên tiếp!` : `+${earned} XP · Chính xác!`
      );
    } else {
      qState.streak = 0;
      qState.wrongIds.push(item._uid);
    }
    renderPanel();
  }

  function advanceQuiz() {
    const qState = state.quiz;
    if (qState.finished || qState.selected === null) return;
    if (qState.index >= qState.items.length - 1) {
      qState.finished = true;
      if (!qState.retryMode) {
        updateBestScore(state.view, qState.correctCount, qState.items.length);
      }
      renderAll();
    } else {
      qState.index++;
      qState.selected = null;
      renderPanel();
    }
  }

  function bindQuizEvents() {
    const shuffleBtn = document.getElementById("quiz-shuffle");
    const restartBtn = document.getElementById("quiz-restart");
    const finishRestartBtn = document.getElementById("quiz-finish-restart");
    const retryWrongBtn = document.getElementById("quiz-retry-wrong");
    const nextBtn = document.getElementById("quiz-next");

    shuffleBtn?.addEventListener("click", () => {
      initQuizForCurrentView({ shuffle: true });
      renderPanel();
    });
    restartBtn?.addEventListener("click", () => {
      initQuizForCurrentView({ shuffle: false });
      renderPanel();
    });
    finishRestartBtn?.addEventListener("click", () => {
      initQuizForCurrentView({ shuffle: false });
      renderPanel();
    });
    retryWrongBtn?.addEventListener("click", () => {
      initQuizForCurrentView({ retryIds: state.quiz.wrongIds, shuffle: true });
      renderPanel();
    });

    document.querySelectorAll("[data-opt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        handleQuizAnswer(Number(btn.getAttribute("data-opt-idx")));
      });
    });

    nextBtn?.addEventListener("click", advanceQuiz);
  }

  function renderAll() {
    renderSidebar();
    renderHeaderAndTabs();
    renderPanel();
  }

  // ---- Mobile Sidebar Drawer (tách ra trực tiếp dưới <body> trên mobile để tránh lỗi stacking context Safari iOS) ----
  const appShellEl = document.querySelector(".app-shell");
  const sidebarEl = document.getElementById("app-sidebar");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");
  const mobileMenuBtn = document.getElementById("btn-mobile-menu");
  const sidebarCloseBtn = document.getElementById("btn-sidebar-close");

  function syncSidebarMount() {
    if (!sidebarEl || !appShellEl) return;
    if (window.innerWidth < 768) {
      if (sidebarEl.parentElement !== document.body) {
        if (sidebarBackdrop && sidebarBackdrop.parentElement === document.body) {
          sidebarBackdrop.insertAdjacentElement("afterend", sidebarEl);
        } else {
          document.body.appendChild(sidebarEl);
        }
      }
    } else if (sidebarEl.parentElement !== appShellEl) {
      appShellEl.insertBefore(sidebarEl, appShellEl.firstChild);
    }
  }

  function openMobileSidebar() {
    syncSidebarMount();
    document.body.classList.add("sidebar-open");
    sidebarEl?.classList.add("open");
    sidebarBackdrop?.classList.add("open");
    mobileMenuBtn?.setAttribute("aria-expanded", "true");
  }

  function closeMobileSidebar() {
    sidebarEl?.classList.remove("open");
    sidebarBackdrop?.classList.remove("open");
    document.body.classList.remove("sidebar-open");
    mobileMenuBtn?.setAttribute("aria-expanded", "false");
  }

  mobileMenuBtn?.addEventListener("click", () => {
    if (sidebarEl?.classList.contains("open")) closeMobileSidebar();
    else openMobileSidebar();
  });
  sidebarCloseBtn?.addEventListener("click", closeMobileSidebar);
  sidebarBackdrop?.addEventListener("click", closeMobileSidebar);
  document.addEventListener(
    "touchmove",
    (e) => {
      if (!document.body.classList.contains("sidebar-open")) return;
      if (sidebarEl && sidebarEl.contains(e.target)) return;
      e.preventDefault();
    },
    { passive: false }
  );
  window.addEventListener("resize", () => {
    syncSidebarMount();
    if (window.innerWidth >= 768) closeMobileSidebar();
  });
  syncSidebarMount();

  // ---- Global Events ----

  document.getElementById("nav-combined").addEventListener("click", () => {
    if (state.view !== "combined") {
      state.view = "combined";
      state.tab = "flashcard";
      state.fcIndex = 0;
      state.fcFlipped = false;
      state.fcFilter = "all";
      state.fcOrder = null;
      initQuizForCurrentView({ shuffle: false });
      renderAll();
    }
    closeMobileSidebar();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.getAttribute("data-tab");
      if (targetTab && targetTab !== state.tab) {
        state.tab = targetTab;
        renderHeaderAndTabs();
        renderPanel();
      }
    });
  });

  document.getElementById("btn-theme-toggle")?.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    if (!confirm("Xóa toàn bộ trạng thái flashcard, điểm kỷ lục và XP đã lưu?")) return;
    progress = { flashcards: {}, bestScores: {}, xp: 0, bestStreak: 0 };
    saveProgress();
    initQuizForCurrentView({ shuffle: false });
    renderAll();
  });

  document.addEventListener("keydown", (e) => {
    if (e.code === "Escape" && sidebarEl?.classList.contains("open")) {
      closeMobileSidebar();
      return;
    }
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    if (state.tab === "flashcard") {
      if (e.code === "Space") {
        const cardEl = document.getElementById("fc-card");
        if (!cardEl) return;
        e.preventDefault();
        state.fcFlipped = !state.fcFlipped;
        cardEl.classList.toggle("flipped", state.fcFlipped);
      } else if (e.code === "ArrowRight") {
        const cards = getActiveFlashcards();
        if (state.fcIndex < cards.length - 1) {
          state.fcIndex++;
          state.fcFlipped = false;
          renderPanel();
        }
      } else if (e.code === "ArrowLeft") {
        if (state.fcIndex > 0) {
          state.fcIndex--;
          state.fcFlipped = false;
          renderPanel();
        }
      }
    } else if (state.tab === "quiz" && !state.quiz.finished) {
      if (state.quiz.selected === null) {
        const keyMap = { KeyA: 0, KeyB: 1, KeyC: 2, KeyD: 3, Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3 };
        if (Object.prototype.hasOwnProperty.call(keyMap, e.code)) {
          e.preventDefault();
          handleQuizAnswer(keyMap[e.code]);
        }
      } else if (e.code === "Enter") {
        e.preventDefault();
        advanceQuiz();
      }
    }
  });

  // Khởi chạy
  initTheme();
  initQuizForCurrentView({ shuffle: false });
  renderAll();
})();
