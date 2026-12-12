(() => {
  const PREFS_KEY = "bentodeep_bookmode_v1";
  const HL_KEY = "bentodeep_highlights_v1";

  const defaultPrefs = {
    paper: "graphite", // graphite | paper | sepia | oled
    font: "serif",     // serif | sans
    size: 17
  };

  let prefs = loadJson(PREFS_KEY, defaultPrefs);
  let highlights = loadJson(HL_KEY, {});
  let lastPageNum = 1;
  let isDecorating = false;
  let tapTimer = null;

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? { ...fallback, ...JSON.parse(raw) } : structuredClone(fallback);
    } catch {
      return structuredClone(fallback);
    }
  }

  function savePrefs() {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  }

  function saveHighlights() {
    localStorage.setItem(HL_KEY, JSON.stringify(highlights));
  }

  function haptic(ms = 8) {
    if (navigator.vibrate) navigator.vibrate(ms);
  }

  function showMiniToast(msg) {
    const el = document.getElementById("toastEl");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function getCurrentPageKey() {
    const bookTitle = document.getElementById("readerBookTitle")?.textContent?.trim() || "book";
    const ideaTitle = document.querySelector("#ideaCardEl .idea-title")?.textContent?.trim() || "idea";
    return `${bookTitle}::${ideaTitle}`;
  }

  function parsePageNumbers() {
    const txt = document.getElementById("readerCardCounter")?.textContent || "1 / 1";
    const parts = txt.split("/").map(n => parseInt(n.trim(), 10));
    return {
      current: Number.isFinite(parts[0]) ? parts[0] : 1,
      total: Number.isFinite(parts[1]) ? parts[1] : 1
    };
  }

  function applyPrefs() {
    const shell = document.querySelector("#readerModal .reader-shell");
    if (!shell) return;
    shell.setAttribute("data-paper", prefs.paper);
    shell.setAttribute("data-font", prefs.font);
    shell.style.setProperty("--bm-size", `${prefs.size}px`);

    document.querySelectorAll("[data-set-paper]").forEach(b => {
      b.classList.toggle("active", b.dataset.setPaper === prefs.paper);
    });
    document.querySelectorAll("[data-set-font]").forEach(b => {
      b.classList.toggle("active", b.dataset.setFont === prefs.font);
    });
    const sizeLbl = document.getElementById("aaSizeLabel");
    if (sizeLbl) sizeLbl.textContent = `${prefs.size}px`;
  }

  function buildControls() {
    const controls = document.querySelector("#readerModal .reader-controls");
    const shell = document.querySelector("#readerModal .reader-shell");
    if (!controls || !shell || document.getElementById("bookAaBtn")) return;

    // Botón Aa en la barra superior del lector
    const aaBtn = document.createElement("button");
    aaBtn.id = "bookAaBtn";
    aaBtn.className = "icon-btn book-aa-btn";
    aaBtn.title = "Apariencia de lectura (Papel y letra)";
    aaBtn.textContent = "Aa";
    const closeBtn = document.getElementById("closeReaderBtn");
    controls.insertBefore(aaBtn, closeBtn);

    // Panel flotante de apariencia
    const panel = document.createElement("div");
    panel.id = "bookAaPanel";
    panel.className = "book-aa-panel";
    panel.innerHTML = `
      <div class="aa-group">
        <span class="aa-label">Papel</span>
        <div class="aa-paper-row">
          <button class="paper-swatch" data-set-paper="graphite">Grafito</button>
          <button class="paper-swatch" data-set-paper="paper">Papel</button>
          <button class="paper-swatch" data-set-paper="sepia">Sepia</button>
          <button class="paper-swatch" data-set-paper="oled">OLED</button>
        </div>
      </div>
      <div class="aa-group">
        <span class="aa-label">Tipografía</span>
        <div class="aa-row">
          <button class="aa-chip" data-set-font="serif" style="font-family:var(--font-serif)">Editorial Serif</button>
          <button class="aa-chip" data-set-font="sans" style="font-family:var(--font-sans)">Moderna Sans</button>
        </div>
      </div>
      <div class="aa-group">
        <span class="aa-label">Tamaño de letra · <span id="aaSizeLabel">${prefs.size}px</span></span>
        <div class="aa-row">
          <button class="aa-chip" id="aaDecBtn">A-</button>
          <button class="aa-chip" id="aaIncBtn">A+</button>
        </div>
      </div>
      <div class="aa-group">
        <button class="aa-chip" id="copyHighlightsBtn">Copiar subrayados de este libro</button>
      </div>
    `;
    shell.appendChild(panel);

    aaBtn.addEventListener("click", e => {
      e.stopPropagation();
      panel.classList.toggle("open");
      haptic(6);
    });

    panel.addEventListener("click", e => {
      e.stopPropagation();
      const paperBtn = e.target.closest("[data-set-paper]");
      if (paperBtn) {
        prefs.paper = paperBtn.dataset.setPaper;
        savePrefs();
        applyPrefs();
        haptic(6);
      }
      const fontBtn = e.target.closest("[data-set-font]");
      if (fontBtn) {
        prefs.font = fontBtn.dataset.setFont;
        savePrefs();
        applyPrefs();
        haptic(6);
      }
    });

    document.getElementById("aaDecBtn").addEventListener("click", () => {
      prefs.size = Math.max(14, prefs.size - 1);
      savePrefs();
      applyPrefs();
    });

    document.getElementById("aaIncBtn").addEventListener("click", () => {
      prefs.size = Math.min(24, prefs.size + 1);
      savePrefs();
      applyPrefs();
    });

    document.getElementById("copyHighlightsBtn").addEventListener("click", async () => {
      const bookTitle = document.getElementById("readerBookTitle")?.textContent?.trim() || "";
      const entries = Object.entries(highlights)
        .filter(([k, arr]) => k.startsWith(`${bookTitle}::`) && Array.isArray(arr) && arr.length)
        .flatMap(([, arr]) => arr.map(t => `> ${t}`));

      if (!entries.length) {
        showMiniToast("Haz doble toque en un párrafo para subrayar");
        return;
      }
      const md = `## Subrayados — ${bookTitle}\n\n${entries.join("\n\n")}\n`;
      try {
        await navigator.clipboard.writeText(md);
        showMiniToast(`${entries.length} subrayados copiados en Markdown`);
      } catch {
        showMiniToast("No se pudo acceder al portapapeles");
      }
      panel.classList.remove("open");
    });
  }

  function decoratePage() {
    const card = document.getElementById("ideaCardEl");
    if (!card || isDecorating) return;
    isDecorating = true;

    const { current, total } = parsePageNumbers();
    const isPrev = card.classList.contains("slide-prev") || current < lastPageNum;
    lastPageNum = current;

    // Animación de paso de página
    card.classList.remove("book-turn-next", "book-turn-prev");
    void card.offsetWidth;
    card.classList.add(isPrev ? "book-turn-prev" : "book-turn-next");

    // Restaurar subrayados guardados en esta página
    const pageKey = getCurrentPageKey();
    const savedList = highlights[pageKey] || [];
    card.querySelectorAll(".idea-paragraphs p").forEach(p => {
      const txt = p.textContent.trim();
      if (savedList.includes(txt)) p.classList.add("is-highlighted");
    });

    // Añadir folio editorial al final de la hoja
    if (!card.querySelector(".book-folio")) {
      const bookTitle = document.getElementById("readerBookTitle")?.textContent?.trim() || "BentoDeep";
      const folio = document.createElement("div");
      folio.className = "book-folio";
      folio.innerHTML = `
        <span>${bookTitle.slice(0, 36)}</span>
        <span class="book-folio-hint">Doble toque para subrayar · Centro para ocultar barras</span>
        <span>Pág. ${current} de ${total}</span>
      `;
      card.appendChild(folio);
    }

    setTimeout(() => {
      isDecorating = false;
    }, 30);
  }

  function toggleParagraphHighlight(pEl) {
    const pageKey = getCurrentPageKey();
    const txt = pEl.textContent.trim();
    const list = Array.isArray(highlights[pageKey]) ? [...highlights[pageKey]] : [];
    const idx = list.indexOf(txt);

    if (idx >= 0) {
      list.splice(idx, 1);
      pEl.classList.remove("is-highlighted");
      showMiniToast("Subrayado eliminado");
    } else {
      list.push(txt);
      pEl.classList.add("is-highlighted");
      showMiniToast("Párrafo subrayado");
    }
    highlights[pageKey] = list;
    saveHighlights();
    haptic(12);
  }

  function bindBookGestures() {
    const shell = document.querySelector("#readerModal .reader-shell");
    const body = document.getElementById("readerBody");
    const topbar = document.querySelector("#readerModal .reader-topbar");
    const panel = document.getElementById("bookAaPanel");
    if (!shell || !body) return;

    // Doble toque en párrafo = subrayar
    body.addEventListener("dblclick", e => {
      const p = e.target.closest(".idea-paragraphs p");
      if (!p) return;
      clearTimeout(tapTimer);
      toggleParagraphHighlight(p);
    });

    // Toque en bordes (pasar página) o centro (ocultar/mostrar HUD)
    body.addEventListener("click", e => {
      if (panel?.classList.contains("open")) {
        panel.classList.remove("open");
        return;
      }
      if (e.target.closest("button, a, select, input")) return;

      const rect = body.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;

      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => {
        if (relX < 0.17) {
          const prev = document.getElementById("prevIdeaBtn");
          if (prev && !prev.disabled) {
            haptic(8);
            prev.click();
          }
        } else if (relX > 0.83) {
          const next = document.getElementById("nextIdeaBtn");
          if (next) {
            haptic(8);
            next.click();
          }
        } else {
          shell.classList.toggle("hud-hidden");
        }
      }, 210);
    });

    // Deslizar hacia abajo en la barra superior para cerrar el libro
    if (topbar) {
      let startY = 0;
      topbar.addEventListener("touchstart", e => {
        startY = e.changedTouches[0].clientY;
      }, { passive: true });
      topbar.addEventListener("touchend", e => {
        const dy = e.changedTouches[0].clientY - startY;
        if (dy > 60) {
          haptic(10);
          document.getElementById("closeReaderBtn")?.click();
        }
      }, { passive: true });
    }

    // Mostrar HUD limpio cada vez que se abre un libro nuevo
    const modal = document.getElementById("readerModal");
    if (modal) {
      new MutationObserver(() => {
        if (modal.classList.contains("open")) {
          shell.classList.remove("hud-hidden");
          panel?.classList.remove("open");
          lastPageNum = parsePageNumbers().current;
          applyPrefs();
        }
      }).observe(modal, { attributes: true, attributeFilter: ["class"] });
    }

    // Observar cambios de página/idea en #ideaCardEl
    const card = document.getElementById("ideaCardEl");
    if (card) {
      new MutationObserver(() => {
        if (!isDecorating) decoratePage();
      }).observe(card, { childList: true });
    }
  }

  function init() {
    buildControls();
    applyPrefs();
    bindBookGestures();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
