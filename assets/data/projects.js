/* Software projects data — edit this file to add/update projects (newest first).
   Fields: name, tagline, description (may contain HTML), status (e.g. "Released"),
   year, version?, tags[] (tech/topic chips), install? (one-line command shown with a copy button),
   image? (screenshot URL), links: [{ label, url }] */
const PROJECTS_DATA = [
  {
    "name": "Offline TeX Editor",
    "tagline": "A LaTeX editor that runs on your own machine and opens in your browser.",
    "description": "Edit, recompile with <code>latexmk</code>, and preview the PDF side by side with two-way SyncTeX — fully offline, with no accounts and no cloud. Includes autocompletion for labels, citations and commands, project-wide search and replace, a document outline, plain-language compile-error hints, a word-level diff between compiles, and a built-in Git panel with one-click sync to GitHub.",
    "status": "Released",
    "year": "2026",
    "version": "v0.5.0",
    "tags": ["Python", "LaTeX", "Open source", "MIT License"],
    "install": "pip install offline-tex-editor",
    "image": "https://offline-tex-editor.github.io/assets/welcome.jpg?v=ffc64138b8",
    "links": [
      { "label": "Website", "url": "https://offline-tex-editor.github.io/" },
      { "label": "GitHub", "url": "https://github.com/offline-tex-editor/offline-tex-editor" },
      { "label": "PyPI", "url": "https://pypi.org/project/offline-tex-editor/" }
    ]
  }
];
