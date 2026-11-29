# Changelog

All notable features and user-facing contents of each release are documented here.

## [1.0.0] - 2026-11-29

Initial complete release of **Hennnachoco Blue Archive (Dark)**.

- Provides a dark indigo and blue-violet Visual Studio Code workbench theme with coordinated blue, periwinkle, lavender, cyan, mint, peach, and pink accents.
- Includes **249 workbench color entries** for the editor and VS Code interface, including Explorer, tabs, panels, terminal, menus, selections, Git decorations, and diagnostic surfaces.
- Includes **138 TextMate token-color rules** for common syntax categories and targeted language/file scopes.
- Includes **48 semantic token selectors** for common language-server token types and modifiers.
- Provides targeted highlighting examples for Python, JavaScript, TypeScript, HTML, CSS, SQL, Java, C#, C, C++, Go, Rust, PHP, JSON, JSONC, YAML, Dockerfiles, TOML, INI, EditorConfig, properties, environment files, Git files, GitHub Actions, Markdown, Makefiles, and shell scripts.
- Defines distinct Git Explorer and Source Control decorations for normal, untracked, added, modified, ignored, deleted, renamed, staged, conflicting, and submodule resources.
- Provides distinct error, warning, information, and hint diagnostic colors. Editor diagnostics use the normal squiggly underline without a colored error-text background fill or error-box border.
- Supports optional use with the VS Code Background extension. The theme package does not bundle or redistribute the referenced artwork or a wallpaper image.
- Includes two ordered theme screenshots, artist and artwork attribution, installation and activation instructions, Git and diagnostic color references, language-scope coverage, troubleshooting guidance, and source-project preview examples.
- Provides a reproducible source-packaging workflow: `@vscode/vsce` is a development-only dependency, and `npm run package` builds the `.vsix` locally without requiring a global VSCE installation. The repository metadata allows VSCE to resolve relative links in the README. Preview examples and development files remain in the source repository and are excluded from the VSIX.
- Distributed under the MIT License. The theme was originally created for personal use and is an unofficial fan-made project; future updates, fixes, compatibility work, and support are not guaranteed.
