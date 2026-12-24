# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0] - 2026-12-24

A major version, because of the breaking change below.

### Breaking

- One theme only: **Purple Premium Islands**. The "Dark Purple" theme is removed and "Dark Purple Islands" is renamed. If you had either one selected, VS Code falls back to its default theme after the update; pick **Purple Premium Islands** under **Preferences: Color Theme**. The extension ID `lazerg.vscode-dark-purple-theme` is unchanged, so the update arrives as usual
- Rename any `workbench.colorCustomizations` or `editor.tokenColorCustomizations` blocks scoped to `[Dark Purple]` or `[Dark Purple Islands]` to `[Purple Premium Islands]`

### Changed

- Display name is now **Purple Premium** (formerly Dark Purple Islands / Dark Purple Revived); the old names stay as keywords
- The theme is one self-contained file, `themes/purple-premium-islands-color-theme.json`
- Purple accents from one small scale: strong `#A66BE0` for focus lines and active indicators, text `#B98AEC` for links and picker group labels, fill `#713A91` for focused list rows, subtle `#4B3970` for unfocused selection and active items, a hover wash, `#E3D6F5` for text on buttons, and `#D9A6FF` / `#EBD1FF` for matched letters. Window and card colors, syntax colors, editor selection, find matches, badges and the cursor are unchanged
- Active editor tabs are marked with a top line instead of an underline in both groups (`tab.activeBorderTop` `#A66BE0`, `tab.unfocusedActiveBorderTop` `#784299`). With the modern UI's connected tabs, VS Code only reads these from user color customizations; README and SETUP.md show the block to add
- The focused setting row uses a light 30% wash
- Without floating cards (modern UI off or compact density), the activity bar gets a thin `#403F52` separator
- README and SETUP.md: one theme, the new names, how the theme looks with cards off, and the tab line block

## [1.1.0] - 2026-12-24

### Added

- `SETUP.md`: a prompt to paste into your own coding agent (Windows, macOS or Linux), plus manual steps, to reproduce the full look from the screenshot: theme, islands layout, JetBrains Mono, icon extensions, editor and Markdown settings, with backup, version checks, undo and troubleshooting

### Changed

- The extension's display name is now **Dark Purple Islands** (formerly Dark Purple Revived). The extension ID `lazerg.vscode-dark-purple-theme` and the theme names "Dark Purple Islands" and "Dark Purple" are unchanged, so installs and settings keep working. "dark purple revived" is a keyword, so the old name still finds it
- README: a new screenshot with a caption, a "Get this exact look" section that separates what the theme gives from what the settings and extensions add, the minimum VS Code version for each layout setting, and install notes for the GitHub release `.vsix` (the theme is not on Open VSX)

## [1.0.1] - 2026-12-24

### Changed

- Islands: the activity bar and the side bar are one card again (`modernActivityBar.*` use the card color), the editor tab strip uses the editor color, and the status bar uses the slightly darker `#2C2C3B`, as in the JetBrains theme
- Islands: `modernSideBar.border`, `modernActivityBar.border`, `modernPanel.border`, `editor.border` and `surface.border` are set explicitly to the card color so no card gets a default outline
- Dark Purple: under the Modern UI layout the side bar, activity bar and panel cards blend into the window color and the editor is the one dark rounded card
- Markdown (both variants): heading markers and list bullets are orange, heading text is blue-violet and regular weight, list item text and table text use the editor foreground, and table pipes are orange
- README: documented the floating-card requirements (`workbench.experimental.modernUI` on and `window.density.layout` set to `default`), the `workbench.sizeCustomizations` gap and radius settings, a "Recommended settings" block, and how the Dark Purple variant looks under the Modern UI

## [1.0.0] - 2026-12-09

### Added

- First release: a Visual Studio Code port of the [Dark Purple Revived](https://plugins.jetbrains.com/plugin/36236-dark-purple-revived) JetBrains theme, which continues Olga Berdnikova's [Dark Purple Theme](https://github.com/OlyaB/DarkPurpleTheme)
- Dark Purple Islands variant, built on the native Modern UI layout of VS Code (`modernUI.shellBackground`, `surface.*`)
- Dark Purple variant for the standard VS Code look
- Syntax highlighting for TextMate scopes (PHP, JavaScript, TypeScript, Python, HTML, XML, CSS, JSON, Markdown, YAML, Go, Rust, Java, Kotlin, shell) and semantic tokens
- Workbench colors for the editor, tabs, side bar, activity bar, panel, terminal (all 16 ANSI colors), status bar, title bar, lists, inputs, buttons, notifications, diff editor, Git decorations and more
- A dependency-free validation script, `scripts/validate-themes.mjs`

[Unreleased]: https://github.com/lazerg/VSCodePurplePremiumIslands/compare/v2.0.0...HEAD
[2.0.0]: https://github.com/lazerg/VSCodePurplePremiumIslands/compare/d5c768a...v2.0.0
[1.1.0]: https://github.com/lazerg/VSCodePurplePremiumIslands/compare/v1.0.1...d5c768a
[1.0.1]: https://github.com/lazerg/VSCodePurplePremiumIslands/compare/b5f8b6f...v1.0.1
[1.0.0]: https://github.com/lazerg/VSCodePurplePremiumIslands/tree/b5f8b6f
