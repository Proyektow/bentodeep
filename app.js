(() => {
  const STORAGE_KEY = "bentodeep_state_v2";

  const defaultState = {
    theme: "dark",
    showStreak: true,
    autoAdvanceAudio: true,
    showIntro: true,
    activeTopic: "Todos",
    searchQuery: "",
    customBooks: [],
    stashes: [
      { id: "favoritos", name: "Favoritos" },
      { id: "aplicar", name: "Para aplicar hoy" },
      { id: "modelos", name: "Modelos Mentales" }
    ],
    savedIdeas: [],
    readIdeas: [],
    dailyStats: { date: todayStr(), count: 0 },
    masteredRecall: []
  };

  let state = loadState();
  let filteredBooks = [];
  let activeBookIndex = 0;
  let currentReader = { book: null, ideaIndex: 0 };
  let activeStashFilter = "all";
  let recallQueue = [];
  let recallIndex = 0;
  let ttsState = { speaking: false, rate: 1.0 };

  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("bentodeep_state_v1");
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      const merged = { ...structuredClone(defaultState), ...parsed };
      if (merged.dailyStats?.date !== todayStr()) {
        merged.dailyStats = { date: todayStr(), count: 0 };
      }
      return merged;
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateBadges();
  }

  function getAllBooks() {
    const extra = Array.isArray(window.BENTODEEP_EXTRA_BOOKS) ? window.BENTODEEP_EXTRA_BOOKS : [];
    return [...state.customBooks, ...DEFAULT_BOOKS, ...extra];
  }

  function escapeHtml(str = "") {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function showToast(msg) {
    const el = document.getElementById("toastEl");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2500);
  }

  /* ===================== EDITORIAL SVG COVER ART ===================== */
  function renderCoverArt(pattern = "arch", isMini = false) {
    const cls = isMini ? "" : 'class="book-art"';
    const shapes = {
      arch: `
        <path d="M40 280 V130 A60 60 0 0 1 160 130 V280" fill="none" stroke="white" stroke-width="2.2"/>
        <path d="M68 280 V142 A32 32 0 0 1 132 142 V280" fill="rgba(255,255,255,0.12)" stroke="white" stroke-width="1.4"/>
        <circle cx="100" cy="70" r="18" fill="rgba(255,255,255,0.2)"/>`,
      orbit: `
        <ellipse cx="105" cy="150" rx="82" ry="34" transform="rotate(-24 105 150)" fill="none" stroke="white" stroke-width="1.8"/>
        <ellipse cx="105" cy="150" rx="64" ry="86" transform="rotate(18 105 150)" fill="none" stroke="white" stroke-width="1.4"/>
        <circle cx="152" cy="112" r="11" fill="white"/>
        <circle cx="62" cy="186" r="6" fill="rgba(255,255,255,0.65)"/>`,
      bauhaus: `
        <rect x="24" y="136" width="76" height="76" fill="rgba(255,255,255,0.14)"/>
        <circle cx="136" cy="176" r="46" fill="none" stroke="white" stroke-width="2.4"/>
        <polygon points="100,66 168,144 32,144" fill="rgba(255,255,255,0.1)" stroke="white" stroke-width="1.5"/>`,
      waves: `
        <path d="M0 155 Q50 120 100 155 T200 155" fill="none" stroke="white" stroke-width="2"/>
        <path d="M0 185 Q50 150 100 185 T200 185" fill="none" stroke="white" stroke-width="1.6"/>
        <path d="M0 215 Q50 180 100 215 T200 215" fill="none" stroke="white" stroke-width="1.2"/>
        <path d="M0 245 Q50 210 100 245 T200 245" fill="none" stroke="white" stroke-width="1"/>`,
      prism: `
        <polygon points="100,60 176,220 24,220" fill="rgba(255,255,255,0.1)" stroke="white" stroke-width="2"/>
        <polygon points="100,104 148,204 52,204" fill="none" stroke="white" stroke-width="1.4"/>
        <line x1="100" y1="60" x2="100" y2="220" stroke="white" stroke-width="1"/>`,
      grid: `
        <path d="M36 60 V250 M78 60 V250 M120 60 V250 M162 60 V250 M20 100 H185 M20 142 H185 M20 184 H185 M20 226 H185" stroke="white" stroke-width="1"/>
        <rect x="78" y="142" width="42" height="42" fill="rgba(255,255,255,0.25)"/>
        <rect x="120" y="184" width="42" height="42" fill="rgba(255,255,255,0.14)"/>`,
      rays: `
        <line x1="100" y1="150" x2="100" y2="30" stroke="white" stroke-width="1.6"/>
        <line x1="100" y1="150" x2="185" y2="75" stroke="white" stroke-width="1.6"/>
        <line x1="100" y1="150" x2="195" y2="150" stroke="white" stroke-width="1.6"/>
        <line x1="100" y1="150" x2="175" y2="235" stroke="white" stroke-width="1.6"/>
        <line x1="100" y1="150" x2="25" y2="235" stroke="white" stroke-width="1.6"/>
        <line x1="100" y1="150" x2="15" y2="90" stroke="white" stroke-width="1.6"/>
        <circle cx="100" cy="150" r="22" fill="rgba(255,255,255,0.22)"/>`,
      topo: `
        <path d="M22 190 C40 130, 140 110, 178 165 C195 190, 155 245, 95 240 C40 236, 12 225, 22 190 Z" fill="none" stroke="white" stroke-width="1.8"/>
        <path d="M48 188 C62 150, 126 138, 150 172 C160 190, 134 220, 96 218 C64 216, 42 206, 48 188 Z" fill="rgba(255,255,255,0.12)" stroke="white" stroke-width="1.3"/>`,
      steps: `
        <path d="M24 240 H62 V204 H100 V168 H138 V132 H176" fill="none" stroke="white" stroke-width="2.4"/>
        <path d="M24 260 H82 V224 H120 V188 H158 V152 H186" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.4"/>`,
      rings: `
        <circle cx="100" cy="165" r="78" fill="none" stroke="white" stroke-width="1.4"/>
        <circle cx="100" cy="165" r="54" fill="none" stroke="white" stroke-width="1.8"/>
        <circle cx="100" cy="165" r="30" fill="rgba(255,255,255,0.18)" stroke="white" stroke-width="1.6"/>`
    };
    return `<svg ${cls} viewBox="0 0 200 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${shapes[pattern] || shapes.arch}</svg>`;
  }

  /* ===================== INTRO ANIMATION ===================== */
  function playIntro(force = false) {
    const splash = document.getElementById("introSplash");
    if (!splash) return;
    if (!state.showIntro && !force) {
      splash.classList.add("is-hidden");
      return;
    }
    splash.classList.remove("is-hidden", "is-playing");
    void splash.offsetWidth;
    splash.classList.add("is-playing");
    clearTimeout(splash._timer);
    splash._timer = setTimeout(() => splash.classList.add("is-hidden"), 2350);
  }

  /* ===================== THEME & SETTINGS ===================== */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.theme === "dark" ? "#0F1110" : "#F3F0E8");
  }

  function updateBadges() {
    document.getElementById("stashCountBadge").textContent = state.savedIdeas.length;
    const streakPill = document.getElementById("streakPill");
    streakPill.classList.toggle("hidden", !state.showStreak);
    document.getElementById("streakLabel").textContent = `${state.dailyStats.count} hoy`;
  }

  /* ===================== NAVIGATION ===================== */
  function switchView(viewName) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    document.getElementById(`view-${viewName}`)?.classList.add("active");
    document.querySelector(`.nav-btn[data-view="${viewName}"]`)?.classList.add("active");
    window.scrollTo({ top: 0, behavior: "instant" });

    if (viewName === "stashes") renderStashesView();
    if (viewName === "repaso") initRecallQueue();
    if (viewName === "crear") renderLibraryStats();
  }

  /* ===================== TOPICS & FILTERING ===================== */
  function renderTopics() {
    const rail = document.getElementById("topicsRail");
    rail.innerHTML = TOPICS.map(topic => `
      <button class="topic-pill ${state.activeTopic === topic ? "active" : ""}" data-topic="${escapeHtml(topic)}">
        ${escapeHtml(topic)}
      </button>
    `).join("");

    const select = document.getElementById("newBookTopic");
    if (select) {
      select.innerHTML = TOPICS.filter(t => t !== "Todos")
        .map(t => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`)
        .join("");
    }
  }

  function applyFilters(resetIndex = true) {
    const q = state.searchQuery.trim().toLowerCase();
    filteredBooks = getAllBooks().filter(book => {
      const matchTopic = state.activeTopic === "Todos" || book.topic === state.activeTopic;
      if (!matchTopic) return false;
      if (!q) return true;
      const inBook =
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.topic.toLowerCase().includes(q) ||
        book.summary.toLowerCase().includes(q);
      const inIdeas = book.ideas.some(
        i =>
          i.title.toLowerCase().includes(q) ||
          i.body.toLowerCase().includes(q) ||
          (i.dailyAction || "").toLowerCase().includes(q)
      );
      return inBook || inIdeas;
    });

    if (resetIndex || activeBookIndex >= filteredBooks.length) {
      activeBookIndex = 0;
    }

    renderBookshelf3D();
    renderInspector();
    renderCatalogGrid();
  }

  /* ===================== 3D VIRTUAL BOOKSTORE ===================== */
  function renderBookshelf3D() {
    const track = document.getElementById("shelfTrack");
    const counter = document.getElementById("stageCounter");
    const idxLabel = document.getElementById("carouselIndexLabel");

    if (filteredBooks.length === 0) {
      counter.textContent = "Sin coincidencias";
      idxLabel.textContent = "00 / 00";
      track.innerHTML = `<div style="display:grid;place-items:center;height:100%;color:var(--text-muted);text-align:center;padding:16px;">No hay libros para este filtro. Prueba otro tema o crea uno en Estudio.</div>`;
      return;
    }

    counter.textContent = `${filteredBooks.length} ${filteredBooks.length === 1 ? "volumen" : "volúmenes"}`;
    idxLabel.textContent = `${String(activeBookIndex + 1).padStart(2, "0")} / ${String(filteredBooks.length).padStart(2, "0")}`;

    const isMobile = window.innerWidth <= 768;
    const stepX = isMobile ? 142 : 182;

    track.innerHTML = filteredBooks.map((book, i) => {
      const offset = i - activeBookIndex;
      const abs = Math.abs(offset);
      const visible = abs <= 3;
      const translateX = offset * stepX;
      const translateZ = -abs * 135;
      const rotateY = offset === 0 ? 0 : (offset > 0 ? -34 : 34);
      const scale = offset === 0 ? 1.04 : Math.max(0.7, 0.88 - abs * 0.08);
      const opacity = visible ? Math.max(0.16, 1 - abs * 0.3) : 0;
      const zIndex = 30 - abs;
      const pointerEvents = visible ? "auto" : "none";

      return `
        <div
          class="book-3d ${offset === 0 ? "is-active" : ""}"
          data-index="${i}"
          style="
            transform: translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale});
            opacity: ${opacity};
            z-index: ${zIndex};
            pointer-events: ${pointerEvents};
          "
        >
          <div class="book-cover" style="--book-color: ${escapeHtml(book.accent)}">
            ${renderCoverArt(book.pattern)}
            <div>
              <div class="book-cover-top">
                <span>${escapeHtml(book.topic.split(" ")[0])}</span>
                <span>${escapeHtml(book.year)}</span>
              </div>
              <div class="book-cover-title">${escapeHtml(book.title)}</div>
              <div class="book-cover-rule"></div>
              <div class="book-cover-author">${escapeHtml(book.author)}</div>
            </div>
            <div class="book-cover-foot">
              <span>${book.ideas.length} IDEAS</span>
              <span>${escapeHtml(book.readTime || "5 min")}</span>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  function stepCarousel(delta) {
    if (filteredBooks.length === 0) return;
    activeBookIndex = (activeBookIndex + delta + filteredBooks.length) % filteredBooks.length;
    renderBookshelf3D();
    renderInspector();
    renderCatalogGrid();
  }

  function renderInspector() {
    const container = document.getElementById("bookInspector");
    const book = filteredBooks[activeBookIndex];
    if (!book) {
      container.innerHTML = "";
      return;
    }

    const readCount = book.ideas.filter(i => state.readIdeas.includes(`${book.id}::${i.id}`)).length;
    const firstIdea = book.ideas[0];

    container.innerHTML = `
      <div class="inspector-main">
        <div class="inspector-badges">
          <span class="tag-chip accent">${escapeHtml(book.topic)}</span>
          <span class="tag-chip">${escapeHtml(book.year)}</span>
          <span class="tag-chip">${book.ideas.length} ideas · ${escapeHtml(book.readTime || "5 min")}</span>
          <span class="tag-chip">Leídas: ${readCount}/${book.ideas.length}</span>
        </div>
        <h3 class="inspector-title">${escapeHtml(book.title)}</h3>
        <div class="muted-meta">por ${escapeHtml(book.author)}</div>
        <p class="inspector-summary">${escapeHtml(book.summary)}</p>
        <div class="inspector-actions">
          <button class="btn-primary" id="openActiveBookBtn">Leer libro</button>
          <button class="btn-secondary" id="listenActiveBookBtn">Escuchar resumen</button>
        </div>
      </div>
      <div class="inspector-preview">
        <div>
          <span class="eyebrow">AVANCE · IDEA 01</span>
          <p class="preview-quote">${escapeHtml(firstIdea ? firstIdea.title : "")}</p>
        </div>
        <p class="muted-meta">${escapeHtml(firstIdea ? firstIdea.body.replaceAll("\n", " ").slice(0, 155) + "..." : "")}</p>
      </div>
    `;

    document.getElementById("openActiveBookBtn").addEventListener("click", () => openReader(book, 0, false));
    document.getElementById("listenActiveBookBtn").addEventListener("click", () => openReader(book, 0, true));
  }

  function renderCatalogGrid() {
    const grid = document.getElementById("catalogGrid");
    grid.innerHTML = filteredBooks.map((book, idx) => `
      <article class="catalog-item ${idx === activeBookIndex ? "is-selected" : ""}" data-catalog-idx="${idx}">
        <div class="mini-spine" style="--book-color: ${escapeHtml(book.accent)}">
          ${renderCoverArt(book.pattern, true)}
        </div>
        <div class="catalog-info">
          <div class="catalog-title">${escapeHtml(book.title)}</div>
          <div class="catalog-author">${escapeHtml(book.author)} · ${escapeHtml(book.year)}</div>
          <div class="catalog-topic">${escapeHtml(book.topic)}</div>
        </div>
      </article>
    `).join("");
  }

  /* ===================== BOOK READER & AUDIO TTS ===================== */
  function openReader(book, ideaIndex = 0, autoplayAudio = false) {
    currentReader = { book, ideaIndex };
    const modal = document.getElementById("readerModal");
    document.getElementById("readerTopic").textContent = book.topic;
    document.getElementById("readerBookTitle").textContent = book.title;
    document.getElementById("readerBookAuthor").textContent = `${book.author} (${book.year})`;

    const stashSelect = document.getElementById("readerStashSelect");
    stashSelect.innerHTML = state.stashes
      .map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)}</option>`)
      .join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    renderReaderIdea("next");

    if (autoplayAudio) {
      setTimeout(() => toggleTTS(true), 250);
    }
  }

  function closeReader() {
    stopTTS();
    const modal = document.getElementById("readerModal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    renderInspector();
  }

  function renderReaderIdea(direction = "next") {
    const { book, ideaIndex } = currentReader;
    const idea = book.ideas[ideaIndex];
    if (!idea) return;

    const key = `${book.id}::${idea.id}`;
    if (!state.readIdeas.includes(key)) {
      state.readIdeas.push(key);
      state.dailyStats.count += 1;
      saveState();
    }

    document.getElementById("readerCardCounter").textContent = `${ideaIndex + 1} / ${book.ideas.length}`;
    document.getElementById("readerProgressFill").style.width = `${((ideaIndex + 1) / book.ideas.length) * 100}%`;

    const bodyEl = document.getElementById("readerBody");
    bodyEl.scrollTop = 0;

    const card = document.getElementById("ideaCardEl");
    card.classList.remove("slide-prev");
    void card.offsetWidth;
    if (direction === "prev") card.classList.add("slide-prev");

    const paragraphs = idea.body
      .split(/\n+/)
      .map(p => p.trim())
      .filter(Boolean)
      .map(p => `<p>${escapeHtml(p)}</p>`)
      .join("");

    card.innerHTML = `
      <span class="idea-index">IDEA ${String(ideaIndex + 1).padStart(2, "0")} DE ${String(book.ideas.length).padStart(2, "0")}</span>
      <h3 class="idea-title">${escapeHtml(idea.title)}</h3>
      <div class="idea-paragraphs">${paragraphs}</div>
      ${idea.dailyAction ? `
        <div class="daily-box">
          <span class="daily-box-label">EN TU DÍA A DÍA</span>
          <p>${escapeHtml(idea.dailyAction)}</p>
        </div>
      ` : ""}
      ${idea.bullets?.length ? `
        <ul class="idea-bullets">
          ${idea.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join("")}
        </ul>
      ` : ""}
    `;

    const isSaved = state.savedIdeas.some(s => s.bookId === book.id && s.ideaId === idea.id);
    document.getElementById("saveIdeaBtn").textContent = isSaved ? "Guardada" : "Guardar";
    document.getElementById("prevIdeaBtn").disabled = ideaIndex === 0;
  }

  function stepReader(delta) {
    const { book, ideaIndex } = currentReader;
    const nextIdx = ideaIndex + delta;
    stopTTS();
    if (nextIdx < 0) return;
    if (nextIdx >= book.ideas.length) {
      showToast(`Completaste "${book.title}"`);
      closeReader();
      return;
    }
    currentReader.ideaIndex = nextIdx;
    renderReaderIdea(delta < 0 ? "prev" : "next");
  }

  function stopTTS() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    ttsState.speaking = false;
    updateTTSIcon();
  }

  function updateTTSIcon() {
    const icon = document.getElementById("ttsPlayIcon");
    if (!icon) return;
    icon.innerHTML = ttsState.speaking
      ? `<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>`
      : `<polygon points="5 3 19 12 5 21 5 3"/>`;
  }

  function toggleTTS(forceStart = false) {
    if (!("speechSynthesis" in window)) {
      showToast("Tu navegador no soporta síntesis de voz.");
      return;
    }
    if (ttsState.speaking && !forceStart) {
      stopTTS();
      return;
    }
    stopTTS();
    const { book, ideaIndex } = currentReader;
    const idea = book.ideas[ideaIndex];
    if (!idea) return;

    const text = `${idea.title}. ${idea.body}. ${idea.dailyAction ? "En tu día a día: " + idea.dailyAction : ""}`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "es-ES";
    utter.rate = ttsState.rate;
    utter.onend = () => {
      ttsState.speaking = false;
      updateTTSIcon();
      if (state.autoAdvanceAudio && currentReader.ideaIndex < currentReader.book.ideas.length - 1) {
        currentReader.ideaIndex += 1;
        renderReaderIdea("next");
        toggleTTS(true);
      }
    };
    ttsState.speaking = true;
    updateTTSIcon();
    window.speechSynthesis.speak(utter);
  }

  function formatIdeaMarkdown(book, idea) {
    const bullets = (idea.bullets || []).map(b => `- ${b}`).join("\n");
    const daily = idea.dailyAction ? `\n**En tu día a día:** ${idea.dailyAction}\n` : "";
    return `### ${idea.title}\n> **Fuente:** ${book.title} — ${book.author} (${book.year}) · *${book.topic}*\n\n${idea.body}\n${daily}\n${bullets}\n`;
  }

  /* ===================== STASHES VIEW ===================== */
  function renderStashesView() {
    const listEl = document.getElementById("stashList");
    const allCount = state.savedIdeas.length;

    listEl.innerHTML = `
      <button class="stash-item ${activeStashFilter === "all" ? "active" : ""}" data-stash="all">
        <span>Todas las ideas</span>
        <span class="mono-counter">${allCount}</span>
      </button>
      ${state.stashes.map(st => {
        const count = state.savedIdeas.filter(i => i.stashId === st.id).length;
        return `
          <button class="stash-item ${activeStashFilter === st.id ? "active" : ""}" data-stash="${escapeHtml(st.id)}">
            <span>${escapeHtml(st.name)}</span>
            <span class="mono-counter">${count}</span>
          </button>
        `;
      }).join("")}
    `;

    const items = activeStashFilter === "all"
      ? state.savedIdeas
      : state.savedIdeas.filter(i => i.stashId === activeStashFilter);

    const activeObj = state.stashes.find(s => s.id === activeStashFilter);
    document.getElementById("activeStashTitle").textContent =
      activeStashFilter === "all" ? "Todas las ideas guardadas" : activeObj?.name || "Stash";
    document.getElementById("activeStashCount").textContent = `${items.length} ideas`;

    const grid = document.getElementById("savedIdeasGrid");
    if (items.length === 0) {
      grid.innerHTML = `<p class="muted-meta">Aún no has guardado ideas aquí. Abre cualquier libro y pulsa "Guardar".</p>`;
      return;
    }

    const allBooks = getAllBooks();
    grid.innerHTML = items.map(entry => {
      const book = allBooks.find(b => b.id === entry.bookId);
      const idea = book?.ideas.find(i => i.id === entry.ideaId);
      if (!book || !idea) return "";
      return `
        <article class="saved-card">
          <span class="saved-card-source">${escapeHtml(book.title)} · ${escapeHtml(book.author)}</span>
          <h3>${escapeHtml(idea.title)}</h3>
          <p>${escapeHtml(idea.body.split("\n")[0])}</p>
          <div class="saved-card-foot">
            <button class="btn-ghost-sm" data-copy-saved="${escapeHtml(book.id)}::${escapeHtml(idea.id)}">Copiar MD</button>
            <button class="btn-ghost-sm danger-text" data-del-saved="${escapeHtml(book.id)}::${escapeHtml(idea.id)}">Quitar</button>
          </div>
        </article>
      `;
    }).join("");
  }

  /* ===================== ACTIVE RECALL VIEW ===================== */
  function initRecallQueue() {
    const source = document.getElementById("recallSourceSelect").value;
    const allBooks = getAllBooks();
    const list = [];

    if (source === "stashes") {
      state.savedIdeas.forEach(entry => {
        const book = allBooks.find(b => b.id === entry.bookId);
        const idea = book?.ideas.find(i => i.id === entry.ideaId);
        if (book && idea) list.push({ book, idea });
      });
    } else {
      allBooks.forEach(book => {
        book.ideas.forEach(idea => list.push({ book, idea }));
      });
    }

    recallQueue = list.sort(() => Math.random() - 0.5);
    recallIndex = 0;
    renderRecallCard();
  }

  function renderRecallCard() {
    const card = document.getElementById("flashcardEl");
    card.classList.remove("is-flipped");

    if (recallQueue.length === 0) {
      document.getElementById("recallProgress").textContent = "0 / 0";
      document.getElementById("fcFrontMeta").textContent = "SIN TARJETAS";
      document.getElementById("fcQuestion").textContent = "Guarda ideas en tus Stashes o cambia la fuente a 'Todos los libros'.";
      return;
    }

    const { book, idea } = recallQueue[recallIndex];
    document.getElementById("recallProgress").textContent = `${recallIndex + 1} / ${recallQueue.length}`;
    document.getElementById("fcFrontMeta").textContent = `${book.topic.toUpperCase()} · ${book.title}`;
    document.getElementById("fcQuestion").textContent = idea.question || `¿Cuál es la clave práctica de "${idea.title}"?`;
    document.getElementById("fcBackMeta").textContent = `${book.author} (${book.year})`;
    document.getElementById("fcAnswerTitle").textContent = idea.title;
    document.getElementById("fcAnswerBody").textContent = idea.dailyAction || idea.body.split("\n")[0];
    document.getElementById("fcAnswerBullets").innerHTML = (idea.bullets || [])
      .map(b => `<li>${escapeHtml(b)}</li>`)
      .join("");
  }

  function nextRecallCard(mastered) {
    if (recallQueue.length === 0) return;
    const current = recallQueue[recallIndex];
    if (mastered) {
      const key = `${current.book.id}::${current.idea.id}`;
      if (!state.masteredRecall.includes(key)) {
        state.masteredRecall.push(key);
        saveState();
      }
      showToast("Marcada como dominada");
    }
    recallIndex = (recallIndex + 1) % recallQueue.length;
    renderRecallCard();
  }

  /* ===================== STUDIO & BACKUP ===================== */
  function renderLibraryStats() {
    const books = getAllBooks();
    const totalIdeas = books.reduce((acc, b) => acc + b.ideas.length, 0);
    document.getElementById("libraryStatsGrid").innerHTML = `
      <div class="stat-box"><div class="stat-val">${books.length}</div><div class="stat-lbl">Libros en biblioteca</div></div>
      <div class="stat-box"><div class="stat-val">${totalIdeas}</div><div class="stat-lbl">Ideas totales</div></div>
      <div class="stat-box"><div class="stat-val">${state.readIdeas.length}</div><div class="stat-lbl">Ideas leídas</div></div>
      <div class="stat-box"><div class="stat-val">${state.masteredRecall.length}</div><div class="stat-lbl">Dominadas en repaso</div></div>
    `;
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  /* ===================== EVENTS ===================== */
  function bindEvents() {
    // Intro skip
    const splash = document.getElementById("introSplash");
    splash.addEventListener("click", () => splash.classList.add("is-hidden"));

    // Navegación
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Tema
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });

    // Ajustes
    document.getElementById("settingsBtn").addEventListener("click", () => {
      document.getElementById("toggleStreakCheck").checked = state.showStreak;
      document.getElementById("toggleAutoAdvanceCheck").checked = state.autoAdvanceAudio;
      document.getElementById("toggleIntroCheck").checked = state.showIntro;
      document.getElementById("settingsModal").classList.add("open");
    });
    document.getElementById("closeSettingsBtn").addEventListener("click", () => {
      document.getElementById("settingsModal").classList.remove("open");
    });
    document.getElementById("toggleStreakCheck").addEventListener("change", e => {
      state.showStreak = e.target.checked;
      saveState();
    });
    document.getElementById("toggleAutoAdvanceCheck").addEventListener("change", e => {
      state.autoAdvanceAudio = e.target.checked;
      saveState();
    });
    document.getElementById("toggleIntroCheck").addEventListener("change", e => {
      state.showIntro = e.target.checked;
      saveState();
    });
    document.getElementById("replayIntroBtn").addEventListener("click", () => {
      document.getElementById("settingsModal").classList.remove("open");
      playIntro(true);
    });

    // Búsqueda y temas
    document.getElementById("searchInput").addEventListener("input", e => {
      state.searchQuery = e.target.value;
      applyFilters(true);
    });
    document.getElementById("topicsRail").addEventListener("click", e => {
      const pill = e.target.closest(".topic-pill");
      if (!pill) return;
      state.activeTopic = pill.dataset.topic;
      renderTopics();
      applyFilters(true);
    });

    // Carrusel 3D
    document.getElementById("prevBookBtn").addEventListener("click", () => stepCarousel(-1));
    document.getElementById("nextBookBtn").addEventListener("click", () => stepCarousel(1));

    document.getElementById("shelfTrack").addEventListener("click", e => {
      const card = e.target.closest(".book-3d");
      if (!card) return;
      const idx = Number(card.dataset.index);
      if (idx === activeBookIndex) {
        openReader(filteredBooks[idx], 0, false);
      } else {
        activeBookIndex = idx;
        renderBookshelf3D();
        renderInspector();
        renderCatalogGrid();
      }
    });

    const viewport = document.getElementById("shelfViewport");
    let wheelLock = false;
    viewport.addEventListener("wheel", e => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
        e.preventDefault();
        if (wheelLock) return;
        wheelLock = true;
        stepCarousel((e.deltaX || e.deltaY) > 0 ? 1 : -1);
        setTimeout(() => (wheelLock = false), 250);
      }
    }, { passive: false });

    let shelfTouchX = 0;
    viewport.addEventListener("touchstart", e => (shelfTouchX = e.changedTouches[0].clientX), { passive: true });
    viewport.addEventListener("touchend", e => {
      const diff = e.changedTouches[0].clientX - shelfTouchX;
      if (Math.abs(diff) > 36) stepCarousel(diff < 0 ? 1 : -1);
    }, { passive: true });

    // Swipe dentro del lector móvil
    const readerBody = document.getElementById("readerBody");
    let readerTouchX = 0;
    let readerTouchY = 0;
    readerBody.addEventListener("touchstart", e => {
      readerTouchX = e.changedTouches[0].clientX;
      readerTouchY = e.changedTouches[0].clientY;
    }, { passive: true });
    readerBody.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - readerTouchX;
      const dy = e.changedTouches[0].clientY - readerTouchY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        stepReader(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    // Catálogo grid
    document.getElementById("catalogGrid").addEventListener("click", e => {
      const item = e.target.closest(".catalog-item");
      if (!item) return;
      const idx = Number(item.dataset.catalogIdx);
      if (idx === activeBookIndex) {
        openReader(filteredBooks[idx], 0, false);
      } else {
        activeBookIndex = idx;
        renderBookshelf3D();
        renderInspector();
        renderCatalogGrid();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    // Lector modal
    document.getElementById("closeReaderBtn").addEventListener("click", closeReader);
    document.getElementById("prevIdeaBtn").addEventListener("click", () => stepReader(-1));
    document.getElementById("nextIdeaBtn").addEventListener("click", () => stepReader(1));
    document.getElementById("ttsPlayBtn").addEventListener("click", () => toggleTTS());
    document.getElementById("ttsSpeedBtn").addEventListener("click", e => {
      const speeds = [1.0, 1.25, 1.5, 0.85];
      ttsState.rate = speeds[(speeds.indexOf(ttsState.rate) + 1) % speeds.length];
      e.target.textContent = `${ttsState.rate}x`;
      if (ttsState.speaking) toggleTTS(true);
    });

    document.getElementById("saveIdeaBtn").addEventListener("click", () => {
      const { book, ideaIndex } = currentReader;
      const idea = book.ideas[ideaIndex];
      const stashId = document.getElementById("readerStashSelect").value;
      const existsIdx = state.savedIdeas.findIndex(s => s.bookId === book.id && s.ideaId === idea.id);
      if (existsIdx >= 0) {
        state.savedIdeas[existsIdx].stashId = stashId;
        showToast("Idea movida de Stash");
      } else {
        state.savedIdeas.unshift({ bookId: book.id, ideaId: idea.id, stashId, savedAt: Date.now() });
        showToast("Guardada en tu Stash");
      }
      saveState();
      renderReaderIdea("next");
    });

    document.getElementById("copyMdBtn").addEventListener("click", async () => {
      const { book, ideaIndex } = currentReader;
      await navigator.clipboard.writeText(formatIdeaMarkdown(book, book.ideas[ideaIndex]));
      showToast("Copiado en Markdown");
    });

    // Stashes
    document.getElementById("stashList").addEventListener("click", e => {
      const btn = e.target.closest(".stash-item");
      if (!btn) return;
      activeStashFilter = btn.dataset.stash;
      renderStashesView();
    });

    document.getElementById("newStashBtn").addEventListener("click", () => {
      const name = prompt("Nombre de la nueva colección:");
      if (!name || !name.trim()) return;
      state.stashes.push({ id: "st-" + Date.now(), name: name.trim() });
      saveState();
      renderStashesView();
      showToast("Colección creada");
    });

    document.getElementById("savedIdeasGrid").addEventListener("click", async e => {
      const copyBtn = e.target.closest("[data-copy-saved]");
      if (copyBtn) {
        const [bookId, ideaId] = copyBtn.dataset.copySaved.split("::");
        const book = getAllBooks().find(b => b.id === bookId);
        const idea = book?.ideas.find(i => i.id === ideaId);
        if (book && idea) {
          await navigator.clipboard.writeText(formatIdeaMarkdown(book, idea));
          showToast("Markdown copiado");
        }
      }
      const delBtn = e.target.closest("[data-del-saved]");
      if (delBtn) {
        const [bookId, ideaId] = delBtn.dataset.delSaved.split("::");
        state.savedIdeas = state.savedIdeas.filter(s => !(s.bookId === bookId && s.ideaId === ideaId));
        saveState();
        renderStashesView();
      }
    });

    document.getElementById("exportStashesMdBtn").addEventListener("click", () => {
      const allBooks = getAllBooks();
      const blocks = state.savedIdeas.map(entry => {
        const book = allBooks.find(b => b.id === entry.bookId);
        const idea = book?.ideas.find(i => i.id === entry.ideaId);
        return book && idea ? formatIdeaMarkdown(book, idea) : "";
      }).filter(Boolean);
      if (!blocks.length) {
        showToast("No tienes ideas guardadas");
        return;
      }
      downloadFile(`bentodeep-stashes-${todayStr()}.md`, `# Mis Stashes — BentoDeep\n\n${blocks.join("\n---\n\n")}`, "text/markdown");
      showToast("Exportado en Markdown");
    });

    // Repaso Activo
    document.getElementById("recallSourceSelect").addEventListener("change", initRecallQueue);
    document.getElementById("flashcardEl").addEventListener("click", e => {
      e.currentTarget.classList.toggle("is-flipped");
    });
    document.getElementById("recallAgainBtn").addEventListener("click", () => nextRecallCard(false));
    document.getElementById("recallMasteredBtn").addEventListener("click", () => nextRecallCard(true));

    // Crear libro propio
    document.getElementById("createBookForm").addEventListener("submit", e => {
      e.preventDefault();
      const bullets = document.getElementById("newIdeaBullets").value
        .split("\n")
        .map(l => l.trim())
        .filter(Boolean);

      const newBook = {
        id: "custom-" + Date.now(),
        title: document.getElementById("newBookTitle").value.trim(),
        author: document.getElementById("newBookAuthor").value.trim(),
        year: Number(document.getElementById("newBookYear").value) || 2026,
        topic: document.getElementById("newBookTopic").value,
        accent: document.getElementById("newBookAccent").value,
        pattern: document.getElementById("newBookPattern").value,
        readTime: "4 min",
        summary: document.getElementById("newBookSummary").value.trim(),
        ideas: [
          {
            id: "idea-" + Date.now(),
            title: document.getElementById("newIdeaTitle").value.trim(),
            body: document.getElementById("newIdeaBody").value.trim(),
            dailyAction: document.getElementById("newIdeaDaily").value.trim(),
            bullets,
            question: document.getElementById("newIdeaQuestion").value.trim()
          }
        ]
      };

      state.customBooks.unshift(newBook);
      saveState();
      e.target.reset();
      state.activeTopic = "Todos";
      renderTopics();
      applyFilters(true);
      switchView("libreria");
      showToast("Libro añadido a tu librería");
    });

    // Backup JSON
    document.getElementById("exportJsonBtn").addEventListener("click", () => {
      downloadFile(`bentodeep-backup-${todayStr()}.json`, JSON.stringify(state, null, 2), "application/json");
      showToast("Copia JSON descargada");
    });

    document.getElementById("importJsonInput").addEventListener("change", e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = { ...structuredClone(defaultState), ...parsed };
          saveState();
          applyTheme();
          renderTopics();
          applyFilters(true);
          renderLibraryStats();
          showToast("Respaldo importado");
        } catch {
          showToast("Archivo JSON no válido");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("resetDataBtn").addEventListener("click", () => {
      if (!confirm("¿Restablecer todos tus Stashes y libros personalizados?")) return;
      state = structuredClone(defaultState);
      saveState();
      applyTheme();
      renderTopics();
      applyFilters(true);
      renderLibraryStats();
      showToast("Datos restablecidos");
    });

    // Recalcular espaciado 3D al rotar móvil
    window.addEventListener("resize", () => renderBookshelf3D());

    // Atajos de teclado
    document.addEventListener("keydown", e => {
      const readerOpen = document.getElementById("readerModal").classList.contains("open");
      if (e.key === "Escape") {
        if (readerOpen) closeReader();
        document.getElementById("settingsModal").classList.remove("open");
        return;
      }
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;

      if (e.key === "/") {
        e.preventDefault();
        switchView("libreria");
        document.getElementById("searchInput").focus();
        return;
      }
      if (readerOpen) {
        if (e.key === "ArrowRight") stepReader(1);
        if (e.key === "ArrowLeft") stepReader(-1);
        return;
      }
      if (document.getElementById("view-libreria").classList.contains("active")) {
        if (e.key === "ArrowRight") stepCarousel(1);
        if (e.key === "ArrowLeft") stepCarousel(-1);
        if (e.key === "Enter" && filteredBooks[activeBookIndex]) {
          openReader(filteredBooks[activeBookIndex], 0, false);
        }
      }
      if (document.getElementById("view-repaso").classList.contains("active") && e.code === "Space") {
        e.preventDefault();
        document.getElementById("flashcardEl").classList.toggle("is-flipped");
      }
    });
  }

  /* ===================== PWA SERVICE WORKER ===================== */
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  /* ===================== INIT ===================== */
  applyTheme();
  updateBadges();
  renderTopics();
  applyFilters(true);
  bindEvents();
  playIntro(false);
})();
