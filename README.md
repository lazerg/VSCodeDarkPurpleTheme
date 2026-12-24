# Dark Purple Revived

A dark theme in purple tones, kept up to date for current Visual Studio Code.

This is the Visual Studio Code port of the [Dark Purple Revived](https://plugins.jetbrains.com/plugin/36236-dark-purple-revived) JetBrains theme. Every color, from the UI chrome to the syntax highlighting, is taken from the JetBrains theme files.

## Variants

Two variants are included:

- **Dark Purple Islands**: for the Modern UI layout, with dark "islands" (side bars, panel and editor) floating on a lighter purple window background
- **Dark Purple**: for the standard look, with a flat layout and thin borders between the parts of the window

Both variants share exactly the same syntax colors (TextMate scopes and semantic tokens). Only the workbench colors differ.

To switch, open the Command Palette and run **Preferences: Color Theme**, then pick a variant.

## Install

- **From a VSIX file:** clone this repository, run `npm run package` to build `vscode-dark-purple-theme-1.0.0.vsix`, then run `code --install-extension vscode-dark-purple-theme-1.0.0.vsix` (or use **Extensions: Install from VSIX...**).
- **Try it without installing:** open the cloned repository in VS Code and press `F5` to start an Extension Development Host with the themes loaded.

The extension needs Visual Studio Code 1.129 or newer.

## How the Islands variant works

The Islands variant uses the **native Modern UI layout of Visual Studio Code**. It does not inject CSS and does not need any extra extension.

Since VS Code 1.129, the setting `workbench.experimental.modernUI` draws the side bars and the bottom panel as floating cards with rounded corners and gaps between them. Themes style that layout through dedicated color keys, and the Islands variant sets them like this:

| Color key | Value | Role |
| --- | --- | --- |
| `modernUI.shellBackground` | `#2F2F40` | the lighter window background that shows between the islands |
| `surface.background` | `#1D1D26` | the island surfaces |
| `surface.border` | `#1D1D26` | island borders, matched to the surfaces so they are invisible |
| `editor.background`, `sideBar.background`, `panel.background`, `activityBar.background` | `#1D1D26` | every island has the same dark color |
| `titleBar.*`, `statusBar.*` | `#2F2F40` | the title bar and status bar sit on the window background, like the JetBrains main window |

These are the same values as the JetBrains Islands theme: `MainWindow.background`, `ToolWindow.background` and `Island.borderColor`.

Things to know:

- The Modern UI is controlled by VS Code, not by the theme. A theme cannot switch it on. In current VS Code it is enabled by default (it is rolled out through an experiment, so on some installs it can still be off). If your window looks flat, add this to your `settings.json`:

  ```json
  {
    "workbench.experimental.modernUI": true
  }
  ```

- With the Modern UI off, or in a VS Code version before 1.129, the Islands variant still works, but it falls back to a flat layout. Side bars, panel and editor share one dark color, with the lighter purple only on the title bar and status bar. The Modern UI color keys are ignored when they are not supported.
- Floating cards are drawn only when `workbench.experimental.modernUI` is `true` **and** `window.density.layout` is `"default"`. With `"compact"` the cards are gapless and square. A theme cannot change either setting.
- The gap between cards (default 4px) and the corner radius (default 8px) are user settings, not theme colors: `workbench.sizeCustomizations` accepts `panels.spacing` (0-16) and `panels.cornerRadius` (0-8). Themes and extensions cannot contribute sizes. The gutters at the window edge stay at 4px.
- The activity bar is not a card here. It is painted with the window colors (`modernActivityBar.*`), so it sits on the lighter background like the JetBrains tool-window stripe, and its inactive icons are lightened to stay readable.
- With compact density or the Modern UI off, the Islands variant is flat: there are no gaps and no rounded corners.
- The standard **Dark Purple** variant also works under the Modern UI. It shows a dark rounded editor on the purple window, with the side bars blending into the window color. Set `"window.density.layout": "compact"` for the fully flat look.

## Recommended settings

For real floating islands, put this in your `settings.json`:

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

## Credit

This is a community continuation of [Dark Purple Theme](https://plugins.jetbrains.com/plugin/12100-dark-purple-theme) by Olga Berdnikova ([OlyaB/DarkPurpleTheme](https://github.com/OlyaB/DarkPurpleTheme)). The original listing has not been updated since February 2022, so this project picks the theme up from there. All credit for the design goes to the original author.

## Links

- [Dark Purple Revived for JetBrains IDEs](https://plugins.jetbrains.com/plugin/36236-dark-purple-revived)
- [Original Dark Purple Theme by Olga Berdnikova](https://github.com/OlyaB/DarkPurpleTheme)
- [Report an issue](https://github.com/lazerg/VSCodeDarkPurpleTheme/issues)
- [Source code](https://github.com/lazerg/VSCodeDarkPurpleTheme)

## Development

```sh
node scripts/validate-themes.mjs   # checks theme files and manifest, no dependencies
npm run package                    # validates, then builds the .vsix with @vscode/vsce
```

The validator checks that every workbench color key exists in the official [theme color reference](https://code.visualstudio.com/api/references/theme-color) (`scripts/theme-color-ids.json`) and that every color is a valid `#RRGGBB` or `#RRGGBBAA` value.

The syntax colors live in `themes/dark-purple-color-theme.json`. The Islands theme includes that file and overrides the workbench colors, so the two variants cannot drift apart.

## License

[MIT](LICENSE). The theme builds on the MIT-licensed work of Olga Berdnikova.
