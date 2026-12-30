# Ugo Roccamatisi: personal website

Source for [ugo-roccamatisi.github.io](https://ugo-roccamatisi.github.io), a
bilingual personal site: machine learning applied to physical systems, with
articles, projects and coursework.

## Structure

```text
.
├── index.html           # Single-page site, French and English
├── assets/css/site.css  # Styling
├── assets/js/site.js    # Language switch and direct links to a project
├── assets/fonts/        # Source Sans 3 (SIL Open Font License)
    Icons in the sidebar: Font Awesome Free 6 (CC BY 4.0), inlined in index.html
├── images/              # Portrait and project figures
├── videos/              # Short project demonstrations
└── docs/                # Articles and reports (PDF)
```

## Preview locally

No build step is required:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Content notes

- Airbus flight data and fitted thesis parameters are not included.
- Group reports and partner-project figures remain subject to their original
  authors' and institutions' rights.
- Project repositories linked from the site contain the reproducible code when
  it can be shared publicly.
