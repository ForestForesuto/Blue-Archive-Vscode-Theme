# Scope inspection guide

The files below are preview fixtures for the TextMate scope groups present in `themes/hennnachoco-blue-archive-color-theme.json`. Open a file, place the cursor on a token, and run **Developer: Inspect Editor Tokens and Scopes** to see the scope emitted by the active grammar.

## Core language examples

| File | Scope groups to inspect |
|---|---|
| `python/sample.py` | Python built-ins, exception/type names, decorators, docstrings, f-strings, magic variables and functions |
| `javascript/sample.js`, `javascript/theme-utils.js` | JavaScript classes, functions, methods, constants, decorators, template expressions, support types and calls |
| `typescript/sample.ts` | Type aliases, interfaces, enums, generics, methods, namespaces and template expressions |
| `web/index.html` | HTML tags, attributes, event attributes, entities and tag punctuation |
| `web/styles.css` | CSS selectors, property names, custom properties, functions, units, colors and at-rules |
| `web/preview.js` | Browser APIs, functions, variables, strings, booleans and template literals |
| `xml/sample.xml` | XML tags, attributes, entities and doctype |
| `sql/sample.sql` | SQL DML/DDL keywords, types, functions, parameters, table/schema/column names and operators |

## Other language examples

| File | Scope groups to inspect |
|---|---|
| `languages/java/Sample.java` | Java types, methods, namespaces, constants and annotations |
| `languages/csharp/Sample.cs` | C# types, methods, namespaces, constants and attributes |
| `languages/c/sample.c` | C types, functions and constants |
| `languages/cpp/sample.cpp` | C++ types, functions, namespaces and constants |
| `languages/go/main.go` | Go types, functions, package names and constants |
| `languages/rust/main.rs` | Rust types, functions, namespaces, constants, attributes and macros |
| `languages/php/sample.php` | PHP types, functions, namespaces, constants and variables |

## Data, configuration and DevOps examples

| File | Scope groups to inspect |
|---|---|
| `data/sample.json` | JSON property names and values |
| `data/sample.jsonc` | JSONC property names, comments, booleans, null and punctuation |
| `data/sample.yaml` | YAML keys, values, comments, tags, anchors and aliases |
| `docker/Dockerfile` | Dockerfile instructions, operators, strings, comments and escapes |
| `docker/compose.yaml` | YAML scopes used by Docker Compose files |
| `config/settings.toml` | TOML tables, keys, strings, booleans, numbers, dates and comments |
| `config/settings.ini` | INI sections, keys, values, assignments and comments |
| `config/.editorconfig` | EditorConfig sections and keys |
| `config/application.properties` | Properties sections, keys, strings and comments |
| `config/.env.example` | Environment variables, assignments, values and comments |
| `github/workflows/preview.yml` | GitHub Actions expressions and contexts together with YAML scopes |

## Git, documentation and build examples

| File | Scope groups to inspect |
|---|---|
| `git/.gitignore` | Ignore patterns, negation and comments |
| `git/.gitattributes` | Attribute names, values and comments |
| `git/.gitconfig` | Git config sections, keys, values and comments |
| `git/COMMIT_EDITMSG` | Commit heading, hash-like identifiers and comments |
| `git/rebase-todo` | Rebase commands and comments |
| `git/sample.diff` | Diff headers, ranges, added, removed and changed lines |
| `markdown/sample.md` | Headings, lists, quotes, bold, italic, links, strikethrough and code |
| `build/Makefile` | Targets, variables, operators, modifiers and strings |
| `shell/sample.sh` | Shell variables, parameters, built-ins, control keywords, logical operators and numbers |

## Notes about grammar support

- A selector only applies when the active grammar emits a matching scope. Scope names can vary between language extensions and grammar versions.
- PHP, C#, Rust, Go, SQL, Dockerfile, dotenv and some other languages may need their corresponding VS Code language extension installed.
- `COMMIT_EDITMSG` and `rebase-todo` are named to resemble Git's internal files. If VS Code does not automatically select the expected language mode, use **Change Language Mode** and select **Git Commit Message** or **Git Rebase**.
- Git text scopes style editor content. Workbench decorations such as source-control status colors are separate theme color keys.
- Semantic token colors are applied only when a language server or extension supplies semantic tokens. Use the scope inspector to distinguish TextMate scopes from semantic token information.
