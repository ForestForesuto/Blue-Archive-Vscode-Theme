# Theme Preview Files

This folder contains sample source and configuration files for previewing **Hennnachoco Blue Archive (Dark)**. The examples are organized to exercise the language-specific TextMate scopes already defined by the theme.

## Open the preview

1. Open the extension project root in VS Code (the folder containing `package.json`).
2. Open **Run and Debug** (`Ctrl + Shift + D`).
3. Select **Preview Hennnachoco Blue Archive (Dark)**.
4. Press `F5`.
5. In the Extension Development Host window, open the Command Palette (`Ctrl + Shift + P`).
6. Run **Preferences: Color Theme** and select **Hennnachoco Blue Archive (Dark)**.
7. Open files in this folder to inspect the matching syntax categories.

The launch configuration opens this `examples` folder in the Extension Development Host. These are preview files only; they are excluded from the published extension package.

## Coverage

- **Core languages:** Python, JavaScript, TypeScript, HTML, CSS, XML and SQL.
- **Compiled and server-side languages:** Java, C#, C, C++, Go, Rust and PHP.
- **Data and configuration:** JSON, JSONC, YAML, TOML, INI, EditorConfig, properties and `.env`.
- **DevOps and source control:** Dockerfile, Docker Compose, Git ignore/config/attributes, Git commit/rebase/diff and GitHub Actions.
- **Documentation and build scripts:** Markdown, Makefile and Bash.

Some language grammars are supplied by VS Code; others may require an extension. A theme colors the scopes supplied by the active grammar and does not install that grammar. See `NOTES.md` for a file-by-file inspection guide.
