// HTML for the board: deal cards, the list layout and the one-deal page.
// Every value that comes from the data is escaped before it reaches the page.

import { dollarsOff, percentOff, verdictScore, SIGNAL_LABEL, SIGNAL_NOTE, usd, checkedLabel } from "./score.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function card(d) {
  const pct = percentOff(d);
  const score = verdictScore(d);
  return `<article class="card signal-${d.signal}">
  <div class="card-top"><span class="badge">${pct}% OFF</span><span class="signal">${SIGNAL_LABEL[d.signal]}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="meta"><span class="store">${escape(d.store)}</span> &middot; ${escape(d.category)}</p>
  <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="save">save ${usd(dollarsOff(d))}</span></p>
  <p class="verdict">Verdict <strong>${score}/100</strong> <span class="verdict-note">${escape(SIGNAL_NOTE[d.signal])}</span></p>
  <p class="checked">Checked ${checkedLabel(d.checked)}</p>
  <p class="actions"><a class="buy" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a> <a class="details" href="#/deal/${encodeURIComponent(d.id)}">Why this is a deal</a></p>
</article>`;
}

export function row(d) {
  const pct = percentOff(d);
  return `<tr>
  <td><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a><br><span class="sub">${escape(d.store)} &middot; ${escape(d.category)}</span></td>
  <td class="num"><strong>${usd(d.price)}</strong><br><s>${usd(d.was)}</s></td>
  <td class="num"><span class="badge">${pct}% OFF</span><br><span class="sub">save ${usd(dollarsOff(d))}</span></td>
  <td><span class="signal">${SIGNAL_LABEL[d.signal]}</span><br><span class="sub">Verdict ${verdictScore(d)}/100</span></td>
  <td><a class="buy" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a><br><span class="sub">Checked ${checkedLabel(d.checked)}</span></td>
</tr>`;
}

export function board(deals, layout) {
  if (deals.length === 0) {
    return `<p class="empty">No deal matches these filters. Clear the search or widen the discount filter.</p>`;
  }
  if (layout === "list") {
    return `<table class="ledger"><thead><tr><th>Product</th><th>Price</th><th>Discount</th><th>Signal</th><th>Store</th></tr></thead><tbody>${deals.map(row).join("")}</tbody></table>`;
  }
  return `<div class="grid">${deals.map(card).join("")}</div>`;
}

export function detail(d) {
  const pct = percentOff(d);
  const score = verdictScore(d);
  const also = d.also ? `<p class="also">${escape(d.also)}.</p>` : "";
  return `<p><a class="back" href="#/">&larr; All deals</a></p>
<article class="detail signal-${d.signal}">
  <p><span class="badge">${pct}% OFF</span> <span class="signal">${SIGNAL_LABEL[d.signal]}</span></p>
  <h1>${escape(d.title)}</h1>
  <p class="meta"><span class="store">${escape(d.store)}</span> &middot; ${escape(d.category)}</p>
  <p class="price big"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="save">you save ${usd(dollarsOff(d))} (${pct}%)</span></p>
  <p class="verdict">Verdict <strong>${score}/100</strong> &mdash; ${escape(SIGNAL_NOTE[d.signal])}</p>
  <h2>Why this is a deal</h2>
  <p>${escape(d.why)}</p>
  ${also}
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Price checked</dt><dd>${checkedLabel(d.checked)}</dd>
    <dt>Where the price was read</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="buy big" href="${escape(d.url)}" target="_blank" rel="noopener">View it at ${escape(d.store)} &rarr;</a></p>
  <p class="fine">Prices change fast on Black Friday. The store page is the final word; if it shows a different price, the deal has moved.</p>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
