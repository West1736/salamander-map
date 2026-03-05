// ─── App Logic ──────────────────────────────────────────────────────────────
// Handles sidebar, species modal, search, and iNaturalist photo loading.

(function () {

  // ── Placeholder SVG ────────────────────────────────────────────────────────
  const PLACEHOLDER = "data:image/svg+xml," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="#e8f5e9"/>
      <text x="100" y="95" text-anchor="middle" font-size="56" fill="#a5d6a7">🦎</text>
      <text x="100" y="130" text-anchor="middle" font-size="12" fill="#81c784" font-family="sans-serif">No image available</text>
    </svg>
  `);

  // ── iNaturalist photo cache ────────────────────────────────────────────────
  // Maps species id → Promise<{ url, credit }>
  const photoPromises = {};

  async function fetchINatPhoto(sp) {
    const q = encodeURIComponent(sp.scientific);
    try {
      const res = await fetch(
        `https://api.inaturalist.org/v1/taxa?q=${q}&per_page=1&rank=species`
      );
      if (!res.ok) return { url: null, credit: null };
      const json = await res.json();
      const photo = json.results?.[0]?.default_photo;
      if (photo?.medium_url) {
        return {
          url: photo.medium_url,
          credit: photo.attribution || "Photo © iNaturalist contributors"
        };
      }
    } catch (e) { /* network error */ }
    return { url: null, credit: null };
  }

  // Returns a promise for the species photo (fetches once, then reuses)
  function getPhoto(sp) {
    if (!photoPromises[sp.id]) {
      photoPromises[sp.id] = fetchINatPhoto(sp);
    }
    return photoPromises[sp.id];
  }

  // Kick off all photo fetches immediately in the background
  function prefetchAllPhotos() {
    SPECIES.forEach(sp => getPhoto(sp));
  }

  // Apply a fetched photo to an img element (and optionally a credit element)
  async function applyPhoto(sp, imgEl, creditEl) {
    const { url, credit } = await getPhoto(sp);
    // Only update if the element is still in the DOM
    if (url && imgEl && imgEl.isConnected) {
      imgEl.src = url;
      imgEl.onerror = () => { imgEl.src = PLACEHOLDER; };
    }
    if (credit && creditEl && creditEl.isConnected) {
      creditEl.textContent = credit;
    }
  }

  // ── Conservation status → CSS class ───────────────────────────────────────
  function statusClass(status) {
    const map = {
      "Least Concern":         "lc",
      "Near Threatened":       "nt",
      "Vulnerable":            "vu",
      "Endangered":            "en",
      "Critically Endangered": "cr"
    };
    return "badge-status-" + (map[status] || "lc");
  }

  // ── Sidebar ────────────────────────────────────────────────────────────────
  const sidebar        = document.getElementById("sidebar");
  const sidebarContent = document.getElementById("sidebar-content");
  const sidebarClose   = document.getElementById("sidebar-close");
  const mapContainer   = document.querySelector(".map-container");

  function showStateSidebar(stCode) {
    const name    = STATE_NAMES[stCode] || stCode;
    const ids     = STATE_SPECIES[stCode] || [];
    const species = ids.map(id => SPECIES_BY_ID[id]).filter(Boolean);

    let html = `
      <div class="sidebar-header">
        <div class="sidebar-state-name">${name}</div>
        <div class="sidebar-count">
          <strong>${species.length}</strong> species recorded
        </div>
      </div>
    `;

    // ── State tips panel ─────────────────────────────────────────────────────
    const tips = (typeof STATE_TIPS !== "undefined") && STATE_TIPS[stCode];
    if (tips && tips.bestMonths !== "N/A") {
      const hotspotsHtml = tips.hotspots.length
        ? `<div class="state-tips-hotspots">${tips.hotspots.map(h => `<span>${h}</span>`).join("")}</div>`
        : "—";
      html += `
        <div class="state-tips-panel">
          <div class="state-tips-title">Viewing Tips</div>
          <div class="state-tips-row">
            <span class="state-tips-icon">🗓</span>
            <span class="state-tips-label">Best months</span>
            <span class="state-tips-value">${tips.bestMonths}</span>
          </div>
          <div class="state-tips-row">
            <span class="state-tips-icon">📍</span>
            <span class="state-tips-label">Top spots</span>
            <span class="state-tips-value">${hotspotsHtml}</span>
          </div>
          <div class="state-tips-row">
            <span class="state-tips-icon">🥾</span>
            <span class="state-tips-label">Access</span>
            <span class="state-tips-value">${tips.access}</span>
          </div>
          <div class="state-tips-narrative">${tips.tip}</div>
        </div>
      `;
    }

    if (species.length === 0) {
      html += `
        <div class="no-species-notice">
          <div class="notice-icon">🏝️</div>
          <p>No native salamander species are found in ${name}. Hawaii is the only US state with no indigenous salamanders.</p>
          ${tips ? `<p style="margin-top:10px;font-style:italic;font-size:.82rem;color:var(--text-light)">${tips.tip}</p>` : ""}
        </div>
      `;
    } else {
      html += '<div class="species-list">';
      species.forEach(sp => {
        html += `
          <button class="species-card" onclick="window.SalamanderApp.showSpeciesModal('${sp.id}')">
            <img class="species-card-img"
                 data-species-id="${sp.id}"
                 src="${PLACEHOLDER}"
                 alt="${sp.name}">
            <div class="species-card-info">
              <div class="species-card-name">${sp.name}</div>
              <div class="species-card-sci">${sp.scientific}</div>
              <div class="species-card-family">${sp.family}</div>
            </div>
            <span class="species-card-arrow">›</span>
          </button>
        `;
      });
      html += '</div>';
    }

    sidebarContent.innerHTML = html;

    // Apply fetched photos to each card image
    sidebarContent.querySelectorAll("img[data-species-id]").forEach(imgEl => {
      const sp = SPECIES_BY_ID[imgEl.dataset.speciesId];
      if (sp) applyPhoto(sp, imgEl, null);
    });

    sidebar.classList.remove("hidden");
    mapContainer.classList.add("sidebar-open");
  }

  function closeSidebar() {
    sidebar.classList.add("hidden");
    mapContainer.classList.remove("sidebar-open");
    window.MapAPI && window.MapAPI.deselectAll();
  }

  sidebarClose.addEventListener("click", closeSidebar);

  // ── Modal ──────────────────────────────────────────────────────────────────
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalContent  = document.getElementById("modal-content");
  const modalClose    = document.getElementById("modal-close");

  function showSpeciesModal(speciesId) {
    const sp = SPECIES_BY_ID[speciesId];
    if (!sp) return;

    const stateTagsHtml = sp.states
      .map(s => `<span class="state-tag">${s}</span>`)
      .join("");

    modalContent.innerHTML = `
      <div class="modal-hero">
        <img id="modal-hero-img"
             src="${PLACEHOLDER}"
             alt="${sp.name}">
        <span class="modal-hero-credit" id="modal-hero-credit">Loading photo…</span>
      </div>
      <div class="modal-body">
        <div class="modal-common-name">${sp.name}</div>
        <div class="modal-scientific">${sp.scientific}</div>

        <div class="modal-badges">
          <span class="badge badge-family">${sp.family}</span>
          <span class="badge ${statusClass(sp.conservationStatus)}">${sp.conservationStatus}</span>
        </div>

        <div class="modal-section">
          <div class="modal-section-title">Field Notes</div>
          <div class="modal-facts-grid">
            <div class="modal-fact">
              <div class="modal-fact-label">Adult Length</div>
              <div class="modal-fact-value">${sp.length}</div>
            </div>
            <div class="modal-fact">
              <div class="modal-fact-label">Habitat</div>
              <div class="modal-fact-value">${sp.habitat}</div>
            </div>
          </div>
        </div>

        <div class="modal-section">
          <div class="modal-section-title">About</div>
          <div class="modal-description">${sp.description}</div>
        </div>

        <div class="fun-fact-box">
          <strong>Fun Fact</strong>
          ${sp.funFact}
        </div>

        ${sp.finding ? `
        <div class="modal-section">
          <div class="modal-section-title">How to Find This Species</div>
          <div class="finding-tips-grid">
            <div class="finding-tip-row">
              <span class="finding-tip-icon">🗓</span>
              <span class="finding-tip-label">Season</span>
              <span class="finding-tip-value">${sp.finding.season}</span>
            </div>
            <div class="finding-tip-row">
              <span class="finding-tip-icon">🌙</span>
              <span class="finding-tip-label">Active</span>
              <span class="finding-tip-value">${sp.finding.timeOfDay}</span>
            </div>
            <div class="finding-tip-row">
              <span class="finding-tip-icon">🌧</span>
              <span class="finding-tip-label">Weather</span>
              <span class="finding-tip-value">${sp.finding.weather}</span>
            </div>
            <div class="finding-tip-row">
              <span class="finding-tip-icon">📍</span>
              <span class="finding-tip-label">Look in</span>
              <span class="finding-tip-value">${sp.finding.locations}</span>
            </div>
          </div>
          <div class="finding-pro-tip">
            <strong>Pro Tip</strong>
            ${sp.finding.tip}
          </div>
        </div>
        ` : ""}

        <div class="modal-section">
          <div class="modal-section-title">Found in ${sp.states.length} State${sp.states.length !== 1 ? "s" : ""}</div>
          <div class="states-tag-list">${stateTagsHtml}</div>
        </div>
      </div>
    `;

    // Apply fetched photo to the hero image
    const heroImg    = document.getElementById("modal-hero-img");
    const heroCredit = document.getElementById("modal-hero-credit");
    applyPhoto(sp, heroImg, heroCredit);

    modalBackdrop.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalBackdrop.classList.add("hidden");
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", function (e) {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  // ── Search ─────────────────────────────────────────────────────────────────
  const searchInput   = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");
  const searchClear   = document.getElementById("search-clear");

  let searchTimeout = null;

  searchInput.addEventListener("input", function () {
    const q = this.value.trim().toLowerCase();
    clearTimeout(searchTimeout);

    if (!q) {
      hideDropdown();
      searchClear.classList.remove("visible");
      window.MapAPI && window.MapAPI.clearHighlight();
      return;
    }

    searchClear.classList.add("visible");

    searchTimeout = setTimeout(() => {
      const matches = SPECIES.filter(sp =>
        sp.name.toLowerCase().includes(q) ||
        sp.scientific.toLowerCase().includes(q) ||
        sp.family.toLowerCase().includes(q)
      );
      renderDropdown(matches);
    }, 80);
  });

  function renderDropdown(matches) {
    if (matches.length === 0) {
      searchResults.innerHTML = '<div style="padding:12px 16px;color:#888;font-size:.85rem;">No species found</div>';
      searchResults.classList.add("visible");
      return;
    }

    searchResults.innerHTML = matches.map(sp => `
      <div class="search-result-item" data-id="${sp.id}" role="button" tabindex="0">
        <img data-species-id="${sp.id}" src="${PLACEHOLDER}" alt="">
        <div>
          <div class="search-result-name">${sp.name}</div>
          <div class="search-result-sci">${sp.scientific}</div>
        </div>
      </div>
    `).join("");

    searchResults.classList.add("visible");

    // Apply fetched photos to dropdown thumbnails
    searchResults.querySelectorAll("img[data-species-id]").forEach(imgEl => {
      const sp = SPECIES_BY_ID[imgEl.dataset.speciesId];
      if (sp) applyPhoto(sp, imgEl, null);
    });

    searchResults.querySelectorAll(".search-result-item").forEach(el => {
      el.addEventListener("click", () => selectSearchResult(el.dataset.id));
      el.addEventListener("keydown", e => {
        if (e.key === "Enter") selectSearchResult(el.dataset.id);
      });
    });
  }

  function selectSearchResult(speciesId) {
    const sp = SPECIES_BY_ID[speciesId];
    if (!sp) return;
    searchInput.value = sp.name;
    hideDropdown();
    window.MapAPI && window.MapAPI.highlightSpeciesStates(speciesId);
    showSpeciesModal(speciesId);
  }

  function hideDropdown() {
    searchResults.classList.remove("visible");
    searchResults.innerHTML = "";
  }

  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    searchClear.classList.remove("visible");
    hideDropdown();
    window.MapAPI && window.MapAPI.clearHighlight();
    searchInput.focus();
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".search-container")) hideDropdown();
  });

  // ── Boot ───────────────────────────────────────────────────────────────────
  // Start fetching all photos immediately in the background
  prefetchAllPhotos();

  // ── Public API ─────────────────────────────────────────────────────────────
  window.SalamanderApp = {
    showStateSidebar,
    showSpeciesModal,
    closeSidebar,
    closeModal
  };

})();
