# BCA FY Office Administration — Interactive Syllabus & Exam Prep

An interactive, single-page study guide for the BCA First Year Office Administration (Microsoft Word) syllabus. It covers practical exercises and revision material for CIA (internal) and ESE (external) exam preparation.

## Syllabus coverage

- **CIA internal (Exercises 1–6, Videos 1–10):** Word menus, font and paragraph formatting, page borders, watermarks, headers and footers, equations, symbols, and tables.
- **ESE external (Exercises 7–11, Videos 11–20):** table formatting, bullets and numbering, illustrations, visiting card design, and mail merge.

## Features

- Interactive MS Word Ribbon explorer with tab, group, and feature paths.
- Four practice labs for formatting, borders and watermarks, table styles, and mail merge.
- Video playlist guide identifying relevant and out-of-syllabus topics.
- Searchable revision sheet and progress checklists saved in your browser.
- CIA, ESE, and full mock exam modes with multiple question types.

## Run locally

This is a static website. Open `index.html` in a browser, or start a local server from the repository root:

```bash
python -m http.server 8085
```

Then open [http://localhost:8085](http://localhost:8085).

## Deploy with GitHub Pages

The repository is already on GitHub, so you do not need to push it again to follow these steps.

1. Open the repository’s **Settings** tab.
2. In the sidebar, select **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Set the branch to **main** and the folder to **/(root)**, then click **Save**.
5. Wait for the Pages deployment to finish. GitHub will show the published URL in **Settings → Pages**. For this repository, it is expected to be [https://shubhamsanap7.github.io/FY-BCA-Office-Administration/](https://shubhamsanap7.github.io/FY-BCA-Office-Administration/).

The `.nojekyll` file is included to prevent GitHub Pages from running Jekyll over the static files. It does not enable or publish Pages by itself; the Pages source must still be configured in repository settings.
