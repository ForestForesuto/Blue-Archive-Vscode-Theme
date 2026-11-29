# Hennnachoco Blue Archive (Dark)

A dark Visual Studio Code color theme inspired by Hennnachoco's *Blue Archive* artwork. The palette combines deep indigo editor surfaces with blue, periwinkle, lavender, cyan, mint, peach, and pink accents.

This theme was originally created for my **personal use**. I wanted a VS Code workspace with a dark indigo palette and syntax colors that suited the artwork I was using as visual inspiration. It is shared as an independent, fan-made color theme. Because this is a personal project, **future updates, bug fixes, compatibility updates, and support are not guaranteed**. There is no promised maintenance or release schedule.

The theme controls VS Code workbench colors, TextMate syntax highlighting, and semantic token colors. It does **not** include, bundle, or set a wallpaper. An optional Background extension can display an image separately.

This is an unofficial fan-made project and is not an official *Blue Archive* product or an endorsement by the artist or rights holders.

## Examples
### 1. Theme without a background image

![Hennnachoco Blue Archive (Dark) without a background image](https://github.com/user-attachments/assets/3eaefd73-9ec2-4dcf-bf59-1bd4a2fb7cb4)

### 2. Theme with a background image

![Hennnachoco Blue Archive (Dark) with a background image](https://github.com/user-attachments/assets/d75dba9d-2a6f-4e6c-9017-94afd340b20f)

## Artist and artwork credits

The theme's visual direction is based on artwork used as its reference. Please use the original artist and artwork pages below so readers can find and support the source.

- **Artist:** [Hennnachoco](https://x.com/hennnachoco)
- **Artwork:** [Blue Archive artwork used as the theme reference](https://x.com/hennnachoco/status/2122593841824088188)

The artwork itself is not included in this theme package. The optional background image must be obtained separately, and its use should follow the artist's stated permissions and platform terms.

## Features

- Dark indigo and blue-violet workbench palette.
- Distinct syntax accents for common language constructs and configuration formats.
- **138 TextMate token-color rules** with shared syntax categories and targeted language-specific scopes.
- **48 semantic token selectors** for common language-server token types and modifiers.
- Targeted coverage for Python, JavaScript, TypeScript, HTML, CSS, SQL, Java, C#, C, C++, Go, Rust, PHP, JSON, JSONC, YAML, Dockerfiles, TOML, INI, EditorConfig, properties, environment files, Git files, GitHub Actions, Markdown, Makefiles, and shell scripts.
- Dedicated Git Explorer and Source Control decorations for untracked, added, modified, ignored, deleted, renamed, staged, conflicting, and submodule resources.
- Distinct error, warning, information, and hint colors across supported VS Code diagnostic surfaces.
- Optional compatibility with the Background extension; the theme works without it.

## Requirements

- Visual Studio Code **1.80.0 or later** (`package.json` declares `^1.80.0`).
- Git is optional. Git file-state colors appear when the opened folder is a Git repository and VS Code's built-in Git integration is enabled.
- **To install an already-built `.vsix`:** Visual Studio Code is sufficient. Node.js and npm are not required.
- **To preview or package the source project:** install Node.js (which includes npm). The project uses the local development dependency `@vscode/vsce`; a global VSCE installation is not required.
- The optional Background extension is separate from this theme.

## Install and enable the theme

### Option A: Preview from the project source

Use this method when you have downloaded or cloned the project source.

1. Extract the project ZIP, if needed.
2. Open the project folder in VS Code. Open the folder containing `package.json` (not just the `themes` folder).
3. Open **Run and Debug** (`Ctrl+Shift+D`).
4. Select **Preview Hennnachoco Blue Archive (Dark)**.
5. Press `F5` to open an Extension Development Host window.
6. In that new window, press `Ctrl+K`, then `Ctrl+T` (or open the Command Palette with `Ctrl+Shift+P` and run **Preferences: Color Theme**).
7. Select **Hennnachoco Blue Archive (Dark)**.
8. Open files from `examples/` to preview the supported syntax scopes.

The development preview runs the theme directly from the project folder; it does not install it permanently in your regular VS Code profile.

### Option B: Build and install a VSIX from the source project

Use this method when you want to create the installable extension package yourself. The project already includes `@vscode/vsce` as a local development dependency and provides an npm script, so you do **not** need to install VSCE globally.

1. Install Node.js, which includes npm.
2. Open the extracted or cloned project folder in VS Code. Make sure it is the folder containing `package.json`.
3. Open the integrated terminal in that folder.
4. Install the project's development dependencies:

   ```powershell
   npm install
   ```

5. Create the VSIX package:

   ```powershell
   npm run package
   ```

6. The generated file will be named `hennnachoco-blue-archive-dark-1.0.0.vsix` and will appear in the project folder.
7. In VS Code, open the Command Palette (`Ctrl+Shift+P`) and run **Extensions: Install from VSIX...**.
8. Select the generated `.vsix` file and reload VS Code if prompted.
9. Open **Preferences: Color Theme** and select **Hennnachoco Blue Archive (Dark)**.

You can also install the generated package from PowerShell with:

```powershell
code --install-extension .\hennnachoco-blue-archive-dark-1.0.0.vsix
```

The `package` script runs `vsce package --no-dependencies`. This theme has no runtime Node.js dependencies, so the VSIX contains the extension metadata, README, license, and theme JSON rather than the source project's development tools. Preview examples and development configuration remain in the source repository and are excluded from the VSIX.

### Option C: Select the theme after installation

Once installed, use either method:

- Press `Ctrl+K`, then `Ctrl+T`, and choose **Hennnachoco Blue Archive (Dark)**.
- Or open `settings.json` and set:

  ```json
  {
    "workbench.colorTheme": "Hennnachoco Blue Archive (Dark)"
  }
  ```

## Optional: Add a background image

The color theme does not bundle, modify, or select a wallpaper. To use one, install [Background by shalldie](https://marketplace.visualstudio.com/items?itemName=shalldie.background) separately, then configure that extension with the path to an image you are allowed to use.

Example user settings for the Background extension:

```json
{
  "background.fullscreen": {
    "images": ["~/images/hennnachoco.jpg"],
    "opacity": 0.1,
    "size": "cover",
    "position": "center",
    "styles": [],
    "interval": 0,
    "random": false
  }
}
```

Replace `~/images/hennnachoco.jpg` with the actual path to your image. Background extension settings are user-specific and are not included in this theme's workspace settings. The theme remains usable when the Background extension is not installed or enabled.

## Git file-state colors

Git decorations use dedicated workbench foreground keys. These colors appear when VS Code's built-in Git integration detects the relevant state. Normal files use the regular Explorer foreground.

| Explorer / Source Control state | Theme color key | Color |
|---|---|---|
| Normal file | `sideBar.foreground` | `#E0D8EB` |
| New / untracked | `gitDecoration.untrackedResourceForeground` | `#61D6ED` |
| Added / staged | `gitDecoration.addedResourceForeground` | `#72DE9D` |
| Modified | `gitDecoration.modifiedResourceForeground` | `#F7CA6E` |
| Ignored | `gitDecoration.ignoredResourceForeground` | `#ACB3C6` |
| Deleted | `gitDecoration.deletedResourceForeground` | `#F76E84` |
| Renamed | `gitDecoration.renamedResourceForeground` | `#B2A3F7` |
| Staged modified | `gitDecoration.stageModifiedResourceForeground` | `#F7AE68` |
| Staged deleted | `gitDecoration.stageDeletedResourceForeground` | `#F7637B` |
| Conflict | `gitDecoration.conflictingResourceForeground` | `#F74D6F` |
| Submodule | `gitDecoration.submoduleResourceForeground` | `#64D9CA` |

To show file badges and color decorations in Explorer, check that these settings are enabled in your VS Code `settings.json`:

```json
{
  "explorer.decorations.colors": true,
  "explorer.decorations.badges": true,
  "git.decorations.enabled": true
}
```

## Error and diagnostic colors

The theme assigns separate colors to the main diagnostic levels:

| Diagnostic | Theme color key | Color |
|---|---|---|
| Error | `editorError.foreground` | `#FF778B` |
| Warning | `editorWarning.foreground` | `#F7CA6E` |
| Information | `editorInfo.foreground` | `#75B6F7` |
| Hint | `editorHint.foreground` | `#70D2C8` |

The theme also styles related Problems icons, overview-ruler markers, validation borders, test results, and notification icons where the corresponding VS Code color keys are available. Editor errors in the code area use the squiggly underline only: this theme does not set `editorError.background` or `editorError.border`, so it does not add a colored fill or error-box border around the affected text.

## Syntax and language scope coverage

The theme colors TextMate scopes emitted by the active language grammar. It does not install language support or guarantee that every extension emits the same scope names. Some languages or file types require an additional VS Code extension. When a sample does not receive the expected highlighting, use **Developer: Inspect Editor Tokens and Scopes** and check the active language mode and scopes.

| Language or file type | Targeted highlighting in this theme | Preview example |
|---|---|---|
| Python | Built-ins, exceptions, types, decorators, docstrings, f-strings, magic variables and functions | `examples/python/sample.py` |
| JavaScript / TypeScript | Classes, interfaces, aliases, enums, functions, methods, constants, decorators, namespaces and template expressions | `examples/javascript/`, `examples/typescript/` |
| HTML / XML | Tags, attributes, event attributes, entities, doctypes and tag punctuation | `examples/web/index.html`, `examples/xml/sample.xml` |
| CSS | Tags, class and ID selectors, pseudo-classes, properties, custom properties, functions, units, colors and at-rules | `examples/web/styles.css` |
| SQL | DML/DDL keywords, types, functions, parameters, table/schema/column names, operators and regular expressions | `examples/sql/sample.sql` |
| Java | Targeted class, interface, enum, method, package, constant and annotation scopes where provided by the grammar | `examples/java/Sample.java` |
| C# | Targeted class, interface, enum, method, namespace, constant and attribute scopes where provided by the grammar | `examples/csharp/Sample.cs` |
| C / C++ | Targeted type, function, namespace, constant, operator and storage scopes where provided by the grammar | `examples/c/sample.c`, `examples/cpp/sample.cpp` |
| Go | Targeted type, function, package, constant and operator scopes where provided by the grammar | `examples/go/main.go` |
| Rust | Targeted type, function, module, constant, macro and attribute scopes where provided by the grammar | `examples/rust/main.rs` |
| PHP | Targeted class, interface, function, namespace, constant and attribute scopes where provided by the grammar | `examples/php/sample.php` |
| JSON / JSONC | Property names, booleans, null, comments and structural punctuation | `examples/data/sample.json`, `examples/data/sample.jsonc` |
| YAML | Keys, scalar strings, numbers, booleans, null, tags, anchors, aliases, comments and mapping/sequence punctuation | `examples/data/sample.yaml`, `examples/docker/compose.yaml` |
| Dockerfile | Instructions, special methods, operators, quoted strings, comments, escapes and string punctuation | `examples/docker/Dockerfile` |
| TOML | Tables, keys, strings, booleans, numbers, date/time values, punctuation and comments | `examples/config/settings.toml` |
| INI / EditorConfig / properties | Sections, keys, values, assignment punctuation and comments | `examples/config/settings.ini`, `examples/config/.editorconfig`, `examples/config/application.properties` |
| Environment files | Variable names, assignment punctuation, values, booleans/null and comments | `examples/config/.env.example` |
| Git files | Ignore patterns, Git config sections/keys/values, attributes and comments | `examples/git/` |
| Git commit / rebase / diff | Commit headings and hashes, rebase commands, diff headers/ranges and added/removed/changed lines | `examples/git/` |
| GitHub Actions | Expression operators and delimiters, context variables, functions and constants, alongside YAML scopes | `examples/github/workflows/preview.yml` |
| Markdown | Headings, list and quote markers, bold, italic, strikethrough, links, inline code and fenced code | `examples/markdown/sample.md` |
| Makefiles | Targets, variables, operators, modifiers and strings | `examples/build/Makefile` |
| Shell / Bash | Variables, parameters, built-in functions, control keywords, logical operators and numbers | `examples/shell/sample.sh` |

The rules are intentionally targeted to the scope names present in the theme JSON. They are not a claim of complete grammar coverage for every language construct.

## Semantic highlighting

Semantic highlighting is enabled in the theme. The 48 selectors style common semantic token types and modifiers, including classes, interfaces, enums, types, type parameters, functions, methods, parameters, properties, variables, namespaces, keywords, numbers, strings, operators, decorators, macros, events, labels, comments, structs, and declaration/readonly/static/async/deprecated modifiers.

Semantic highlighting depends on the active language server or extension providing semantic tokens. TextMate highlighting remains the fallback for tokens without semantic information.

## Preview examples

The `examples/` directory contains source and configuration files that exercise the language and scope groups listed above. To preview them, use the **Preview Hennnachoco Blue Archive (Dark)** launch configuration and open the files in the Extension Development Host. See [`examples/README.md`](examples/README.md) and [`examples/NOTES.md`](examples/NOTES.md) for the preview workflow and per-file notes. To create an installable VSIX from the source project, use `npm install` followed by `npm run package` as described above.

Some language grammars are built into VS Code; others may require an extension. A theme colors scopes provided by a grammar and does not install that grammar.

## Troubleshooting

- **The theme is not listed:** confirm the VSIX installation completed, then run **Developer: Reload Window** and reopen the Color Theme picker.
- **The theme is not active:** choose **Hennnachoco Blue Archive (Dark)** from **Preferences: Color Theme**, or set `workbench.colorTheme` as shown above.
- **Git status colors do not appear:** open a Git repository, make sure VS Code's built-in Git extension is enabled, and check the three Explorer/Git decoration settings above. Only files with a matching Git status receive a decoration.
- **Some syntax looks uncolored:** verify the file's language mode and inspect its actual scopes using **Developer: Inspect Editor Tokens and Scopes**. Install the language extension if the file type needs one.
- **A background image is missing:** verify that the optional Background extension is installed and that its image path points to an existing local image. The color theme does not manage wallpaper paths.

## Project structure

- `package.json` defines extension metadata, the repository URL, the theme contribution, and the source-packaging script.
- `package-lock.json` locks the development dependency tree used to package the project.
- `themes/hennnachoco-blue-archive-color-theme.json` is the source of truth for all workbench colors, TextMate scopes, and semantic token colors.
- `examples/` contains preview files mapped to the scope groups above. They are maintained in the source repository and excluded from the packaged VSIX.
- `.vscode/launch.json` provides the Extension Development Host preview configuration.
- `.vscodeignore` controls files omitted from the packaged VSIX.
- `LICENSE` contains the MIT License.
- `CHANGELOG.md` records changes for each release.

## Version

The current release is **1.0.0**. This is the complete initial release of Hennnachoco Blue Archive (Dark), including its workbench palette, Git decorations, diagnostic styling, TextMate rules, semantic token colors, preview examples, and project documentation.

## License

This project is licensed under the MIT License. See [`LICENSE`](LICENSE).
