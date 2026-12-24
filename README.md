# Dark Purple Revived

A dark theme in purple tones, kept up to date for current Visual Studio Code.

![Dark Purple Islands in VS Code](images/screenshot-islands.png)

It is a port of the [Dark Purple Revived](https://plugins.jetbrains.com/plugin/36236-dark-purple-revived) theme for JetBrains IDEs, so if you like how PhpStorm or WebStorm look in purple, VS Code can look the same. Every color, from the window chrome to the syntax highlighting, comes from the JetBrains theme files.

## Pick your look

You get two variants. They share the same syntax colors, so code looks identical in both. Only the window around it differs.

| Variant | What it looks like |
| --- | --- |
| **Dark Purple Islands** | Dark rounded "islands" (side bar, editor, panel) floating on a lighter purple window, like the new JetBrains UI. This is the one in the screenshot. |
| **Dark Purple** | A dark rounded editor on the purple window, with the side bars blending into the background. Switch to compact density for a fully flat look. |

To switch, open the Command Palette (`Cmd+Shift+P` or `Ctrl+Shift+P`), run **Preferences: Color Theme** and pick a variant.

## Install

1. Open the Extensions view in VS Code.
2. Search for **Dark Purple Revived** and click **Install**. You can also open it on the [Marketplace](https://marketplace.visualstudio.com/items?itemName=lazerg.vscode-dark-purple-theme).
3. Run **Preferences: Color Theme** and pick **Dark Purple Islands** or **Dark Purple**.

You need VS Code 1.129 or newer.

Prefer to build it yourself? Clone this repository, run `npm run package`, then `code --install-extension vscode-dark-purple-theme-1.0.1.vsix`. To try it without installing, open the repository in VS Code and press `F5`.

## Get the floating islands

The theme can't turn the island layout on by itself. VS Code draws floating cards only when two settings are right. Paste this into your `settings.json`:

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

What each line does:

- `workbench.experimental.modernUI` switches on the card layout. It is on by default in current VS Code, but it is rolled out through an experiment, so on some installs it can still be off.
- `window.density.layout` must be `"default"`. With `"compact"` the cards lose their gaps and rounded corners and everything looks flat.
- `workbench.sizeCustomizations` is optional. `panels.spacing` sets the gap between cards (0 to 16, default 4) and `panels.cornerRadius` sets how round they are (0 to 8, default 8). These are user settings, so a theme can't change them for you.

If your window looks flat, check these settings first. With compact density or the modern UI off, both variants fall back to a flat layout, and the theme still looks good, just without the floating cards.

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
