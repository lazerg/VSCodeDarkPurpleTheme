# Get the full Purple Premium Islands look

## What this is

The screenshot in the README shows the Purple Premium Islands theme together with some editor settings, a font and two icon extensions. A colour theme alone only sets colours. This guide adds the rest by changing your **user settings**, installing **a few extensions** and, if you want, **one font** (JetBrains Mono). It never touches your keybindings, operating system settings, accounts or project files.

The floating islands need VS Code 1.129 or newer. Some settings need newer versions; the table in the prompt lists them.

## How to use

1. Read the prompt below first, so you know what it will do on your machine.
2. Copy it into a coding agent that can run shell commands and edit files on the computer where your editor runs.
3. The agent asks you which parts you want, shows every change and waits for your yes before it writes anything.

If you'd rather not use an agent, follow [Do it by hand](#no-agent-do-it-by-hand).

## The prompt

````text
Goal: make my code editor look like the screenshot in the README of
github.com/lazerg/VSCodePurplePremiumIslands: the "Purple Premium Islands" colour theme
with floating rounded panels, the JetBrains Mono font, JetBrains-style icons and
a calmer Markdown view. This is an appearance-only change. You don't need to
read the repository; everything you need is below.

You may change only three things: my user settings file, the extensions listed
below, and (if I agree) the JetBrains Mono font.

== Safety rules (follow all of them) ==
1. Back up the settings file with a timestamp (settings.json.bak-YYYYMMDD-HHMMSS,
   same folder) before the first edit, so I can always go back.
2. The file is JSON with comments (JSONC). Edit it as text: change values in
   place and add new keys before the final closing brace, adding a comma after
   the previous last entry if it has none. You may add one short comment line
   above the block you add. Keep every comment and every unrelated key. Never load and re-save it through a strict JSON
   parser, because that deletes comments and reorders keys.
3. If a key already exists with a different value, show me old and new and let
   me keep mine. List these conflicts in the Step 3 summary, one line each, so
   a single answer covers everything. My existing choices may be deliberate.
4. Install extensions only by the exact IDs listed here, with the editor's own
   CLI. If an ID fails, skip it and tell me. Never pick a similarly named
   extension: look-alikes can be unmaintained or malicious.
5. No sudo or administrator rights, except for the font install and only after
   I approve it. Nothing else here needs them.
6. Never download and run scripts. The only download allowed is the theme's
   .vsix file from the GitHub release below, only after I approve it, and only
   if its SHA-256 matches the one given there.
7. Touch nothing except my user settings, the listed extensions and the font.
   No keybindings, no workspace or project settings, no OS settings.

== Step 1: Detect the environment ==
a) Find the operating system.
b) Find which editor CLIs exist on PATH: code, code-insiders, codium, cursor,
   windsurf. If there are several, ask me which editor to change. Run
   `<cli> --version` and note the version (first line).
c) Remote check: if this shell runs inside WSL, over SSH, in a dev container or
   in Codespaces (for example WSL_DISTRO_NAME, SSH_CONNECTION, CODESPACES or
   REMOTE_CONTAINERS is set, or the CLI lives under a ".vscode-server" or
   "remote-cli" folder), stop. Appearance settings and UI extensions belong to
   my local machine, and you can't reach them from here. Print the steps from
   the "Settings to apply" section for me to do by hand on the local machine.
d) Find the user settings folder. <Name> is "Code" for code, "Code - Insiders"
   for code-insiders, "VSCodium" for codium, "Cursor" for cursor and "Windsurf"
   for windsurf.
     Windows:  %APPDATA%\<Name>\User\settings.json
     macOS:    ~/Library/Application Support/<Name>/User/settings.json
     Linux:    ~/.config/<Name>/User/settings.json
   Variants:
     Flatpak VS Code:  ~/.var/app/com.visualstudio.code/config/Code/User/
     Flatpak VSCodium: ~/.var/app/com.vscodium.codium/config/VSCodium/User/
     Snap VS Code: a classic snap, so the normal Linux path above.
     Portable mode (Windows/Linux): <install folder>/data/user-data/User/
     Portable mode (macOS): code-portable-data/user-data/User/ next to the app.
     A non-default profile: <User>/profiles/<id>/settings.json. The id is a
       folder name, not the profile name; <User>/globalStorage/storage.json
       maps names to ids under "userDataProfiles". Ask me which profile I use.
       If storage.json or the profiles folder doesn't exist, only the default
       profile exists. For a named profile, add `--profile "<name>"` to every
       extension command.
   If the file doesn't exist yet, it is fine to create it containing {}.
   Show me the path you found and wait for me to confirm it before writing.

== Step 2: Version gates ==
Write a setting only if my editor knows it. Minimum VS Code versions:
     workbench.experimental.modernUI   1.129
     window.density.layout             1.136
     workbench.sizeCustomizations      1.147
All other settings below are older than 1.129. VSCodium follows VS Code's
version numbers. Cursor and Windsurf use their own, so for them (and whenever
you are unsure) check whether the setting name appears in the editor's bundled
workbench file
(find workbench.desktop.main.js under the editor's install folder, for
example by resolving the CLI's real path and searching upward; on macOS it is
in <App>.app/Contents/Resources/app/out/vs/workbench/). For
workbench.sizeCustomizations also check "panels.spacing". If the name
is not there, skip that setting and tell me which ones you skipped and why. An
editor older than VS Code 1.129, or a fork without the Modern UI, still gets the
colours but no floating islands.

== Step 3: Offer the parts ==
Show me this list, let me choose any combination, then show exactly what will
change (keys with old and new values, extensions, font) and wait for my yes.

[1] Core: the theme plus the islands layout
    Extension: lazerg.vscode-dark-purple-theme, display name "Purple Premium"
    (version 2.0.0 or newer; older versions call the theme "Dark Purple Islands")
      - Marketplace editors (VS Code, VS Code Insiders): install it by ID, then
        check the version with `<cli> --list-extensions --show-versions`.
        The Marketplace may still serve an older version, so say in the Step 3
        summary that a .vsix download may be needed, and ask for it there.
      - VSCodium, Cursor, Windsurf (Open VSX): the theme is not on Open VSX,
        so the .vsix is the only way.
      - The .vsix: download
        https://github.com/lazerg/VSCodePurplePremiumIslands/releases/download/v2.0.0/vscode-dark-purple-theme-2.0.0.vsix
        and check its SHA-256 (shasum -a 256 on macOS, sha256sum on Linux,
        Get-FileHash in PowerShell). It must be
        2c4452cae9ae57b81df61fcca7f26fe155a325af94e006ecd32de9b16ff1a20f
        If it differs, delete the file and stop. Otherwise run
        `<cli> --install-extension <downloaded file> --force`. It may print
        only a Node deprecation warning, so confirm with --list-extensions.
      - If I say no to the download and keep an older version, use
        "Dark Purple Islands" as the colorTheme value and leave out the
        colorCustomizations block below: "Purple Premium Islands" only exists
        from 2.0.0 on.
    Settings:
      "workbench.colorTheme": "Purple Premium Islands",
      "workbench.experimental.modernUI": true,
      "window.density.layout": "default",
      "workbench.sizeCustomizations": { "panels.spacing": 6, "panels.cornerRadius": 8 },
      "workbench.colorCustomizations": {
        "[Purple Premium Islands]": {
          "tab.activeBorderTop": "#A66BE0",
          "tab.unfocusedActiveBorderTop": "#784299"
        }
      }
    If "workbench.colorCustomizations" already exists, add the
    "[Purple Premium Islands]" block inside it and keep everything else there.
    Why: the islands are drawn only when the modern UI is on AND the density
    is "default". The theme can't switch either one on. The colorCustomizations
    block draws the purple line on the active editor tab: with the modern UI's
    connected tabs, VS Code reads that line only from user colour
    customizations, never from a theme.

[2] Font: JetBrains Mono
    First check if it is already installed (these commands don't fail when
    nothing matches; a plain glob does in zsh):
      macOS:   find ~/Library/Fonts /Library/Fonts -iname 'JetBrainsMono*' 2>/dev/null
      Windows: Get-ChildItem "$env:LOCALAPPDATA\Microsoft\Windows\Fonts",
               "$env:WINDIR\Fonts" -Filter 'JetBrainsMono*' -ErrorAction SilentlyContinue
      Linux:   fc-list | grep -i "JetBrains Mono"
    JetBrainsMonoNL files (no ligatures) count as present. Nerd Font builds
    (JetBrainsMonoNerdFont-*) do not: they register as a different family
    name, so 'JetBrains Mono' in the settings won't find them.
    If it is present, skip the install. If it is missing, offer one of these
    (pick the one whose package manager I already have). The package names
    were checked against each package index; only the macOS command was run,
    the Windows and Linux ones are untested:
      macOS:   brew install --cask font-jetbrains-mono   (variable font files, no sudo)
      Windows: scoop bucket add nerd-fonts, then scoop install JetBrains-Mono
               (static files, per-user on Windows 10 1809 or newer, no admin)
               or: choco install jetbrainsmono   (needs an admin shell)
               or by hand: download the zip from https://www.jetbrains.com/lp/mono/,
               open fonts/ttf, select all, right-click > Install.
      Debian 11+ / Ubuntu 22.04+: sudo apt install fonts-jetbrains-mono
      Fedora:  sudo dnf install jetbrains-mono-fonts-all
      Arch:    sudo pacman -S ttf-jetbrains-mono
    Never install the variable files (JetBrainsMono[wght].ttf) and the static
    files (JetBrainsMono-Regular.ttf and so on) side by side: with both, the
    text can render too heavy. Whether you installed or skipped, check for
    both kinds; if you find both, tell me and let me choose which to remove.
    This part also sets font size and line height; if I want only the font
    family, leave those two out.
    Settings (OS-FALLBACK is Menlo on macOS, Consolas on Windows,
    'DejaVu Sans Mono' on Linux, so text still looks right if the font is missing):
      "editor.fontFamily": "'JetBrains Mono', OS-FALLBACK, monospace",
      "editor.fontLigatures": false,
      "editor.fontSize": 14,
      "editor.lineHeight": 1.65,
      "terminal.integrated.fontFamily": "'JetBrains Mono'",
      "terminal.integrated.fontSize": 13

[3] Editor look: quieter editor and window chrome
      "editor.minimap.enabled": false,
      "editor.stickyScroll.enabled": true,
      "editor.bracketPairColorization.enabled": false,
      "editor.guides.bracketPairs": false,
      "editor.guides.indentation": true,
      "editor.renderLineHighlight": "line",
      "editor.renderWhitespace": "none",
      "editor.rulers": [120],
      "editor.cursorStyle": "line",
      "editor.cursorBlinking": "blink",
      "editor.smoothScrolling": true,
      "editor.inlayHints.enabled": "on",
      "breadcrumbs.enabled": true,
      "explorer.compactFolders": false,
      "workbench.tree.indent": 18,
      "workbench.tree.renderIndentGuides": "none",
      "workbench.activityBar.location": "bottom",
      "workbench.editor.showTabs": "multiple",
      "workbench.editor.wrapTabs": false,
      "workbench.statusBar.visible": true,
      "window.commandCenter": false,
      "workbench.layoutControl.enabled": false

[4] Markdown: calmer .md editing. Merge these into the "[markdown]" block,
    creating the block if it doesn't exist; keep the keys already in it.
      "[markdown]": {
        "editor.wordWrap": "on",
        "editor.rulers": [],
        "editor.guides.indentation": false,
        "editor.stickyScroll.enabled": false,
        "editor.occurrencesHighlight": "off",
        "editor.quickSuggestions": { "other": "off", "comments": "off", "strings": "off" }
      }

[5] Optional extensions (each one separately)
    a) JetBrains file icons: chadalen.vscode-jetbrains-icon-theme
         "workbench.iconTheme": "vscode-jetbrains-icon-theme-2023-dark"
    b) JetBrains UI icons: fogio.jetbrains-product-icon-theme
         "workbench.productIconTheme": "jetbrains-product-icon-theme"
    c) Only if Markdown All in One (yzhang.markdown-all-in-one) is ALREADY
       installed: it draws boxes around inline code. Turn that off with
         "markdown.extension.theming.decoration.renderCodeSpan": false
       Don't install it for this setup; the look doesn't need it.
    All three IDs exist on the VS Code Marketplace and on Open VSX.

== Step 4: Apply ==
Make the backup, then apply only the parts I chose, following the safety rules.

== Step 5: Verify ==
1. Re-read the settings file. Check it still parses as JSON with comments:
   strip // and /* */ comments and trailing commas, but only outside strings
   (track quotes and escapes, so "https://..." inside a value survives), then
   parse. If it doesn't parse, restore the backup and tell me.
2. Run `<cli> --list-extensions --show-versions` and confirm every extension
   I chose is there (theme at 2.0.0 or newer).
3. Ask me to quit the editor completely and start it again (a window reload is
   not enough for fonts and some layout settings).
4. Tell me what I should now see, in one sentence. For Core: "dark rounded
   panels with small gaps, floating on a lighter purple window".

== Step 6: Report ==
List every change (setting with old and new value, extension with version,
font package), the backup path, and the exact undo steps: restore the backup
over settings.json, `<cli> --uninstall-extension <id>` for each extension you
installed, and the matching uninstall command for the font (nothing, if the
font was already there).
````

## No agent? Do it by hand

1. Check your VS Code version under **Code > About** (macOS) or **Help > About** (Windows, Linux). The islands need 1.129 or newer.
2. Install the theme: open the Extensions view, search for **Purple Premium** (`lazerg.vscode-dark-purple-theme`) and install it. If the version shown is older than 2.0.0, download `vscode-dark-purple-theme-2.0.0.vsix` from the [v2.0.0 GitHub release](https://github.com/lazerg/VSCodePurplePremiumIslands/releases/tag/v2.0.0) and run **Extensions: Install from VSIX...**.
3. Optional: install **JetBrains Icon Theme** (`chadalen.vscode-jetbrains-icon-theme`) and **JetBrains Product Icon Theme** (`fogio.jetbrains-product-icon-theme`).
4. Optional: install JetBrains Mono with one of the commands in the prompt above, or from [jetbrains.com/lp/mono](https://www.jetbrains.com/lp/mono/). Install only one kind of font file (see [Troubleshooting](#troubleshooting)).
5. Run **Preferences: Open User Settings (JSON)**, make a copy of the file, then add the settings below. Keep your own keys and comments. Leave out any group you don't want, and drop keys your version doesn't support.
6. Quit VS Code completely and start it again.

```jsonc
{
  // Core: theme and islands layout
  "workbench.colorTheme": "Purple Premium Islands",
  "workbench.experimental.modernUI": true,          // VS Code 1.129+
  "window.density.layout": "default",               // VS Code 1.136+
  "workbench.sizeCustomizations": {                 // VS Code 1.147+
    "panels.spacing": 6,
    "panels.cornerRadius": 8
  },
  // Purple line on the active editor tab. With connected tabs, VS Code reads
  // it only from your own color customizations, not from the theme.
  "workbench.colorCustomizations": {
    "[Purple Premium Islands]": {
      "tab.activeBorderTop": "#A66BE0",
      "tab.unfocusedActiveBorderTop": "#784299"
    }
  },

  // Font (use Consolas on Windows or 'DejaVu Sans Mono' on Linux instead of Menlo)
  "editor.fontFamily": "'JetBrains Mono', Menlo, monospace",
  "editor.fontLigatures": false,
  "editor.fontSize": 14,
  "editor.lineHeight": 1.65,
  "terminal.integrated.fontFamily": "'JetBrains Mono'",
  "terminal.integrated.fontSize": 13,

  // Editor look
  "editor.minimap.enabled": false,
  "editor.stickyScroll.enabled": true,
  "editor.bracketPairColorization.enabled": false,
  "editor.guides.bracketPairs": false,
  "editor.guides.indentation": true,
  "editor.renderLineHighlight": "line",
  "editor.renderWhitespace": "none",
  "editor.rulers": [120],
  "editor.cursorStyle": "line",
  "editor.cursorBlinking": "blink",
  "editor.smoothScrolling": true,
  "editor.inlayHints.enabled": "on",
  "breadcrumbs.enabled": true,
  "explorer.compactFolders": false,
  "workbench.tree.indent": 18,
  "workbench.tree.renderIndentGuides": "none",
  "workbench.activityBar.location": "bottom",
  "workbench.editor.showTabs": "multiple",
  "workbench.editor.wrapTabs": false,
  "workbench.statusBar.visible": true,
  "window.commandCenter": false,
  "workbench.layoutControl.enabled": false,

  // Markdown
  "[markdown]": {
    "editor.wordWrap": "on",
    "editor.rulers": [],
    "editor.guides.indentation": false,
    "editor.stickyScroll.enabled": false,
    "editor.occurrencesHighlight": "off",
    "editor.quickSuggestions": { "other": "off", "comments": "off", "strings": "off" }
  },

  // Optional icon extensions
  "workbench.iconTheme": "vscode-jetbrains-icon-theme-2023-dark",
  "workbench.productIconTheme": "jetbrains-product-icon-theme"
}
```

A few things in the screenshot are window layout that VS Code remembers by itself, not settings, so neither the prompt nor the JSON above can set them:

- the terminal panel on the right: right-click the panel title and choose **Panel Position > Right**
- no Outline or Timeline sections in the Explorer: right-click a section header and untick them
- fewer status bar items: right-click the status bar and untick the ones you don't need
- no Chat view: close it if your VS Code opens one

## Undo

1. Quit VS Code, then copy your backup over `settings.json`. If you have no backup, delete the keys listed above.
2. Uninstall what you added: `code --uninstall-extension lazerg.vscode-dark-purple-theme`, and the same for `chadalen.vscode-jetbrains-icon-theme` and `fogio.jetbrains-product-icon-theme`. With VSCodium, Cursor or Windsurf, use their CLI (`codium`, `cursor`, `windsurf`) instead of `code`.
3. If you installed the font for this, remove it with the same package manager, for example `brew uninstall --cask font-jetbrains-mono`, `sudo apt remove fonts-jetbrains-mono` or `scoop uninstall JetBrains-Mono`.
4. Start VS Code again.

## Troubleshooting

**The layout is flat: no gaps, no rounded corners.** The modern UI is off, or the density is compact. Check that `"workbench.experimental.modernUI": true` and `"window.density.layout": "default"` are both in your user settings, then restart VS Code fully.

**No purple line on the active editor tab.** With the modern UI's connected tabs, VS Code draws that line only from your own `workbench.colorCustomizations`, not from the theme. Add the `"[Purple Premium Islands]"` block from the settings above.

**Text looks too heavy or bold.** Both the variable (`JetBrainsMono[wght].ttf`) and the static (`JetBrainsMono-Regular.ttf` and so on) font files are installed, and the system picks the wrong one. Keep one kind: move the other files out of your fonts folder, then restart VS Code.

**Boxes around inline code in Markdown.** That is the code-span decoration of the Markdown All in One extension, not the theme. Set `"markdown.extension.theming.decoration.renderCodeSpan": false`.

**The editor is a fork (VSCodium, Cursor, Windsurf) or older than VS Code 1.129.** The theme's colours work, but the floating islands need the VS Code Modern UI. Forks that haven't adopted it show the flat layout. The theme isn't on Open VSX, so install the `.vsix` from the [v2.0.0 GitHub release](https://github.com/lazerg/VSCodePurplePremiumIslands/releases/tag/v2.0.0).
