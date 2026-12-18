<h1 align="center">Kaaria Denis Mwaki — CV</h1>
<p align="center">
<a href="https://github.com/mwakidenis1/cv"><img src="logo.png" width="48" /><br /></a>
<i>This repo contains the source for my personal CV</i>
<br />
<i>A website (Svelte) and PDF (generated from HTML, no LaTeX required)</i>
<br />
<b>🌐 <a href="https://mwakidenis1.github.io/cv/">mwakidenis1.github.io/cv</a> | 📄 <a href="https://mwakidenis1.github.io/cv/download"><code>KAARIA-DENIS-MWAKI-CV.pdf</code></a></b> <br />
</p>

---

## Motive

To automate my CV generation and make it easier to maintain.
All content is defined in YAML, then a script generates a web version and a print-ready PDF.
I did it this way so that I don't need to f\*\*k around with Microsoft Word or install a LaTeX toolchain.

<details>
  <summary>Motive (legacy)</summary>

> **Backstory**<br>
> I'm just about to be made redundant 😭 (Aug '24), which I am gutted about. I've never been laid off before, and I loved my job and the people I worked with. So I'm now on the market, looking for a new role!
>
> I've kept my CV/resume **very** brief, in an attempt to respect the hiring manager's time. But in short, I'm an experienced, Principle-level full stack engineer with a love for quality, performance, mentoring, tech and open source. The best judge of a developer is their code, and while I cannot share what I've done professional or for private clients, I have got many open source projects on my [GitHub](https://github.com/mwakidenis1) and at [mwakidenis.pages.dev/#projects](https://mwakidenis.pages.dev/#projects).

</details>

---

## About

The resume content is defined in [`resume.yml`](resume.yml) following the [jsonresume.org](https://jsonresume.org/) standard, and validated against [`schema.json`](schema.json).
A SvelteKit website is generated from that data and deployed as a static site at [mwakidenis1.github.io/cv](https://mwakidenis1.github.io/cv).
A print-ready PDF is produced from HTML (no LaTeX required) using the self-contained HTML previewer at [`cv.html`](cv.html), which prints directly to PDF through the browser.

Why? ...Because why spend 30 minutes writing your CV, when you could spend 30 hours automating it, obviously!

---

## Usage

### Option #1 - GitHub Actions
1. Fork the repo
2. Update [`resume.yml`](resume.yml) with your own content
3. Create [a tag](.github/workflows/tag.yml), or trigger the GH Actions workflow
4. ....and a PDF and website get magically generated
5. View the PDF in the [Releases](https://github.com/mwakidenis1/cv/releases) tab, or the website at [mwakidenis1.github.io/cv](https://mwakidenis1.github.io/cv)

---

### Option #2 - Local (no LaTeX needed)
See the [`Makefile`](Makefile) for available commands. Or just run `make` from the root to validate content.

1. Clone the repo
2. Update [`resume.yml`](resume.yml) with your own content
3. Run `make validate` to check for content or schema issues

To build the web site locally:
1. `cd web && npm install`
2. `npm run dev` — starts the SvelteKit dev server at `http://localhost:5173`
3. `npm run build` — builds the static site into `./dist`

To generate the PDF without LaTeX:
1. Open [`cv.html`](cv.html) in any modern browser
2. Paste your HTML or use the default CV content
3. Click **Export PDF** and choose "Save as PDF" in the print dialog

<details><summary>Commands</summary>

- `make install` - Download dependencies
- `make validate` - Validate content
- `make generate` - Generate web assets
- `make clean` - Remove generated files
- `make watch` - Watch for changes, recompile and refresh
- `make web` - Launches web version, installs NPM deps, builds and serves the site
</details>

```mermaid
flowchart LR
    GA([🤖 GitHub Actions<br><sup>Triggered on <code>resume.yml</code> change</sup>]) --> A3

    A1([🚀 Start<br><sup>Clone repo & cd into it</sup>]) --> A2[✏️ Update <code>resume.yml</code><br><sub>Your resume content goes here</sub>]
    A2 --> A3[✅ make validate<br><sub>Check for content or schema issues</sub>]

    %% PDF PATH (HTML-based, no LaTeX)
    A3 --> PDF[📄 PDF Output]
    PDF --> B1[📄 Open <code>cv.html</code><br><sub>Browser-based HTML to PDF</sub>]
    B1 --> B2[🖨️ Print to PDF<br><sub>Save as PDF from browser</sub>]

    %% WEB PATH
    A3 --> Web[🌐 Website Output]
    Web --> C1[📦 make web<br><sub>Build static site into <code>./dist</code></sub>]
    Web --> C2[🔧 make web_dev<br><sub>Start local dev server at <code>localhost:5173</code></sub>]
    C1 --> C3([🚀 Deploy <code>./dist</code> to your host])
    C2 --> C4([🖥️ View site locally in browser])
```

---

## Editing

Modify data by editing [`resume.yml`](resume.yml)<br>
To customize the web layout, edit files in [`web/src/`](web/src)<br>
To change the PDF appearance, edit [`cv.html`](cv.html)<br>
All the scripts used to generate output are located in [`lib/`](lib/)<br>
These are triggered either by the [`Makefile`](Makefile) or via GitHub Actions with the [`workflows/`](.github/workflows)<br>

---

## Status

| Workflow | Description | Status |
| :--- | :--- | :--- |
| `tag` | Creates a new Git tag. Optionally specify the tag name and description, or by default it will just bump the sem ver patch number by 1 | [![🏷️ Tag](https://github.com/mwakidenis1/cv/actions/workflows/tag.yml/badge.svg)](https://github.com/mwakidenis1/cv/actions/workflows/tag.yml) |
| `generate` | Generates your resume in PDF form as an artifact. If triggered by a tag, then a new release will be created, with the PDF attached | [![Generate PDF](https://github.com/mwakidenis1/cv/actions/workflows/compile.yml/badge.svg)](https://github.com/mwakidenis1/cv/actions/workflows/compile.yml) |
| `validate` | Validates your resume data against the schema. This will also run whenever a new PR is opened, to ensure it's valid and working | [![☑️ Validate Resume](https://github.com/mwakidenis1/cv/actions/workflows/validate.yml/badge.svg)](https://github.com/mwakidenis1/cv/actions/workflows/validate.yml) |
| `website` | Compiles the web version as a SvelteKit interactive résumé site | [![🪁 Make Site](https://github.com/mwakidenis1/cv/actions/workflows/build-site.yml/badge.svg)](https://github.com/mwakidenis1/cv/actions/workflows/build-site.yml) |
| `mirror` | Backs up repository and content to our (non-Microsoft) Codeberg mirror | [![🪞 Mirror to Codeberg](https://github.com/mwakidenis1/cv/actions/workflows/mirror.yml/badge.svg)](https://github.com/mwakidenis1/cv/actions/workflows/mirror.yml) |

---

## Hosting Guide

The site builds to static HTML and can be hosted anywhere static files are served. Two paths are supported out of the box.

### Option A — GitHub Pages (recommended)

GitHub Pages serves project repositories under a subpath (`/cv/` instead of `/`), so the build is configured with `paths.base = '/cv'` when `GITHUB_PAGES=true`.

1. Push to `main` (or run the workflow manually from the Actions tab).
2. The [`pages.yml`](.github/workflows/pages.yml) workflow builds the SvelteKit site with the static adapter and deploys it to the `github-pages` environment.
3. In repo settings at **https://github.com/mwakidenis1/cv/settings/pages**, set **Build and deployment → Source** to **GitHub Actions**.
4. Your site goes live at **https://mwakidenis1.github.io/cv/**.
5. The workflow also copies [`cv.html`](cv.html) and [`cv-html-pdf-app.html`](cv-html-pdf-app.html) into the build output, reachable at `/cv/cv.html` and `/cv/cv-html-pdf-app.html`.
6. An empty `.nojekyll` file in `web/static/` prevents GitHub Pages from running Jekyll over the build.

### Option B — Cloudflare Pages

Cloudflare Pages serves from the root domain, so `paths.base` is empty (`''`).

1. Build locally with `GITHUB_PAGES` unset (or `false`): `cd web && npm run build`
2. Deploy the output folder: `npx wrangler pages deploy web/build --project-name=cv --branch=main`
3. Your site goes live at **https://mwakidenis1.github.io/cv/**.

### Standalone HTML (no build required)

If you only need the print-ready CV and do not want to run a build at all:

1. Open [`cv.html`](cv.html) in any modern browser.
2. The default Kaaria Denis Mwaki CV is already loaded.
3. Click **Export PDF** and choose **"Save as PDF"** in the print dialog.

No LaTeX or `xelatex` installation is required for any of these options.

---

## Contributing

### Pull Requests
No point contributing. Just fork the repo and do whatever changes you like there.

### Issues
No point in raising issues here. It works on my machine. Therefore I see no issue, lol

---

## Attributions

### Contributors

![Contributors](https://readme-contribs.as93.net/contributors/mwakidenis1/cv)

---

## License

> **_[mwakidenis1/CV](https://github.com/mwakidenis1/cv)** is licensed under [MIT](https://github.com/mwakidenis1/cv/blob/HEAD/LICENSE) © [KAARIA DENIS MWAKI](https://mwakidenis.pages.dev) 2024 - present._<br>
> <sup align="right">For information, see <a href="https://tldrlegal.com/license/mit-license">TLDR Legal > MIT</a></sup>

<details>
<summary>Expand License</summary>

```
The MIT License (MIT)
Copyright (c) KAARIA DENIS MWAKI <mwakidenis@omg.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sub-license, and/or sell
copies of the Software, and to permit persons to whom the Software is furnished
to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED,
INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

</details>

<!-- License + Copyright -->
<p align="center">
  <i>© <a href="https://mwakidenis.pages.dev">KAARIA DENIS MWAKI</a> 2024</i><br>
  <i>Licensed under <a href="https://gist.github.com/mwakidenis1/143d2ee01ccc5c052a17">MIT</a></i><br>
  <a href="https://github.com/mwakidenis1"><img src="logo.png" width="64" /></a><br>
  <sup>Thanks for visiting :)</sup>
</p>

<!-- Dinosaur -->
<!--
                        . - ~ ~ ~ - .
      ..     _      .-~               ~-.
     //|     \ `..~                      `.
    || |      }  }              /       \  \
(\   \\ \~^..'                 |         }  \
 \`.-~  o      /       }       |        /    \
 (__          |       /        |       /      `.
  `- - ~ ~ -._|      /_ - ~ ~ ^|      /- _      `.
              |     /          |     /     ~-.     ~- _
              |_____|          |_____|         ~ - . _ _~_-_
-->
