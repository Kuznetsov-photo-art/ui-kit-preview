# Inter for Storybook

Local copy of the Inter variable font so Storybook renders the same glyphs on every machine and loads nothing from Google Fonts.

- Source: npm package `@fontsource-variable/inter` 5.3.0 (Inter by The Inter Project Authors, SIL Open Font License 1.1, see `OFL.txt`).
- Files: `inter-latin-wght-normal.woff2` and `inter-cyrillic-wght-normal.woff2` (variable weight axis 100-900, upright).
- Served at `/fonts/` through the second `staticDirs` entry in `main.ts`; declared in `preview-head.html` with `unicode-range`.
- The package is not a dependency: fetch it once into a temporary folder with `npm pack @fontsource-variable/inter` and copy the two files from `files/`.
- The app itself loads Inter through `next/font/google`; these files are not part of `public/` and do not reach the app image.
