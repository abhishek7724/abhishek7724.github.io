# Facility AS-01 — Abhishek Sinha's interactive resume

A dependency-free static site that presents a supply-chain career as a working warehouse.
No build step, no framework, no tracking. Drop it on GitHub Pages and it runs.

![The yard, with a trailer docked](assets/preview.png)

## The idea

The resume *is* the facility. Every career fact is stored in it as inventory:

| Zone | What you click | What it reveals |
|---|---|---|
| **Yard** | Four trailers | One employer each — dock it and the role unloads |
| **Receiving** | Pallets | Breaks apart into cartons, one achievement per carton |
| **Racking** | Rack locations | Skills held as on-hand stock, with location codes and quantities |
| **Floor** | Live transaction lines | The delivery method, written as WMS transaction codes |
| **Outbound** | Release button | Generates a bill of lading — the contact details |

Two escape hatches so nobody is trapped in the metaphor:

- **Quick scan** (top right) strips the site down to a plain, fast-reading resume.
- **Read it as a normal resume** in the hero jumps straight to the written version.

## Design notes

Colours come from warehouse materials rather than a generic light theme:
polished concrete (`#EDEFF2`), signage slate (`#14202E`), rack-beam orange (`#E8701A`),
floor-line yellow (`#F5C518`), scan-confirm green (`#12A150`), pallet timber (`#C68B47`).

Type is Barlow Condensed for signage-style headings, IBM Plex Sans for reading,
and IBM Plex Mono for anything that would be printed on a label — LPNs, location
codes, transaction IDs, timestamps.

A **night shift** dark mode is available from the sun/moon button and is remembered
between visits. Light is the default.

## Publish on GitHub Pages

1. Create a public repository, e.g. `abhishek-resume`.
2. Upload the whole contents of this folder to the repository root
   (`index.html` must sit at the top level, not inside a subfolder).
3. **Settings → Pages → Build and deployment → Deploy from a branch.**
4. Choose `main` and `/ (root)`, then **Save**.
5. It publishes at `https://YOUR-USERNAME.github.io/abhishek-resume/`.

Give it two or three minutes on the first deploy.

## Preview locally

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`. Opening `index.html` directly by
double-clicking also works.

## Update the content

Almost everything interactive lives in one place: the data block at the top of
`js/app.js`. Edit those arrays and the facility rebuilds itself.

- `COMPANIES` — the trailers. Each entry is one job: summary, four meta fields, and
  a `cartons` array (each string becomes one pallet you can break down).
- `RACK` — the rack locations. Set `empty: true` for a vacant bay.
- `PHASES` — the transaction lines on the floor.
- `PACK_ITEMS` — the pack-station checklist in Outbound.
- The bill of lading is in the `shipBtn` handler near the end of the file.

Everything else:

- `index.html` — the written resume, credentials, contact
- `css/styles.css` — all styling; the palette is the `:root` block at the top
- `assets/Abhishek_Sinha_Resume_2026.pdf` — the downloadable one-pager

**Keep both copies in step.** If you change a job in `COMPANIES`, change the
matching entry in the `#dossier` section of `index.html` too — that section is
the plain-text version recruiters and search engines read.

## Accessibility & fallbacks

- Full keyboard navigation; every interactive element is a real `<button>`
- `prefers-reduced-motion` disables the truck, forklift and transaction animations
- Print stylesheet drops the facility and prints the written resume cleanly
- Without JavaScript the entire written resume still renders

## Privacy note

The phone number `+91 96858 58101` appears in the contact section, in the bill of
lading in `js/app.js`, and in the PDF. Remove all three before publishing if you
would rather not have it public — email alone is usually enough.
