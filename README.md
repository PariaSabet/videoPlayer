# Stream — OTT Player Demo

A Vue 3 + [HLS.js](https://github.com/video-dev/hls.js) adaptive-streaming video player. It demonstrates
real adaptive bitrate (ABR) streaming with a manual quality override, live playback telemetry
(bitrate / buffer / dropped frames), and a single component tree that re-flows for **desktop**, **mobile**,
and a 10-foot **TV** layout.

Originally a single-file CDN prototype, now refactored into a proper Vite project with TypeScript,
single-file components, and a reusable player composable.

## Tech stack

- **Vue 3** — Composition API with `<script setup>`
- **TypeScript** — strict mode
- **Vite** — dev server + build
- **hls.js** — HLS playback with adaptive bitrate (native HLS fallback on Safari/iOS)

## Getting started

```bash
npm install
npm run dev        # start the dev server (opens http://localhost:5173)
```

### Other scripts

```bash
npm run build      # type-check (vue-tsc) + production build to dist/
npm run preview    # preview the production build
npm run typecheck  # type-check only
```

## Project structure

```
src/
├── main.ts                      # app entry, mounts App + global styles
├── App.vue                      # layout, device/playlist state, provides the player
├── types.ts                     # shared types (Episode, QualityLevel, DeviceMode)
├── data/
│   └── playlist.ts              # demo HLS streams
├── composables/
│   ├── useHlsPlayer.ts          # owns the <video> + HLS.js instance + telemetry
│   └── playerKey.ts             # provide/inject key for the player
├── components/
│   ├── TopBar.vue               # brand + desktop/TV toggle
│   ├── VideoPlayer.vue          # video element, live badge, spinner, overlay
│   ├── PlayerControls.vue       # scrub bar, transport, quality menu
│   ├── NowMeta.vue              # now-playing title/metadata
│   ├── StatsStrip.vue           # bitrate / buffer / dropped-frame telemetry
│   └── PlaylistPanel.vue        # up-next list (rail in TV mode)
└── styles/
    └── global.css               # theme variables + base layout
```

## Architecture notes

- **`useHlsPlayer`** is the single source of truth for playback. It wraps one `<video>` element and an
  HLS.js instance, exposing reactive state (playback position, quality levels, telemetry) plus actions
  (`togglePlay`, `seek`, `setQuality`, …). The instance is created once in `App.vue` and shared with
  child components via `provide` / `inject`, so the controls and the stats strip stay in sync.
- **Layout adapts by device.** The same components reflow between a sidebar playlist (desktop), a stacked
  layout (mobile, `< 860px`), and a horizontal rail with always-visible controls (TV).

## Demo streams

Uses public test HLS streams from [Mux / video-dev](https://test-streams.mux.dev/). Swap them out in
`src/data/playlist.ts`.
