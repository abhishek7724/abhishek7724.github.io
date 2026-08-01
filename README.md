# Abhishek Sinha — Interactive Supply Chain Resume

A dependency-free, responsive HTML resume designed for GitHub Pages.

![Website preview](assets/preview.png)

## What is included

- Animated supply-chain control tower hero
- Interactive source-to-shipment capability explorer
- Expandable career timeline
- Implementation lifecycle interaction
- Digital Builder section for HTML, CSS, JavaScript, APIs, GitHub and AppSheet
- Dark/light mode with saved preference
- Mobile navigation, accessibility support and reduced-motion handling
- Print-friendly CSS and downloadable one-page PDF resume
- SEO metadata and Person structured data

## Publish on GitHub Pages

1. Create a new public GitHub repository, for example `abhishek-resume`.
2. Upload the complete contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then click **Save**.
6. GitHub will publish the website at a URL similar to:
   `https://YOUR-USERNAME.github.io/abhishek-resume/`

## Preview locally

Open `index.html` directly, or run:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Update content

- Main resume content: `index.html`
- Visual design: `css/styles.css`
- Interactions and tab content: `js/app.js`
- Downloadable resume: `assets/Abhishek_Sinha_Resume_2026.pdf`
- Browser icon: `assets/favicon.svg`

## Privacy note

The site currently contains the email address and phone number from the supplied resume. Remove the phone link from the contact section before publishing if you do not want it visible publicly.
