# BCA FY Office Administration — Interactive Syllabus & Exam Prep

A single-page interactive web application covering the complete **BCA First Year Office Administration (Microsoft Word)** syllabus for both **CIA (Internal)** and **ESE (External)** exams.

## Syllabus Coverage

- **CIA Internal (Exercises 1–6, Videos 1–10)**
  - Ex 1: Word Menus & Submenus (Ribbon Interface, Backstage)
  - Ex 2: Font Formatting (`Home → Font`, `Ctrl+D`, Calibri 11 pt, max 1638 pt)
  - Ex 3: Paragraph Formatting (Alignment, Indentation, Line Spacing)
  - Ex 4: Page Border, Watermark (`Design`) & Header/Footer (`Insert`)
  - Ex 5: Equations (`Alt+=`) & Symbols (Greek letters)
  - Ex 6: Tables — Inserting a Mark Sheet (`Insert → Table`, `Tab` for new row)
- **ESE External (Exercises 7–11, Videos 11–20)**
  - Ex 7: Table Formatting & Table Styles (`Table Tools → Design`, Banded Rows)
  - Ex 8: Bullets & Numbering (`Home → Paragraph`, `Ctrl+Shift+L`)
  - Ex 9: Illustrations (`Insert → Pictures / SmartArt / Chart`)
  - Ex 10: Visiting Card Design (Layout + Shapes & Text Boxes)
  - Ex 11: Mail Merge (`Mailings` tab, Main Document, Data Source, Merge Fields)

## Features

- **Interactive MS Word Ribbon Explorer**: Inspect every tab, group, and tool with exact `Tab → Group → Feature` paths and exam tips.
- **4 Hands-On Interactive Labs**: Live Font/Paragraph/List sandbox, Watermark & Page Border previewer, Table Styles & Banded Rows tester, and a Mail Merge simulator.
- **Video Playlist Guide (Videos 1–20)**: Clearly flags must-watch videos vs. off-syllabus videos to skip (References, Review, View).
- **Checklists & Searchable Revision Sheet**: Track mastery in `localStorage` and search shortcuts/paths.
- **Interactive Exam Simulator**: CIA, ESE, and Full Mock Exam modes with MCQs, True/False, and Fill-in-the-Blank questions.

## Run Locally

Open `index.html` directly in your browser, or serve it with any static server:

```bash
python -m http.server 8085
```

Then visit `http://localhost:8085`.

## Deploy to GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages** and select the `main` branch (`/` root).
3. `.nojekyll` is already included for instant static hosting.
