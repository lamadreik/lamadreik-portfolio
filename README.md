# lamadreik-portfolio

Professional portfolio of **Lama Ghassan Dreik**, BBA in Business Management undergraduate at Notre Dame University (NDU), Lebanon.

- **Live site:** https://lamadreik.github.io/lamadreik-portfolio/
- **Stack:** plain HTML, CSS and JavaScript. There is no framework, build step or dependency to install.
- **Hosting:** GitHub Pages, served from the `main` branch. Every push to `main` updates the live site within a few minutes.

---

## Contents

1. [Repository structure](#repository-structure)
2. [Page sections](#page-sections)
3. [Running the site locally](#running-the-site-locally)
4. [Updating content](#updating-content)
5. [Design system](#design-system)
6. [JavaScript features](#javascript-features)
7. [Conventions](#conventions)
8. [Deployment](#deployment)

---

## Repository structure

```
lamadreik-portfolio/
├─ index.html          The whole portfolio: one page with a table of contents
├─ css/
│  └─ style.css        All styles, including responsive and print rules
├─ js/
│  └─ main.js          Menu, active nav link, reveal animations, slide viewer,
│                      email copy, lightbox
└─ assets/
   ├─ docs/            PDFs that visitors can open or download
   ├─ img/             Headshot, learning style graphic, document page previews
   ├─ slides/          Presentation slides as images (slide-01.jpg … slide-22.jpg)
   ├─ video/           Videos (.mp4) and their poster images
   └─ certs/           Certificate images
```

### Asset inventory

| Folder | File | Used in |
| --- | --- | --- |
| `assets/docs` | `LamaDreik_CV.pdf` | Hero button, 03 Job Documents, footer |
| | `LamaDreik_CoverLetter.pdf` | 03 Job Documents |
| | `LamaDreik_WBL_Reflection.pdf` | 05 Work-Based Learning: reflection |
| | `LamaDreik_Workplace_Observation.pdf` | 05 Work-Based Learning: workplace observation |
| | `LamaDreik_Job_Shadowing.pdf` | 05 Work-Based Learning: job shadowing |
| | `LamaDreik_Learning_Style.pdf` | 02 Philosophy & Plan: learning style |
| | `Cedro_y_Granada_Mexico_Presentation.pdf` | 06 Coursework |
| `assets/img` | `headshot.jpg` | Hero photo (825 × 1024) |
| | `learning-style.jpg` | 02 learning style graphic (opens in the lightbox) |
| | `cv-p1.jpg`, `cover-letter-p1.jpg` | 03 document previews |
| | `reflection-p1.jpg`, `reflection-p2.jpg` | 05 reflection previews |
| | `observation-p1.jpg`, `observation-p2.jpg` | 05 workplace observation previews |
| | `shadowing-p1.jpg`, `shadowing-p7.jpg` | 05 job shadowing previews |
| `assets/slides` | `slide-01.jpg` … `slide-22.jpg` | 06 slide viewer (1600 × 900) |
| `assets/video` | `video-resume.mp4` + `video-resume-poster.jpg` | 03 video resume |
| | `religion.mp4` + `religion-poster.jpg` | 06 religion course video |
| `assets/certs` | `responsible-ai.jpg`, `lean-six-sigma.jpg`, `emotional-intelligence.jpg` | 07 Certifications |

### Source files (outside the repo)

The editable originals (Word files, PowerPoint, full-size photos and videos) live next to the repo in `../source/`. They are kept out of git so the repo stays small:

```
Lama Potfolio/
├─ lamadreik-portfolio/   ← this repo
└─ source/
   ├─ documents/          .docx / .pptx originals
   ├─ certificates/
   ├─ photos/
   └─ videos/
```

---

## Page sections

`index.html` is one page. Each section has an `id` that the top menu and the table of contents link to.

| # | Section | `id` | Contents |
| --- | --- | --- | --- |
| – | Cover | `home` | Name, degree, contact details, CV button, headshot |
| – | Table of contents | `contents` | Cards linking to sections 01–07 |
| 01 | About | `about` | Career summary, short- and long-term goals |
| 02 | Philosophy & Plan | `philosophy` | Professional philosophy; learning style (`learning-style`); professional development plan table (`plan`) |
| 03 | Job-Seeking Documents | `documents` | CV and cover letter previews, video resume, work experience timeline |
| 04 | Skills | `skills` | Skills table: how each skill was developed and applied |
| 05 | Work-Based Learning | `wbl` | Self-reflection report, workplace observation (`observation`), job shadowing (`shadowing`) |
| 06 | Sample Coursework | `coursework` | Cedro y Granada market entry deck (slide viewer), religion course video |
| 07 | Certifications | `certifications` | Certificate cards that enlarge on click |
| – | Footer | – | Name, references note, quick links |

When you add or rename a section, update all three places: the `<nav id="nav">` links, the table of contents `<ol class="toc">`, and the section's eyebrow number (`<p class="eyebrow">05 · …</p>`).

---

## Running the site locally

The site is static, so any local web server works. From the repo folder:

```powershell
python -m http.server 8123
```

Then open http://localhost:8123.

Opening `index.html` straight from disk mostly works too. Some features, such as copying the email address to the clipboard, need `http://`.

---

## Updating content

### Add a document (Word file → PDF + preview)

1. Save the original in `../source/documents/` as `LamaDreik_<Name>.docx`.
2. Export it to PDF (Word: *File → Save As → PDF*). Save it as `assets/docs/LamaDreik_<Name>.pdf`.
3. Make preview images of the key pages. Use JPG, **1105 px wide** (US Letter, about 1105 × 1430), quality around 80. Save them as `assets/img/<name>-p1.jpg`, `-p2.jpg` and so on.
4. Add the block to the right section in `index.html`. Copy an existing pattern:
   - a single document with one preview: `article.doc.card` in section 03
   - a summary card with two page previews: `div.wbl-grid` with `article.card` and `div.pages` in section 05
5. If the document adds evidence for a skill, update the matching row in the skills table (section 04).

### Replace the headshot

1. Save the new photo as `assets/img/headshot.jpg`, ideally **825 × 1024** (portrait, 4:5).
2. In `index.html`, raise the cache-buster on the hero image, for example `headshot.jpg?v=2` → `?v=3`. Without this, returning visitors may still see the old photo.
3. Keep a copy of the original in `../source/photos/`.

### Change the presentation slides

1. Export the slides as images, **1600 × 900**, named `slide-01.jpg`, `slide-02.jpg` and so on, into `assets/slides/`.
2. In section 06, set `data-count` on `.slider` and the "of 22" text to the new number of slides.

### Add a certificate

1. Save the image in `assets/certs/` with a lowercase, hyphenated name.
2. Copy a `<figure class="cert">` block in section 07. Set both `data-full` and the `<img src>` to the new file, and fill in the caption and the `aria-label`.

### Add a video

1. Put the `.mp4` (H.264, ideally under about 30 MB) and a poster image (JPG, 9:16) in `assets/video/`.
2. Copy an `article.video-card` block. Keep `preload="none"` so the video loads only when it is played.

### Update the development plan or skills

Both are plain HTML tables. Each `<td>` keeps a `data-label` attribute, because on phones the tables stack into cards and that attribute supplies the column name. Fill it in on every new cell.

---

## Design system

The tokens are defined in `:root` at the top of `css/style.css`.

| Token | Value | Use |
| --- | --- | --- |
| `--navy` | `#1B2A4A` | Headings, hero, footer, dark cards |
| `--slate` | `#2E5A88` | Buttons, links, accents |
| `--slate-light` | `#E8EFF7` | Tags, tick icons, active nav link |
| `--gray` | `#F8F9FA` | Alternate section background (`.section--alt`) |
| `--charcoal` | `#2D3436` | Body text |
| `--muted` | `#5F6B76` | Secondary text |
| `--line` | `#E3E7EC` | Borders |

- **Fonts:** Montserrat for headings and Inter for body text, loaded from Google Fonts.
- **Layout:** content is up to 1120 px wide (`.wrap`). The header is 64 px high, which matches `scroll-padding-top`.
- **Breakpoints:**
  - `1060px`: the top menu collapses into a menu button.
  - `900px`: grids become one column.
  - `640px`: phone layout. Tables become cards, the header gets a solid background with no blur, and effects are lighter.

### Reusable components

| Class | What it is |
| --- | --- |
| `.section`, `.section--alt` | Page section; `--alt` gives the gray background |
| `.eyebrow` | Small uppercase label above a heading (section number) |
| `.card` | White panel with shadow |
| `.btn`, `.btn--small`, `.btn--light`, `.btn--ghost` | Buttons |
| `.ticks` | List with check-mark bullets |
| `.tags` | Pill-shaped labels |
| `.facts` | Two-column "label / value" details (used in section 05) |
| `.two-col`, `.wbl-grid`, `.doc-grid`, `.ls-grid` | Two-column layouts |
| `.pages` | Two document page previews side by side |
| `.quote` | Dark card for a supervisor quote |
| `.table-wrap` + `table` | Styled tables that stack on phones |

---

## JavaScript features

Everything is in `js/main.js`, a single self-contained script with no dependencies.

| Feature | How it works |
| --- | --- |
| Mobile menu | `.menu-btn` toggles `.nav.is-open`; clicking a link closes it |
| Active nav link | On scroll, highlights the menu link of the section in view. Updates at most once per frame; section positions are cached and re-measured when the page size changes. |
| Header shadow | Adds `.topbar.is-scrolled` once the page is scrolled |
| Reveal animations | Cards, headings and tables fade in as they enter the screen (`IntersectionObserver`). Turned off when the visitor prefers reduced motion. |
| Slide viewer | Buttons, ←/→ keys and swipe; loads `assets/slides/slide-NN.jpg` and preloads the neighbours |
| Email links | Clicking any `mailto:` link also copies the address and shows a toast. This helps on devices with no mail app. |
| Lightbox | Any element with `data-full="<image>"` opens that image full screen. Esc or a click closes it. |

---

## Conventions

- **File names:** documents use `LamaDreik_<Name>.pdf`. Images, slides and certificates use lowercase, hyphenated names.
- **Images:** use JPG for photos and document pages. Give `<img>` width/height or a fixed aspect ratio, and use `loading="lazy"` below the first screen.
- **Accessibility:** every image needs meaningful `alt` text, and icon-only buttons need an `aria-label`. Keep the "Skip to content" link and the visible focus outlines.
- **Links to files:** open in a new tab with `target="_blank" rel="noopener"`.
- **Privacy:** don't put third-party contact details (emails, phone numbers) in the page text.

---

## Deployment

1. Commit the changes on `main`.
2. Push: `git push origin main`.
3. GitHub Pages rebuilds automatically. Check the live site after a minute or two.

If a changed image or file still shows its old version, the browser is using a saved copy. Add or raise a `?v=` number on its link in `index.html`.
