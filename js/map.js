// ─── Map Module ─────────────────────────────────────────────────────────────
// Renders the D3.js choropleth US map and wires up hover/click interactions.

(function () {
  const US_ATLAS_URL = "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json";

  // Choropleth color scale based on species count
  function speciesColor(count) {
    if (count === 0) return "#d0cfc8";   // gray — no species
    if (count <= 2)  return "#ddeedd";   // lightest green
    if (count <= 5)  return "#88cc88";   // medium green
    if (count <= 9)  return "#3a8a3a";   // dark green
    return "#1a5c1a";                    // deepest green (10+)
  }

  // Build species count per state from STATE_SPECIES
  function buildCountMap() {
    const counts = {};
    Object.keys(STATE_NAMES).forEach(st => {
      counts[st] = (STATE_SPECIES[st] || []).length;
    });
    return counts;
  }

  // Main init function
  async function initMap() {
    const counts = buildCountMap();

    const container = document.getElementById("map");
    const tooltip   = document.getElementById("tooltip");

    // Responsive sizing
    const totalWidth  = container.clientWidth || 900;
    const totalHeight = Math.round(totalWidth * 0.62);

    const svg = d3.select("#map")
      .append("svg")
      .attr("viewBox", `0 0 ${totalWidth} ${totalHeight}`)
      .attr("preserveAspectRatio", "xMidYMid meet");

    // Albers USA projection
    const projection = d3.geoAlbersUsa()
      .translate([totalWidth / 2, totalHeight / 2])
      .scale(totalWidth * 1.22);

    const path = d3.geoPath().projection(projection);

    // Load US atlas
    let us;
    try {
      us = await d3.json(US_ATLAS_URL);
    } catch (e) {
      container.innerHTML = '<p style="padding:2rem;color:#c00;">Could not load map data. Please check your internet connection.</p>';
      return;
    }

    const states = topojson.feature(us, us.objects.states);

    // Draw state paths
    svg.selectAll(".state-path")
      .data(states.features)
      .enter()
      .append("path")
      .attr("class", d => {
        const stCode = FIPS_TO_STATE[d.id.toString().padStart(2, "0")];
        const cnt    = counts[stCode] || 0;
        return "state-path" + (cnt === 0 ? " no-species" : "");
      })
      .attr("data-state", d => FIPS_TO_STATE[d.id.toString().padStart(2, "0")] || "")
      .attr("d", path)
      .attr("fill", d => {
        const stCode = FIPS_TO_STATE[d.id.toString().padStart(2, "0")];
        return speciesColor(counts[stCode] || 0);
      })
      // Hover: tooltip
      .on("mousemove", function (event, d) {
        const stCode  = this.getAttribute("data-state");
        const stName  = STATE_NAMES[stCode] || stCode;
        const cnt     = counts[stCode] || 0;
        const cntText = cnt === 0
          ? "No native salamanders recorded"
          : `${cnt} species found`;

        tooltip.innerHTML =
          `<span class="tip-state">${stName}</span><br>` +
          `<span class="tip-count">${cntText}</span>`;
        tooltip.classList.add("visible");
        moveTooltip(event);
      })
      .on("mousemove.move", function (event) {
        moveTooltip(event);
      })
      .on("mouseleave", function () {
        tooltip.classList.remove("visible");
      })
      // Click: open sidebar
      .on("click", function (event, d) {
        const stCode = this.getAttribute("data-state");
        if (!stCode) return;

        // Deselect previous
        svg.selectAll(".state-path").classed("selected", false);
        d3.select(this).classed("selected", true);

        window.SalamanderApp && window.SalamanderApp.showStateSidebar(stCode);
      });

    // State borders
    svg.append("path")
      .datum(topojson.mesh(us, us.objects.states, (a, b) => a !== b))
      .attr("class", "state-borders")
      .attr("fill", "none")
      .attr("stroke", "#fff")
      .attr("stroke-width", "0.7px")
      .attr("d", path);

    function moveTooltip(event) {
      const x = event.clientX;
      const y = event.clientY;
      const tw = tooltip.offsetWidth;
      const th = tooltip.offsetHeight;
      const ww = window.innerWidth;
      const wh = window.innerHeight;

      let left = x + 14;
      let top  = y - th - 8;
      if (left + tw > ww - 10) left = x - tw - 14;
      if (top < 8) top = y + 18;

      tooltip.style.left = left + "px";
      tooltip.style.top  = top  + "px";
    }

    // ── Public API ──────────────────────────────────────────────────────────
    // Called by app.js to highlight specific states (search mode)
    window.MapAPI = {
      // Highlight states that contain a given species; dim others
      highlightSpeciesStates(speciesId) {
        const sp = SPECIES_BY_ID[speciesId];
        if (!sp) return;
        const stateSet = new Set(sp.states);
        svg.selectAll(".state-path")
          .classed("highlighted", function () {
            return stateSet.has(this.getAttribute("data-state"));
          })
          .classed("dimmed", function () {
            return !stateSet.has(this.getAttribute("data-state"));
          });
      },

      // Restore normal choropleth look
      clearHighlight() {
        svg.selectAll(".state-path")
          .classed("highlighted", false)
          .classed("dimmed", false);
      },

      // Deselect the clicked-state border
      deselectAll() {
        svg.selectAll(".state-path").classed("selected", false);
      }
    };
  }

  // Run after DOM is ready
  document.addEventListener("DOMContentLoaded", initMap);
})();
