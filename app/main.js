// Bargain Board wiring: search, filters, sorting, layout and hash routes.
// State also reads from the URL (?q=, ?cat=, ?store=, ?minoff=, ?sort=,
// ?layout=) so a filtered view can be linked and screenshotted as-is.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { percentOff, verdictScore } from "./score.js";
import { board, detail, missing } from "./views.js";

const app = document.getElementById("app");
const stats = document.getElementById("stats");

const params = new URLSearchParams(location.search);
const state = {
  q: params.get("q") ?? "",
  cat: params.get("cat") ?? "All",
  store: params.get("store") ?? "All",
  minoff: Number(params.get("minoff") ?? 0),
  sort: params.get("sort") ?? "verdict",
  layout: params.get("layout") ?? "grid",
};

const CATEGORIES = ["All", ...new Set(deals.map((d) => d.category))].sort();
const STORES = ["All", ...new Set(deals.map((d) => d.store))].sort();
const newLows = deals.filter((d) => d.signal === "new-low").length;
const best = Math.max(...deals.map((d) => percentOff(d)));

function option(value, label, current) {
  return `<option value="${value}"${value === current ? " selected" : ""}>${label}</option>`;
}

function toolbar() {
  return `<section class="toolbar" aria-label="Find a deal">
  <label class="search">Search <input id="q" type="search" value="${state.q.replace(/"/g, "&quot;")}" placeholder="Try &quot;headphones&quot;, &quot;TV&quot;, &quot;Dyson&quot;&hellip;"></label>
  <label>Category <select id="cat">${CATEGORIES.map((c) => option(c, c === "All" ? "All categories" : c, state.cat)).join("")}</select></label>
  <label>Store <select id="store">${STORES.map((s) => option(s, s === "All" ? "All stores" : s, state.store)).join("")}</select></label>
  <label>Discount <select id="minoff">
    ${option("0", "Any discount", String(state.minoff))}
    ${option("25", "25% off or more", String(state.minoff))}
    ${option("40", "40% off or more", String(state.minoff))}
    ${option("50", "50% off or more", String(state.minoff))}
  </select></label>
  <label>Sort <select id="sort">
    ${option("verdict", "Best verdict first", state.sort)}
    ${option("discount", "Biggest discount", state.sort)}
    ${option("saving", "Biggest saving ($)", state.sort)}
    ${option("price", "Lowest price", state.sort)}
  </select></label>
  <span class="layout" role="group" aria-label="Layout">
    <button data-layout="grid" aria-pressed="${state.layout === "grid"}">Cards</button>
    <button data-layout="list" aria-pressed="${state.layout === "list"}">List</button>
    <button data-layout="featured" aria-pressed="${state.layout === "featured"}">Top deals</button>
  </span>
</section>`;
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  let out = deals.filter(
    (d) =>
      (state.cat === "All" || d.category === state.cat) &&
      (state.store === "All" || d.store === state.store) &&
      percentOff(d) >= state.minoff &&
      (q === "" || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)),
  );
  const by = {
    verdict: (a, b) => verdictScore(b) - verdictScore(a),
    discount: (a, b) => percentOff(b) - percentOff(a),
    saving: (a, b) => b.was - b.price - (a.was - a.price),
    price: (a, b) => a.price - b.price,
  }[state.sort] ?? ((a, b) => verdictScore(b) - verdictScore(a));
  return [...out].sort(by);
}

function renderList() {
  document.title = "Bargain Board | Black Friday deals checked 28 Nov 2026";
  const shown = filtered();
  const featured = state.layout === "featured";
  const top = featured ? [...deals].sort((a, b) => verdictScore(b) - verdictScore(a)).slice(0, 6) : null;
  app.innerHTML = `${toolbar()}
  <p class="count" id="count">${shown.length} of ${deals.length} deals &middot; ${newLows} new lows &middot; best cut ${best}% off</p>
  ${featured ? `<section class="hero"><h2>Top 6 verdicts this hour</h2><p>Ranked by the board's verdict score: discount depth, price-history signal, dollars saved.</p></section>${board(top, "grid")}<h2 class="allhead">All deals</h2>` : ""}
  <div id="results">${board(shown, state.layout === "featured" ? "grid" : state.layout)}</div>`;
  document.body.dataset.layout = state.layout;
  const count = document.getElementById("count");
  const q = document.getElementById("q");
  q.addEventListener("input", () => {
    state.q = q.value;
    const next = filtered();
    count.textContent = `${next.length} of ${deals.length} deals \u00b7 ${newLows} new lows \u00b7 best cut ${best}% off`;
    document.getElementById("results").innerHTML = board(next, state.layout === "featured" ? "grid" : state.layout);
  });
  for (const id of ["cat", "store", "minoff", "sort"]) {
    document.getElementById(id).addEventListener("change", (e) => {
      state[id] = id === "minoff" ? Number(e.target.value) : e.target.value;
      renderList();
    });
  }
  for (const b of app.querySelectorAll("[data-layout]")) {
    b.addEventListener("click", () => {
      state.layout = b.dataset.layout;
      renderList();
    });
  }
}

function render() {
  window.__shotReady = false;
  stats.innerHTML = `<span><strong>${deals.length}</strong> deals checked</span><span><strong>${STORES.length - 1}</strong> stores</span><span><strong>${newLows}</strong> new lows</span><span><strong>${best}%</strong> biggest cut</span>`;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Bargain Board`;
    app.innerHTML = found ? detail(found) : missing();
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
