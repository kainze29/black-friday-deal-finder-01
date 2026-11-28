// Verdict math: one number per deal so shoppers can sort the board by
// "worth it" instead of by raw discount alone. A deal scores on three
// things the board already shows: how deep the cut is, whether trackers
// call it a new low, and how many dollars it saves. The formula is fixed
// and printed on the site, so a score can be checked by hand.

export function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function dollarsOff(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}

export function verdictScore(d) {
  const pct = percentOff(d);
  const bonus = d.signal === "new-low" ? 15 : d.signal === "strong" ? 7 : 0;
  return Math.min(98, Math.round(50 + pct * 0.5 + bonus));
}

export const SIGNAL_LABEL = {
  "new-low": "NEW LOW",
  strong: "STRONG PRICE",
  routine: "ROUTINE SALE",
};

export const SIGNAL_NOTE = {
  "new-low": "Lowest price trackers quoted for this product.",
  strong: "A deep, genuine cut on a current product.",
  routine: "A real cut, but small or one that recurs often.",
};

export function usd(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "UTC" }) + " UTC";
}
