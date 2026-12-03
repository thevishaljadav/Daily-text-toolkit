# Daily Text Toolkit (DTT)

A **free, privacy-first, offline text toolbox** for students, developers, writers and anyone who works with text daily.

## Features
- Live word, Unicode character, line and reading-time counter
- Uppercase, lowercase and title case
- Trim lines, remove duplicate lines, sort lines and normalize spaces
- JSON formatter and minifier with error handling
- Copy, download, undo and local draft autosave
- Responsive layout, no login, no analytics, no dependencies
- Offline caching after first HTTPS visit

## Run locally
Open `index.html` in a browser, or use `python3 -m http.server 8000` and visit http://localhost:8000.

## Test
Run `node test.js` to execute the built-in logic assertions.

## Publish
Open repository Settings → Pages → Deploy from a branch → main → /(root). Wait for GitHub Pages to publish.

## Privacy
Text processing stays in the browser. Drafts are saved in localStorage on your device, so avoid entering sensitive text on shared devices. Static application assets are fetched when loading or updating the app.

## Brand
DTT is a text-only logo. No external image or font downloads.

## License
MIT. See [LICENSE](LICENSE). Issues and pull requests are welcome.

## GitHub topics
text-tools, word-counter, json-formatter, javascript, offline-first, productivity, github-pages