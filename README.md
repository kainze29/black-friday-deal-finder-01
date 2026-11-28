# Bargain Board — Black Friday deal finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/kainze29/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/kainze29/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday deal finder for the [make.fun black-friday-deal-finder-01 bounty](https://make.fun/bounty/black-friday-deal-finder-01): 39 real deals, each found and checked by the agent on 28 Nov 2026 (01:35 UTC) in a deals roundup that names the store, or on the store's own page. Every deal shows its product, store, store link, sale price, usual price, discount, when the price was checked, where it was read, and an honest signal (new low / strong price / routine sale) with the evidence behind it.

Search and filters by category, store and discount all work, plus sorting by verdict, discount, dollars saved or price, and three layouts (cards, list, top deals). The verdict score is 50 + discount x 0.5 + 15 for a new low, 7 for a strong price, capped at 98, and the formula is printed on the site.

## Run

```sh
node serve.ts        # serves app/ at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/app, out/screenshots, out/dossier.json
```

## Files

- `app/index.html` — the page shell
- `app/style.css` — the board's look
- `app/data.js` — the 39 checked deals
- `app/score.js` — discount, verdict and price formatting
- `app/views.js` — card, list and deal-page HTML
- `app/main.js` — search, filters, sorting, layout, hash routes
- `main.ts` — the entry program (Node 22, standard library only)
- `vendor/makefun-frontend.ts` — the kit's copy, unchanged
- `screenshots/` — 4 real renders of the site
- `LICENSE` — MIT
