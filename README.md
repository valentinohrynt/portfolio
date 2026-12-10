# Valentino Hariyanto — Portfolio

Personal portfolio, built with React and Create React App. A light editorial layout with cyan accents, bilingual copy, and curated work.

## Project selection

The public portfolio uses a static list in `src/components/portfolioData.js`, not a GitHub token or automatic mirror. Only previously published portfolio projects, released products, and documented completed academic work are eligible. A main branch, README, or draft release alone is not evidence of production readiness.

- Existing independent products: Kudos, ManusiaIn, Invte (existing portfolio links; availability is not guaranteed).
- Drift: published Android v1.0.8 release.
- MentalQ: documented Bangkit team capstone.
- StockHub and AgroSewa: existing academic portfolio projects.
- Additional documented academic work: DESTINA, SutoriApp, Dicoding Events, Loan Default Risk Prediction.
- ChiChi and GramRift are excluded: draft / pre-alpha and pending live acceptance.
- Unverified, ongoing, forked, and client-sensitive work is not automatically listed.

Project cards prioritize genuine landing-page screenshots captured locally; MentalQ uses its published README screenshots. If a screenshot is unavailable or fails to load, the existing labeled concept artwork remains. AI-assisted projects are labeled. Internal Telkom projects are described in the experience section without exposing private code or data.

## Development

```sh
npm ci
npm start
npm run build
npm test -- --watchAll=false
```

No new runtime dependencies. Responsive layout, keyboard focus, reduced-motion support, and persistent Indonesian/English selection.

## Updating content

Keep `portfolioData.js` bilingual and link only to public destinations or published products. Verify completion before adding projects; preserve accurate authorship and avoid fabricated testimonials, metrics, or screenshots.

Contact: hariyantovalentino@gmail.com · [GitHub](https://github.com/valentinohrynt) · [LinkedIn](https://www.linkedin.com/in/valentinohariyanto)

## Refresh landing page previews

Run these commands locally (requires internet access):

```sh
python -m pip install playwright
python -m playwright install chromium
python scripts/capture-previews.py
```

The script captures only public landing pages, saves JPEG files under `public/previews/`, and updates `src/components/projectPreviews.json`. Review the captures before committing them; failed pages retain their existing preview or illustration. No external screenshot API or browser token is used.

The portrait is cut out from the original studio photo using conservative boundary-connected neutral-white alpha removal, with a protected face region. Skin and clothing highlights are not feathered into transparency. Motion respects the system reduced-motion preference.
