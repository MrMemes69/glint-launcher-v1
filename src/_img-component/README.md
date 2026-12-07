# Component screenshot gallery

These screenshots show the current Flint browser preview. They are visual
examples, not separate component demos: reusable controls such as icons and
switches are shown inside the pages or dialogs that use them. The Modrinth
catalog images use live results, so their contents may change.

## Quick links

[App shell](#app-shell-and-navigation) ·
[Pages](#pages-and-home-sections) ·
[Instance setup](#instance-setup) ·
[Modpacks](#modpack-browsing) ·
[Settings and dialogs](#settings-and-dialogs) ·
[Shared helpers](#shared-visual-helpers)

## App shell and navigation

| Component | Purpose | Screenshot |
|---|---|---|
| `App` | Connects the pages, shared state, navigation, and dialogs. | [![App on Home](./app-home.png)](./app-home.png) |
| `LauncherSidebar` | Switches pages and opens the profile or new-instance flow. | [![Launcher sidebar](./launcher-sidebar.png)](./launcher-sidebar.png) |
| `LaunchDock` | Shows the chosen instance and the main launch controls. | [![Launch dock](./launch-dock.png)](./launch-dock.png) · [picker open](./launch-dock-picker-open.png) |
| `InstancePicker` | Searches and selects an instance for the launch dock. | [![Instance picker](./instance-picker.png)](./instance-picker.png) |

## Pages and Home sections

| Component | Purpose | Screenshot |
|---|---|---|
| `HomePage` | Arranges the selected instance banner and noticeboard. | [![Home page](./home-page.png)](./home-page.png) |
| `SelectedInstanceBanner` | Summarizes the instance selected for play and shortcuts to its files. | [![Selected instance banner](./selected-instance-banner.png)](./selected-instance-banner.png) |
| `Noticeboard` | Filters and displays launcher notes, Minecraft news, and guides. | [![Noticeboard](./noticeboard.png)](./noticeboard.png) |
| `NewsArtwork` | Supplies the feature story's image, with a fallback if it cannot load. | [![News artwork](./news-artwork.png)](./news-artwork.png) |
| `InstancesPage` | Searches, filters, sorts, and lists saved instances. | [![Instances page](./instances-page.png)](./instances-page.png) |
| `InstanceRow` | Displays one instance and its edit and duplicate actions. | [![Instance row](./instance-row.png)](./instance-row.png) |
| `ModpacksPage` | Hosts the community modpack catalog. | [![Modpacks page](./modpacks-page.png)](./modpacks-page.png) |
| `ActivityPage` | Shows recent downloads and saved changes. | [![Activity page](./activity-page.png)](./activity-page.png) |
| `SettingsPage` | Introduces and hosts the launcher preferences. | [![Settings page](./settings-page.png)](./settings-page.png) |

## Instance setup

| Component | Purpose | Screenshot |
|---|---|---|
| `InstanceEditor` | Edits an instance through its configuration tabs. | [![Instance editor](./instance-editor.png)](./instance-editor.png) |
| `InstanceIconGallery` | Lets the user choose an icon for an instance. | [![Instance icon gallery](./instance-icon-gallery.png)](./instance-icon-gallery.png) |
| `InstanceContent` | Tracks metadata for mods, packs, shaders, and worlds. | [![Mods and packs](./instance-mods-packs.png)](./instance-mods-packs.png) |
| `MemoryDial` | Adjusts the maximum Java memory allocation. | [![Memory dial](./memory-dial.png)](./memory-dial.png) |
| `ToggleSwitch` | Reusable on/off control, shown with the pre-launch setting. | [![Toggle switch](./toggle-switch.png)](./toggle-switch.png) |

The editor's other tabs are shown here:

- [Game version](./instance-game-version.png)
- [Worlds and files](./instance-worlds-files.png)
- [Java and memory](./instance-java-memory.png)
- [Launch settings](./instance-launch-settings.png)
- [Console and logs](./instance-console-logs.png)
- [Advanced settings](./instance-advanced.png)
- [Import and export](./instance-import-export.png)

## Modpack browsing

| Component | Purpose | Screenshot |
|---|---|---|
| `PackBrowser` | Searches and filters community modpacks. | [![Pack browser results](./pack-browser-results.png)](./pack-browser-results.png) · [pack card](./pack-card.png) |
| `PackImage` | Displays a pack's artwork or a fallback icon. | [![Pack image](./pack-image.png)](./pack-image.png) |
| `PackDetails` | Shows compatible releases and the download option. | [![Pack details](./pack-details.png)](./pack-details.png) |

## Settings and dialogs

| Component | Purpose | Screenshot |
|---|---|---|
| `SettingsPanel` | Groups preferences into categories and presents their controls. | [![Settings panel](./settings-panel.png)](./settings-panel.png) |
| `SettingsPanel: memory` | Shows the Java memory, runtime, and options settings. | [![Memory settings](./settings-memory.png)](./settings-memory.png) |
| `SettingsPanel: accounts` | Shows the local profile information. | [![Account settings](./settings-accounts.png)](./settings-accounts.png) |
| `SettingsPanel: diagnostics` | Shows logging choices and configuration tools. | [![Diagnostics settings](./settings-diagnostics.png)](./settings-diagnostics.png) |
| `Modal` | Shared dialog frame used for account, launch, and pack details. | [![Account details dialog](./account-details-modal.png)](./account-details-modal.png) |
| Launch preview dialog | Explains why the browser preview cannot start Minecraft. | [![Launch preview dialog](./launch-preview-modal.png)](./launch-preview-modal.png) |
| Pack details dialog | Places `PackDetails` inside the shared `Modal`. | [![Pack details dialog](./pack-details-modal.png)](./pack-details-modal.png) |

## Shared visual helpers

| Component | Purpose | Example in context |
|---|---|---|
| `BlockIcon` | Displays the selected Minecraft-style instance icon. | [![Block icon in the selected-instance banner](./selected-instance-banner.png)](./selected-instance-banner.png) |
| `Icon` | Draws the small interface symbols used throughout the app. | [![Icons in the launcher sidebar](./launcher-sidebar.png)](./launcher-sidebar.png) |
| `IconLabel` | Pairs an icon with a short label in controls and settings. | [![Icon labels in settings](./settings-panel.png)](./settings-panel.png) |

These are visual helpers, so their screenshots show them in real UI context
rather than as standalone components.

`main.tsx` starts the React app and has no visible component to screenshot.
