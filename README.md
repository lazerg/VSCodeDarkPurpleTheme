# Purple Premium

A dark theme in purple tones, kept up to date for current Visual Studio Code.

Formerly Dark Purple Islands / Dark Purple Revived.

![VS Code with the Purple Premium Islands theme: dark rounded panels for the file tree, two editors and a terminal, floating on a lighter purple window](images/screenshot-islands.png)

*Purple Premium Islands with the full setup from [SETUP.md](SETUP.md). The status bar buttons on the right are personal and not part of the setup.*

It is a port of the [Dark Purple Revived](https://plugins.jetbrains.com/plugin/36236-dark-purple-revived) theme for JetBrains IDEs, so if you like how PhpStorm or WebStorm look in purple, VS Code can look the same. The window and panel colors and the syntax highlighting come from the JetBrains theme files. The accents (selection, focus lines, active indicators, links and match highlights) are purple by design, so the theme reads as purple at a glance.

## What it looks like

There is one theme, **Purple Premium Islands**: dark rounded "islands" (side bar, editor, panel) floating on a lighter purple window, like the new JetBrains UI, with purple selection, focus lines and highlights.

The floating cards are drawn by VS Code's modern UI, which the theme can't switch on (see [Get this exact look](#get-this-exact-look)). With the modern UI off, or with `"window.density.layout": "compact"`, the theme still works but the layout is flat: the side bar, editor and panel share one dark color and sit edge to edge, with only thin lines where VS Code draws them (for example next to the activity bar).

## Install

1. Open the Extensions view in VS Code.
2. Search for **Purple Premium** and click **Install**. You can also open it on the [Marketplace](https://marketplace.visualstudio.com/items?itemName=lazerg.vscode-dark-purple-theme).
3. Run **Preferences: Color Theme** (`Cmd+Shift+P` or `Ctrl+Shift+P`) and pick **Purple Premium Islands**.

You need VS Code 1.129 or newer for the islands; older versions get the colors with a flat layout.

If the Marketplace doesn't offer **Purple Premium Islands** yet, or you use an editor that installs from Open VSX (VSCodium, Cursor, Windsurf), download the `.vsix` from the [latest GitHub release](https://github.com/lazerg/VSCodePurplePremiumIslands/releases/latest) and run **Extensions: Install from VSIX...**. The theme is not on Open VSX.

Prefer to build it yourself? Clone this repository, run `npm run package`, then `code --install-extension vscode-dark-purple-theme-<version>.vsix`. To try it without installing, open the repository in VS Code and press `F5`.

## Get this exact look

**The theme alone** gives you the colors: the purple window, the dark editor and side bar, the purple accents and the syntax highlighting. Everything else in the screenshot comes from VS Code settings and two icon extensions:

- the floating islands with gaps and rounded corners (VS Code layout settings)
- the JetBrains Mono font, larger line height and no ligatures
- JetBrains-style file icons and UI icons (two extensions)
- a quieter editor: no minimap, no bracket colors, sticky scroll, a ruler at 120
- calmer Markdown editing: word wrap, no rulers or guides

**[SETUP.md](SETUP.md)** has all of it, as a prompt you can paste into your own coding agent (Windows, macOS or Linux) or as steps to follow by hand.

In a hurry? These lines give you the floating islands and the purple line on the active editor tab. Paste them into your user `settings.json`:

```json
{
  "workbench.colorTheme": "Purple Premium Islands",
  "workbench.experimental.modernUI": true,
  "window.density.layout": "default",
  "workbench.sizeCustomizations": {
    "panels.spacing": 6,
    "panels.cornerRadius": 8
  },
  "workbench.colorCustomizations": {
    "[Purple Premium Islands]": {
      "tab.activeBorderTop": "#A66BE0",
      "tab.unfocusedActiveBorderTop": "#784299"
    }
  }
}
```

- `workbench.experimental.modernUI` (VS Code 1.129+) switches on the card layout. It is on by default in current VS Code, but it is rolled out through an experiment, so on some installs it can still be off.
- `window.density.layout` (1.136+) must be `"default"`. With `"compact"` the cards lose their gaps and rounded corners and everything looks flat.
- `workbench.sizeCustomizations` (1.147+) is optional. `panels.spacing` sets the gap between cards (0 to 16, default 4) and `panels.cornerRadius` sets how round they are (0 to 8, default 8).
- `workbench.colorCustomizations` is optional. With the modern UI's connected editor tabs, VS Code reads the tab top line only from your own color customizations, not from a theme, so the theme can't draw it there by itself.

A theme can't change any of these for you. If your window looks flat, check them first, then quit and restart VS Code.

## How the islands work

It uses the native Modern UI layout of VS Code. There is no injected CSS and no helper extension. The theme only sets the color keys that layout provides:

| Color key | Value | Role |
| --- | --- | --- |
| `modernUI.shellBackground` | `#2F2F40` | the lighter window background that shows between the islands |
| `surface.background`, `editor.background`, `sideBar.background`, `panel.background` | `#1D1D26` | the dark island surfaces |
| `surface.border` and the other card borders | `#1D1D26` | matched to the surfaces, so no card gets an outline |
| `modernActivityBar.*` | `#1D1D26` | the activity bar and the side bar form one island |
| `titleBar.*` | `#2F2F40` | the title bar sits on the window background |
| `statusBar.*` | `#2C2C3B` | the status bar is slightly darker than the window, as in PhpStorm |
| accents | `#A66BE0`, `#713A91`, `#4B3970` | focus lines and indicators, selected rows, unfocused selection |

The window and card colors match the JetBrains Islands theme (`MainWindow.background`, `ToolWindow.background`, `Island.borderColor`).

## Credit

This is a community continuation of [Dark Purple Theme](https://plugins.jetbrains.com/plugin/12100-dark-purple-theme) by Olga Berdnikova ([OlyaB/DarkPurpleTheme](https://github.com/OlyaB/DarkPurpleTheme)). The original listing has not been updated since February 2022, so this project picks the theme up from there. All credit for the design goes to the original author.

## Links

- [Dark Purple Revived for JetBrains IDEs](https://plugins.jetbrains.com/plugin/36236-dark-purple-revived)
- [Original Dark Purple Theme by Olga Berdnikova](https://github.com/OlyaB/DarkPurpleTheme)
- [Report an issue](https://github.com/lazerg/VSCodePurplePremiumIslands/issues)
- [Source code](https://github.com/lazerg/VSCodePurplePremiumIslands)

## Contributing

```sh
node scripts/validate-themes.mjs   # checks theme files and manifest, no dependencies
npm run package                    # validates, then builds the .vsix with @vscode/vsce
```

The validator checks that every workbench color key exists in the official [theme color reference](https://code.visualstudio.com/api/references/theme-color) (`scripts/theme-color-ids.json`) and that every color is a valid `#RRGGBB` or `#RRGGBBAA` value.

The whole theme, workbench and syntax colors, lives in one file: `themes/purple-premium-islands-color-theme.json`.

## License

[MIT](LICENSE). The theme builds on the MIT-licensed work of Olga Berdnikova.
