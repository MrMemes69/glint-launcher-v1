# Source code guide

This folder contains Flint’s React interface. Flint is a browser preview of a
Minecraft launcher, not a desktop launcher: settings and instance details are
saved in the browser, but this code does not install or start Minecraft.

## How the app starts

1. [`main.tsx`](./main.tsx) loads the global styles and mounts React.
2. [`App.tsx`](./App.tsx) owns the shared app state, navigation, and overlays.
3. `App` renders the page, layout, and feature components that make up the
   selected screen.

Pages are selected with the sidebar. The `view` state in `App.tsx` decides which
page to show. The Modpacks page stays mounted while hidden so its search and
source selections are not reset when you visit another page. Keyboard shortcuts
also switch pages: `Alt+1` through `Alt+4` open Home, Instances, Modpacks, and
Activity; `Alt+,` opens Settings.

## Parent and child map

Arrows show which component renders another component. Some shared components,
such as `Icon` and `BlockIcon`, are used in many branches.

```text
main.tsx
└── App
    ├── LauncherSidebar
    ├── page area
    │   ├── HomePage
    │   │   ├── SelectedInstanceBanner
    │   │   └── Noticeboard
    │   │       └── NewsArtwork
    │   ├── InstancesPage
    │   │   └── InstanceRow (one per visible instance)
    │   ├── ModpacksPage
    │   │   └── PackBrowser
    │   │       └── PackImage (one per pack card)
    │   ├── ActivityPage
    │   └── SettingsPage
    │       └── SettingsPanel
    │           ├── MemoryDial
    │           ├── ToggleSwitch
    │           └── BlockIcon
    ├── LaunchDock
    │   └── InstancePicker
    └── conditional dialogs
        ├── InstanceEditor
        │   └── Modal
        │       ├── InstanceIconGallery
        │       └── InstanceContent
        ├── PackDetails inside Modal
        │   └── PackImage
        ├── article content inside Modal
        ├── launch preview inside Modal
        └── account details inside Modal
```

`InstanceEditor` also uses `MemoryDial`, `ToggleSwitch`, `BlockIcon`, and other
shared controls. `IconLabel` is a small wrapper that puts an `Icon` beside text.
The article, launch preview, and account dialogs are currently written directly
in `App`; they are not separate components.

## Folder guide

```text
src/
├── App.tsx
├── main.tsx
├── _img-component/   Rendered component screenshots and their gallery guide
├── components/       Reusable visual controls
├── data/             Default instances, settings, pages, and noticeboard items
├── features/
│   ├── instances/    Instance editor, picker, row, and file metadata UI
│   ├── modpacks/     Pack browser/details, images, API helpers, and types
│   └── settings/     Settings controls and panel
├── layout/           Sidebar and bottom launch dock
├── pages/            Page components, grouped by page
├── utils/            Small helpers, such as browser storage access
├── styles.ts         Shared class names and small display helpers
├── types.ts          Shared TypeScript data shapes
└── index.css         Global styles
```

### Pages

- [`pages/Home/`](./pages/Home/) holds [`HomePage.tsx`](./pages/Home/HomePage.tsx),
  [`SelectedInstanceBanner.tsx`](./pages/Home/SelectedInstanceBanner.tsx), and
  [`Noticeboard.tsx`](./pages/Home/Noticeboard.tsx).
- [`pages/Instances/`](./pages/Instances/) displays the instance library.
- [`pages/Modpacks/`](./pages/Modpacks/) connects the Modpacks page to the pack
  browser.
- [`pages/Activity/`](./pages/Activity/) displays changes and downloads from the
  current session.
- [`pages/Settings/`](./pages/Settings/) connects the settings page to its
  controls.

### Features and shared components

- [`features/instances/`](./features/instances/) contains the pieces specific to
  instance setup. `InstanceEditor` owns the draft while editing and passes
  updates to `InstanceIconGallery` and `InstanceContent`.
- [`features/modpacks/`](./features/modpacks/) contains the Modrinth browsing
  flow. `PackBrowser` searches; selecting a pack asks `App` to open
  `PackDetails` in a `Modal`. The API requests and response types are in
  `modrinth.ts`.
- [`features/settings/`](./features/settings/) contains the settings panel and
  its control definitions.
- [`components/`](./components/) contains shared building blocks: icons, the
  modal, the memory control, the toggle, and the instance block icon.
- [`layout/`](./layout/) contains the persistent navigation sidebar and launch
  dock.

## How state and interactions connect

`App` owns information used across pages: the current page, saved instances,
selected launch target, preferences, memory, notices, activity, and which
dialogs are open. It reads stored values through
[`utils/storage.ts`](./utils/storage.ts) and persists them in browser
`localStorage`.

The usual data flow is:

1. A parent passes data and callbacks to a child as props.
2. The child displays the data and handles its own short-lived UI state, such
   as an open picker or text filter.
3. When a user makes a change, the child calls a callback supplied by its
   parent.
4. The parent updates shared state; React passes the new value back down.

For example, `LaunchDock` passes the selected instance to `InstancePicker`.
When an instance is chosen, the picker calls its `change` callback. `App`
updates the selected ID, which updates the dock and Home banner.

Some features manage their own work locally. The Modrinth components fetch
catalog data and releases; `PackDetails` handles the archive download. The
instance editor keeps an unsaved draft until the user chooses to save it.

## Where to make a change

- Change a page’s layout or text in that page’s folder.
- Change a Home sub-section in `pages/Home/`, not in the app shell.
- Change instance editing or picking in `features/instances/`.
- Change modpack browsing or downloads in `features/modpacks/`.
- Change settings controls in `features/settings/`.
- Change a control reused across pages in `components/`.
- Change the sidebar or bottom launch area in `layout/`.
- Change sample content or defaults in [`data/launcher.ts`](./data/launcher.ts).
- Change shared data shapes in [`types.ts`](./types.ts).
- Change shared styling tokens in [`styles.ts`](./styles.ts); page-specific
  styling remains with the page markup and [`index.css`](./index.css).

When adding a component, put it next to the page or feature it belongs to.
Promote it to `components/` only if multiple unrelated areas reuse it. Keep
cross-page state and navigation in `App`; keep temporary UI state inside the
component that uses it. This keeps the parent-child relationships easy to
follow without creating a deeply nested folder tree.

For rendered examples of pages, components, and dialogs, see the
[`_img-component/` gallery](./_img-component/README.md).
