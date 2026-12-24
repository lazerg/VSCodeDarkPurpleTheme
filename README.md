# Dark Purple Islands

A dark theme in purple tones, kept up to date for current Visual Studio Code.

Formerly Dark Purple Revived.

![VS Code with the Dark Purple Islands theme: dark rounded panels for the file tree, two editors and a terminal, floating on a lighter purple window](images/screenshot-islands.png)

*Dark Purple Islands with the full setup from [SETUP.md](SETUP.md). The status bar buttons on the right are personal and not part of the setup.*

It is a port of the [Dark Purple Revived](https://plugins.jetbrains.com/plugin/36236-dark-purple-revived) theme for JetBrains IDEs, so if you like how PhpStorm or WebStorm look in purple, VS Code can look the same. Every color, from the window chrome to the syntax highlighting, comes from the JetBrains theme files.

## Pick your look

You get two variants. They share the same syntax colors, so code looks identical in both. Only the window around it differs.

| Variant | What it looks like |
| --- | --- |
| **Dark Purple Islands** | Dark rounded "islands" (side bar, editor, panel) floating on a lighter purple window, like the new JetBrains UI. This is the one in the screenshot, with the settings from [Get this exact look](#get-this-exact-look). |
| **Dark Purple** | A dark rounded editor on the purple window, with the side bars blending into the background. Switch to compact density for a fully flat look. |

To switch, open the Command Palette (`Cmd+Shift+P` or `Ctrl+Shift+P`), run **Preferences: Color Theme** and pick a variant.

## Install

1. Open the Extensions view in VS Code.
2. Search for **Dark Purple Islands** and click **Install**. You can also open it on the [Marketplace](https://marketplace.visualstudio.com/items?itemName=lazerg.vscode-dark-purple-theme).
3. Run **Preferences: Color Theme** and pick **Dark Purple Islands** or **Dark Purple**.

You need VS Code 1.129 or newer for the islands; older versions get the colors with a flat layout.

If the Marketplace shows a version older than 1.0.1, or you use an editor that installs from Open VSX (VSCodium, Cursor, Windsurf), download the `.vsix` from the [latest GitHub release](https://github.com/lazerg/VSCodeDarkPurpleTheme/releases/latest) and run **Extensions: Install from VSIX...**. The theme is not on Open VSX.

Prefer to build it yourself? Clone this repository, run `npm run package`, then `code --install-extension vscode-dark-purple-theme-1.0.1.vsix`. To try it without installing, open the repository in VS Code and press `F5`.

## Get this exact look

**The theme alone** gives you the colors: the purple window, the dark editor and side bar, and the syntax highlighting. Everything else in the screenshot comes from VS Code settings and two icon extensions:

- the floating islands with gaps and rounded corners (VS Code layout settings)
- the JetBrains Mono font, larger line height and no ligatures
- JetBrains-style file icons and UI icons (two extensions)
- a quieter editor: no minimap, no bracket colors, sticky scroll, a ruler at 120
- calmer Markdown editing: word wrap, no rulers or guides

**[SETUP.md](SETUP.md)** has all of it, as a prompt you can paste into your own coding agent (Windows, macOS or Linux) or as steps to follow by hand.

In a hurry? These four lines give you the floating islands. Paste them into your user `settings.json`:

```json
{
  "workbench.colorTheme": "Dark Purple Islands",
  "workbench.experimental.modernUI": true,
  "window.density.layout": "default",
  "workbench.sizeCustomizations": {
    "panels.spacing": 6,
    "panels.cornerRadius": 8
  }
}
```

- `workbench.experimental.modernUI` (VS Code 1.129+) switches on the card layout. It is on by default in current VS Code, but it is rolled out through an experiment, so on some installs it can still be off.
- `window.density.layout` (1.136+) must be `"default"`. With `"compact"` the cards lose their gaps and rounded corners and everything looks flat.
- `workbench.sizeCustomizations` (1.147+) is optional. `panels.spacing` sets the gap between cards (0 to 16, default 4) and `panels.cornerRadius` sets how round they are (0 to 8, default 8).

A theme can't change any of these for you. If your window looks flat, check them first, then quit and restart VS Code.

## How the Islands variant works

It uses the native Modern UI layout of VS Code. There is no injected CSS and no helper extension. The theme only sets the color keys that layout provides:

| Color key | Value | Role |
| --- | --- | --- |
| `modernUI.shellBackground` | `#2F2F40` | the lighter window background that shows between the islands |
| `surface.background`, `editor.background`, `sideBar.background`, `panel.background` | `#1D1D26` | the dark island surfaces |
| `surface.border` and the other card borders | `#1D1D26` | matched to the surfaces, so no card gets an outline |
| `modernActivityBar.*` | `#1D1D26` | the activity bar and the side bar form one island |
| `titleBar.*` | `#2F2F40` | the title bar sits on the window background |
| `statusBar.*` | `#2C2C3B` | the status bar is slightly darker than the window, as in PhpStorm |

These match the JetBrains Islands theme (`MainWindow.background`, `ToolWindow.background`, `Island.borderColor`).

## Credit

This is a community continuation of [Dark Purple Theme](https://plugins.jetbrains.com/plugin/12100-dark-purple-theme) by Olga Berdnikova ([OlyaB/DarkPurpleTheme](https://github.com/OlyaB/DarkPurpleTheme)). The original listing has not been updated since February 2022, so this project picks the theme up from there. All credit for the design goes to the original author.

## Links

- [Dark Purple Revived for JetBrains IDEs](https://plugins.jetbrains.com/plugin/36236-dark-purple-revived)
- [Original Dark Purple Theme by Olga Berdnikova](https://github.com/OlyaB/DarkPurpleTheme)
- [Report an issue](https://github.com/lazerg/VSCodeDarkPurpleTheme/issues)
- [Source code](https://github.com/lazerg/VSCodeDarkPurpleTheme)

## Contributing

```sh
node scripts/validate-themes.mjs   # checks theme files and manifest, no dependencies
npm run package                    # validates, then builds the .vsix with @vscode/vsce
```

The validator checks that every workbench color key exists in the official [theme color reference](https://code.visualstudio.com/api/references/theme-color) (`scripts/theme-color-ids.json`) and that every color is a valid `#RRGGBB` or `#RRGGBBAA` value.

The syntax colors live in `themes/dark-purple-color-theme.json`. The Islands theme includes that file and overrides the workbench colors, so the two variants cannot drift apart.

## License

[MIT](LICENSE). The theme builds on the MIT-licensed work of Olga Berdnikova.
