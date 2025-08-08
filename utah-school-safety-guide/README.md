# Utah School Safety Guide (Expo)

A functional mobile app that organizes and displays the **Emergency Preparedness Planning Guide for Utah Public Schools (Sept 2021)** by category, with page-jump navigation, bookmarks, and quick search.

## What it does

- Home screen with the big buckets (Policy, Planning Guidelines, Appendices, Glossary)
- Section lists with titles mapped to the PDF pages
- In-app PDF reader using a WebView that jumps right to the correct page
- Bookmarks saved with AsyncStorage
- Simple title search

> The full guide remains hosted by the Utah State Board of Education. This app displays it in-app and jumps by page anchors, so you always see the latest official text.

## Run it

1) Install Node.js LTS
2) Install the Expo CLI: `npm i -g expo`
3) In this folder, run: `npm i`
4) Start: `npm start`
5) Press **i** (iOS) or **a** (Android) to run in a simulator, or scan the QR code with Expo Go on your phone.

## Notes

- The app uses a WebView to render the PDF via the browser's built-in PDF support. If a particular Android device can't render PDFs in WebView, the app will offer to open the PDF in the default browser instead.
- The table of contents JSON includes the major sections and the starting page for each (1-indexed, matching the PDF viewer's `#page=` parameter).
