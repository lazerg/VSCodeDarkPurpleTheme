# Purple Premium for VS Code

A VS Code colour theme extension, display name "Purple Premium", ID `lazerg.vscode-dark-purple-theme` (formerly Dark Purple Islands / Dark Purple Revived), ported from the Dark Purple Revived JetBrains theme. One maintainer plus an agent; no outside contributors.
One theme: **Purple Premium Islands**, dark rounded cards on a lighter purple window, with purple accents.
Everything lives in one self-contained file, `themes/purple-premium-islands-color-theme.json`: workbench colours, `tokenColors` and `semanticTokenColors`. No `"include"`.

## Layout

- `themes/purple-premium-islands-color-theme.json`: the theme; `"name"` must equal the label in `package.json`.
- `package.json`: manifest; `contributes.themes` has one entry, label "Purple Premium Islands". Never change `name` or `publisher`: they are the Marketplace ID.
- `scripts/validate-themes.mjs`: dependency-free validator for the theme and the manifest.
- `scripts/theme-color-ids.json`: every colour ID the validator accepts (`reference` = VS Code's theme colour reference, `sourceRegistered` = IDs found only in VS Code source).
- `.vscode/launch.json`: "Run Extension" launch config for the Extension Development Host.
- `.github/workflows/ci.yml`: validates and packages on every push to `main` and on pull requests.
- `.github/workflows/publish.yml`: manual Marketplace publish (Trusted Publishing, OIDC, tied to the repository name). Only the maintainer runs it.
- `README.md`: user-facing docs. `SETUP.md`: copy-paste agent prompt and manual steps for the full look in the README screenshot.
- `CHANGELOG.md`: Keep a Changelog format, newest version first.
- `images/icon.png`: Marketplace icon. `images/screenshot-islands.png`: README screenshot, excluded from the VSIX.
- `.vscodeignore`: what stays out of the VSIX. `CLAUDE.local.md` (gitignored): machine-specific notes.

## Commands

- Validate: `node scripts/validate-themes.mjs` (same as `npm run validate`). Must print `OK`.
- Package: `npm run package` (validates, then `npx --yes @vscode/vsce package`) → `vscode-dark-purple-theme-<version>.vsix` in the repo root.
- Install the build locally: `code --install-extension vscode-dark-purple-theme-<version>.vsix --force`, then ask the maintainer to restart VS Code fully.
- Try without installing: open the repo in VS Code and press `F5` ("Run Extension"); pick **Purple Premium Islands** with **Preferences: Color Theme**.

## Colour roles

| Role | Keys | Value |
| --- | --- | --- |
| Window / shell | `modernUI.shellBackground`, `titleBar.activeBackground` | `#2F2F40` |
| Card | `surface.background`, `sideBar.background`, `panel.background`, `editor.background` | `#1D1D26` |
| Card borders | `surface.border`, `modernSideBar.border`, `modernActivityBar.border`, `modernPanel.border`, `editor.border` | `#1D1D26` |
| Status bar | `statusBar.background` | `#2C2C3B` |
| Tab strip | `editorGroupHeader.tabsBackground` / `connectedTabsBackground` / `tabsBorder` | `#1D1D26` / `#1D1D26` / `#403F52` |
| Separator with cards off | `activityBar.border` | `#403F52` |

- Accent scale, reuse it for every accent: strong `#A66BE0` (lines, indicators), text `#B98AEC` (accent text, 4.5:1 on card and window), fill `#713A91` (list and menu selection; buttons `#6B388F`), fill hover `#784299`, subtle `#4B3970` (unfocused selection, active items; list hover `#4B3970B3`, settings row hover `#4B39704D`), on-fill `#E3D6F5` (text on buttons), match `#D9A6FF` / focus match `#EBD1FF`. Never purple: surfaces, syntax, editor selection, find, errors, git, diff, ANSI.
- JetBrains source values: `resources/theme/DarkPurpleIslands.theme.json` (UI) and `resources/theme/darkPurpleScheme.xml` (syntax) in github.com/OlyaB/DarkPurpleTheme; read them with `gh api repos/OlyaB/DarkPurpleTheme/contents/<path>`. `MainWindow.background` → shell, `ToolWindow.background` and `Island.borderColor` → card; the status bar inherits the `"*"` background `#2C2C3B`.

## Modern UI rules (learned the hard way)

- Floating cards exist only when `workbench.experimental.modernUI` is `true` AND `window.density.layout` is `"default"`. A theme cannot switch either on, so never try to fix a flat layout in the theme file.
- Gap size and corner radius are user settings (`workbench.sizeCustomizations`: `panels.spacing`, `panels.cornerRadius`). A theme or extension cannot ship them.
- The activity bar and primary side bar are one card, and the activity bar carries the rounded left corners. Keep `modernActivityBar.*` in the card colour: in the window colour, the side bar loses its rounded corners.
- The editor tab strip's separator and connected-tab outline use `modernPanel.border`, unless `editorGroupHeader.tabsBorder` or `tab.border` is set; those win (the theme sets `tabsBorder`).
- `modernEditorTab.*` falls back to `modernTab.*`. `modernTab.activeBackground` is subtle, so keep `modernEditorTab.activeBackground` explicitly at `#1D1D26` or the active editor tab turns purple.
- On connected tabs, the legacy `tab.*` accent keys (`tab.activeBorderTop`, `tab.unfocusedActiveBorderTop`) only take effect from the user's `workbench.colorCustomizations`; VS Code ignores theme values there (`modernTabColorCustomizations.ts`, `getColorCustomization`). Keep them in the theme for the classic layout and document the user block in README and SETUP.md. Underlines (`tab.activeBorder`, `tab.unfocusedActiveBorder`) stay transparent.
- Never give the status bar the same colour as the window: it merges with the gap above it into one band.
- Separators with cards off: `activityBar.border` is skipped in the floating layout, so it may be visible. Do not make `sideBar.border`, `panel.border` or `editorGroup.border` visible: they also paint in the card layout (SCM view, comment and multi-diff widgets, the editor part frame). In compact density the side bar edge uses `modernSideBar.border`, which is also the floating card frame.
- Markdown token colours follow PhpStorm: heading markers orange `#E6967A`, heading text `#93A6F5` regular, list bullets and numbers `#E6967A` with item text `#C9C9D1`, table pipes `#E6967A`, inline code `#62A362`.
- Add a colour ID to `scripts/theme-color-ids.json` only after confirming it exists in VS Code's theme colour reference or source. Never add an ID just to silence the validator.

## Verifying a change

- An agent cannot see the editor. Before calling visual work done, ask the maintainer for screenshots and wait: the normal layout with two editor groups, `window.density.layout: "compact"`, and `workbench.experimental.modernUI: false`, plus close-ups of whatever changed.
- Screenshot pixels are shifted by the display's colour profile. Compare screenshot against screenshot, never screenshot against the hex in the file.
- To check a token's TextMate scope, ask the maintainer to run **Developer: Inspect Editor Tokens and Scopes** with the cursor on it.

## Validator gotchas

- `validate-themes.mjs` pins the version: `expect.version` and the CHANGELOG `## [x.y.z]` check must both match `package.json`. Bump all three together.
- `README.md` must start with `# Purple Premium` and contain the `package.json` `description` word for word.
- `.vscodeignore` must keep `images/screenshot-*.png`, `SETUP.md`, `CLAUDE.md`, `CLAUDE.local.md` and `.claude/**` out of the VSIX. vsce rewrites relative README links to `github.com/lazerg/VSCodePurplePremiumIslands/{raw,blob}/HEAD/...`, so they only work once on `main`.

## Boundaries

- Theme work happens in this repo only. The maintainer's personal VS Code settings are separate: edit them only when asked, and back up `settings.json` first.
- Never merge, tag, create a release, push or publish unless the maintainer asks in that conversation; the maintainer runs `publish.yml`.
- Never commit `.vsix` files (they are in `.gitignore`).
- Commit subjects: short imperative sentence, no prefix (see `git log`).
- Keep the credit to Olga Berdnikova, the LICENSE, and the JetBrains plugin's real name "Dark Purple Revived" unchanged.

## Release checklist

1. Bump `version` in `package.json` and `expect.version` plus the CHANGELOG check in `scripts/validate-themes.mjs`.
2. Move `## [Unreleased]` into a dated `## [x.y.z]` entry; update the compare links at the bottom of `CHANGELOG.md`.
3. Build the VSIX, then update SETUP.md's pinned release URL and its SHA-256 to that exact file; upload that same file to the release.
4. Re-read `README.md` and `SETUP.md`: every version, colour, name and setting must still be true.
5. `node scripts/validate-themes.mjs` prints `OK`; `npm run package` succeeds.

## Keeping this file alive

- When the maintainer corrects the same thing twice, or a change teaches something new about VS Code's behaviour, add one line here in the same change.
- Keep it under 200 lines; move long routines into a skill after asking the maintainer.
