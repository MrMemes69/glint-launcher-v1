# Flint Launcher

Flint is a browser-based preview of a Minecraft launcher interface. It lets you
manage sample instance configurations, adjust saved launcher preferences, and
browse and download modpack archives from Modrinth.

> **Preview limitation:** This is not a desktop game launcher. It does not
> install or start Minecraft, authenticate Microsoft accounts, manage Java
> runtimes, or apply the saved configurations to game files. Instance data and
> preferences are stored locally in your browser. Modpack archives downloaded
> from Modrinth are not installed.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

```sh
npm install
npm run dev
```

Vite prints a local URL in the terminal. Open it in your browser to use the
preview.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run format` | Format project files with Oxfmt |

## Build

```sh
npm run build
```

The generated site is written to `dist/`. Deploy that directory to a static
hosting provider to publish the browser preview.

## Project structure

- `src/App.tsx` — app state, navigation, and shared page coordination.
- `src/pages/` — one folder per page. `Home/` contains the home page, selected
  instance banner, and noticeboard.
- `src/features/` — instance, settings, and modpack workflows.
- `src/components/` — reusable visual controls such as icons, dialogs, and
  switches.
- `src/layout/` — the launcher sidebar and bottom launch dock.
- `src/data/` — sample instances, settings, and noticeboard content.
- `src/types.ts`, `src/styles.ts`, and `src/utils/` — shared types, styles, and
  small helpers.

## Notes

- The modpack catalog uses the public Modrinth API. The CurseForge option links
  to its website; it is not integrated into the preview.
- Some settings describe desktop-launcher behavior and are saved as
  configuration only.
- The preview loads its font from Google Fonts.

## License

No license has been selected for this repository yet. Unless a license is
added, standard copyright restrictions apply to reuse and redistribution.
