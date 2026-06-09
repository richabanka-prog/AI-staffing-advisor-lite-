# Prettier Code Formatting — Standard Integration Guide for All FE Repositories

**Document Owner:** Frontend Engineering  
**Last Updated:** March 2026  
**Status:** Active Standard  
**Applies To:** All frontend (React / Vite / Next.js) repositories across the organization

---

## Table of Contents

1. [Overview](#1-overview)
2. [Why Prettier — The Problem It Solves](#2-why-prettier--the-problem-it-solves)
3. [Architecture — How Prettier Fits Into the Toolchain](#3-architecture--how-prettier-fits-into-the-toolchain)
4. [Company Standard Configuration](#4-company-standard-configuration)
5. [Step-by-Step Integration Guide](#5-step-by-step-integration-guide)
6. [Rule-by-Rule Explanation](#6-rule-by-rule-explanation)
7. [ESLint and Prettier — Resolving the Conflict](#7-eslint-and-prettier--resolving-the-conflict)
8. [Pre-Commit Hooks with Husky + lint-staged](#8-pre-commit-hooks-with-husky--lint-staged)
9. [CI/CD and Docker Integration](#9-cicd-and-docker-integration)
10. [IDE Setup for Developers](#10-ide-setup-for-developers)
11. [Handling the First Format Sweep](#11-handling-the-first-format-sweep)
12. [Before vs After — Real Code Example](#12-before-vs-after--real-code-example)
13. [Enforcement Chain — The Three Layers](#13-enforcement-chain--the-three-layers)
14. [Frequently Asked Questions](#14-frequently-asked-questions)
15. [Troubleshooting](#15-troubleshooting)
16. [Appendix — Checklist for New Repositories](#16-appendix--checklist-for-new-repositories)

---

## 1. Overview

Prettier is an **opinionated code formatter** that enforces a consistent code style across every file in a repository. Unlike a linter, Prettier does not check for bugs or bad practices — it controls **visual formatting only**: indentation, line length, quotes, semicolons, bracket placement, trailing commas, and whitespace.

When properly integrated, Prettier eliminates all formatting debates during code review, makes git diffs cleaner, and ensures every developer's code looks identical regardless of their editor, OS, or personal preferences.

This document is the authoritative guide for integrating Prettier into any frontend repository at our organization. Every FE repository is expected to follow this standard.

---

## 2. Why Prettier — The Problem It Solves

### Problems Without Prettier

| Problem | Impact | Frequency |
|---|---|---|
| Formatting debates in code reviews | Reviewer time wasted on style instead of logic | Every PR |
| Inconsistent quote styles across files | Codebase feels unprofessional, hard to grep | Constant |
| Trailing whitespace and mixed line endings | Noise in git diffs; phantom "changes" that are just whitespace | Weekly |
| Editor auto-format wars | Developer A's VS Code reformats Developer B's code, creating unnecessary diff lines | Weekly |
| Merge conflicts from indentation | Two developers format the same block differently on separate branches | Monthly |
| New developer onboarding friction | "What style do we follow?" has no clear answer | Every new hire |

### What Prettier Does

- Parses your code into an AST (Abstract Syntax Tree)
- Reprints it from scratch using its own formatting rules
- The output is deterministic — same code in, same formatted code out, every time, on every machine

### What Prettier Does NOT Do

| Concern | Tool |
|---|---|
| Catch bugs and logic errors | ESLint |
| Enforce naming conventions | ESLint custom rules |
| Type checking | TypeScript |
| Code security scanning | Gitleaks, SonarQube |
| Visual formatting (spacing, quotes, commas) | **Prettier** |

**Key principle:** ESLint and Prettier have different jobs. ESLint handles **code quality**. Prettier handles **code style**. They must be configured to not conflict with each other (see Section 7).

---

## 3. Architecture — How Prettier Fits Into the Toolchain

```
Developer writes code
        │
        ▼
┌──────────────────────┐
│  Editor (VS Code)    │  ← Format on Save (Prettier extension)
│  .prettierrc config  │
└──────────────────────┘
        │
        ▼
┌──────────────────────┐
│  git commit           │  ← Pre-commit hook (Husky + lint-staged)
│  Runs Prettier on     │     Only processes staged files — fast
│  staged files only    │
└──────────────────────┘
        │
        ▼
┌──────────────────────┐
│  CI / Docker Build    │  ← npm run format:check
│  Fails the build if   │     Hard gate — nothing unformatted ships
│  any file is off      │
└──────────────────────┘
        │
        ▼
   Deployed to staging / production
```

Three independent enforcement layers. A developer would need to bypass all three to ship unformatted code.

---

## 4. Company Standard Configuration

All FE repositories must use the following configuration as the baseline. Teams may adjust `printWidth` based on their codebase, but all other values are standardized.

### 4.1 — `.prettierrc`

```json
{
  "semi": true,
  "singleQuote": false,
  "jsxSingleQuote": false,
  "trailingComma": "es5",
  "tabWidth": 2,
  "useTabs": false,
  "printWidth": 100,
  "bracketSpacing": true,
  "bracketSameLine": false,
  "arrowParens": "always",
  "endOfLine": "lf",
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

> **Note:** If your repository does not use Tailwind CSS, remove the `plugins` line entirely.

### 4.2 — `.prettierignore`

```
# Dependencies
node_modules/

# Build output
build/
dist/
.next/
out/

# Public assets (third-party scripts, vendor files)
public/

# Generated / lock files
package-lock.json
yarn.lock
pnpm-lock.yaml
*.min.js
*.min.css

# Environment files
.env
.env.*
sampleenv
```

### 4.3 — `.editorconfig`

```ini
root = true

[*]
charset = utf-8
end_of_line = lf
indent_style = space
indent_size = 2
trim_trailing_whitespace = true
insert_final_newline = true

[*.md]
trim_trailing_whitespace = false
```

This file ensures every editor (VS Code, IntelliJ, WebStorm, vim, Sublime) agrees on indentation and line endings before Prettier even runs. It prevents the classic "someone opened this file on Windows and now every line shows as changed in the diff" problem.

---

## 5. Step-by-Step Integration Guide

Follow these steps in order. The entire integration takes approximately 30–45 minutes.

### Step 1 — Install dependencies

```bash
npm install -D prettier@^3 eslint-config-prettier husky lint-staged
```

If your project uses Tailwind CSS, also install:

```bash
npm install -D prettier-plugin-tailwindcss
```

**Package purposes:**

| Package | Purpose |
|---|---|
| `prettier` | The formatter itself |
| `eslint-config-prettier` | Disables ESLint rules that conflict with Prettier |
| `husky` | Manages git hooks (pre-commit, pre-push, etc.) |
| `lint-staged` | Runs tools on git-staged files only (not the full codebase) |
| `prettier-plugin-tailwindcss` | Auto-sorts Tailwind CSS class names (optional) |

### Step 2 — Create configuration files

Create the three files from Section 4 in your project root (same directory as `package.json`):

- `.prettierrc`
- `.prettierignore`
- `.editorconfig`

### Step 3 — Update ESLint configuration

Add `'prettier'` as the **last** entry in the `extends` array of your ESLint config.

**If you use `.eslintrc.cjs`:**

```js
module.exports = {
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
    'prettier',  // MUST be last — disables all conflicting ESLint style rules
  ],
  // ... rest of config
}
```

**If you use `eslint.config.js` (flat config, ESLint v9+):**

```js
import prettierConfig from "eslint-config-prettier";

export default [
  // ... your other configs
  prettierConfig, // MUST be last
];
```

Also: if your `package.json` has a stale `"eslintConfig"` block (common leftover from Create React App), **remove it entirely**. It conflicts with your dedicated ESLint config file.

### Step 4 — Add npm scripts to `package.json`

```json
{
  "scripts": {
    "format": "prettier --write \"src/**/*.{js,jsx,ts,tsx,css,json}\"",
    "format:check": "prettier --check \"src/**/*.{js,jsx,ts,tsx,css,json}\"",
    "prepare": "husky"
  }
}
```

**Script purposes:**

| Script | When to use | What it does |
|---|---|---|
| `npm run format` | Manual — fix all files | Rewrites every file in `src/` with correct formatting |
| `npm run format:check` | CI / Docker — gate the build | Reads every file, exits non-zero if anything is unformatted. Does not modify files. |
| `prepare` | Automatic — runs on `npm install` | Activates Husky git hooks for every developer |

**Important note on `prepare` for monorepos or nested structures:**

If your `.git/` directory is **not** in the same directory as `package.json` (e.g., `.git/` is one level above), you need:

```json
"prepare": "cd .. && husky"
```

This tells Husky to look for `.git/` in the parent directory.

### Step 5 — Add lint-staged configuration to `package.json`

```json
{
  "lint-staged": {
    "src/**/*.{js,jsx,ts,tsx}": [
      "prettier --write"
    ],
    "src/**/*.{css,json}": [
      "prettier --write"
    ]
  }
}
```

This tells lint-staged: when a commit happens, run Prettier on only the staged files that match these patterns. This is fast — a typical commit touching 2–3 files completes in under a second.

### Step 6 — Initialize Husky and create the pre-commit hook

```bash
npx husky init
```

This creates a `.husky/` directory. Replace the contents of `.husky/pre-commit` with:

```bash
npx lint-staged
```

If your `package.json` is in a subdirectory (not the git root), the pre-commit hook should be:

```bash
cd <your-app-directory> && npx lint-staged
```

Make sure the file is executable:

```bash
chmod +x .husky/pre-commit
```

### Step 7 — Add format check to Dockerfile (if applicable)

Add `npm run format:check` **before** the build step in your Dockerfile:

```dockerfile
RUN npm ci
COPY ./ /usr/src/app
RUN npm run format:check    # Fails the build if any file is unformatted
RUN npm run build
```

### Step 8 — Run the initial format sweep

```bash
npm run format
```

Commit the result as a single dedicated commit:

```bash
git add -A
git commit -m "chore: apply prettier formatting to entire codebase"
```

---

## 6. Rule-by-Rule Explanation

Every rule in `.prettierrc` and why we chose it:

### `"semi": true`
**What:** Always add semicolons at the end of statements.  
**Why:** JavaScript's Automatic Semicolon Insertion (ASI) has well-documented edge cases that can cause bugs. Explicit semicolons are unambiguous. This is the industry standard for enterprise React codebases.

### `"singleQuote": false`
**What:** Use double quotes for strings (`"hello"` not `'hello'`).  
**Why:** JSX is a superset of HTML, and HTML universally uses double quotes for attributes. Using double quotes for JS strings too means visual consistency between JSX attributes and JS imports. Enterprise style guides (Airbnb, Google, Meta) default to double quotes for JSX projects. Additionally, most existing codebases at our organization already use double quotes — keeping this avoids a massive diff on the first format sweep.

### `"jsxSingleQuote": false`
**What:** Use double quotes in JSX attributes (`className="foo"` not `className='foo'`).  
**Why:** HTML convention. There is no reason to diverge from this.

### `"trailingComma": "es5"`
**What:** Add trailing commas in multi-line objects, arrays, and destructuring. Do NOT add them in function parameters.  
**Why:** Trailing commas make git diffs cleaner — adding a new item to a list only shows 1 changed line instead of 2. `"es5"` is the safe default that avoids trailing commas in function parameters (which some older tooling mishandles).

**Example:**

```javascript
// Without trailing comma — adding "grape" changes 2 lines in git diff
const fruits = [
  "apple",
- "banana"
+ "banana",
+ "grape"
];

// With trailing comma — adding "grape" changes only 1 line
const fruits = [
  "apple",
  "banana",
+ "grape",
];
```

### `"tabWidth": 2`
**What:** Use 2 spaces for indentation.  
**Why:** Industry standard for JavaScript/React. Keeps deeply nested JSX readable without excessive horizontal scrolling.

### `"useTabs": false`
**What:** Use spaces, not tabs.  
**Why:** Spaces render consistently in every editor, every code review tool, and every terminal. Tabs render at different widths depending on the tool. Spaces eliminate this inconsistency.

### `"printWidth": 100`
**What:** Wrap lines that exceed 100 characters.  
**Why:** React component files frequently have long prop chains (MUI, Radix UI, styled-components). A `printWidth` of 80 (the Prettier default) wraps these too aggressively, making simple components span many more lines than necessary. 100 characters is a pragmatic middle ground that reads well on modern monitors while still fitting in code review side-by-side diffs.

**Adjustable:** Teams with very different component libraries may use 80 or 120. This is the one value that can be adjusted per-repository.

### `"bracketSpacing": true`
**What:** Add spaces inside object braces: `{ foo: bar }` not `{foo: bar}`.  
**Why:** Improves readability, especially in destructuring and imports.

### `"bracketSameLine": false`
**What:** Put the closing `>` of a multi-attribute JSX tag on a new line.  
**Why:** Makes it visually clear where JSX attributes end and children begin.

```jsx
// bracketSameLine: false (our standard)
<Button
  variant="contained"
  color="primary"
  onClick={handleClick}
>
  Submit
</Button>

// bracketSameLine: true (NOT our standard)
<Button
  variant="contained"
  color="primary"
  onClick={handleClick}>
  Submit
</Button>
```

### `"arrowParens": "always"`
**What:** Always use parentheses around arrow function parameters: `(x) => x` not `x => x`.  
**Why:** Consistency. When you add a second parameter or a type annotation, you'd need to add parentheses anyway. Always having them avoids unnecessary diffs.

### `"endOfLine": "lf"`
**What:** Enforce Unix-style line endings (`\n`) everywhere.  
**Why:** Windows uses `\r\n` (CRLF), Unix/macOS use `\n` (LF). Without this, a Windows developer cloning the repo can accidentally convert every line ending in a file, making git show every single line as "changed." Enforcing `lf` prevents this entirely.

### `"plugins": ["prettier-plugin-tailwindcss"]`
**What:** Automatically sorts Tailwind CSS classes in the official recommended order.  
**Why:** Tailwind classes can be written in any order (`flex justify-center items-center` vs `items-center flex justify-center`). Without a sorter, class order becomes a code review debate. This plugin eliminates that. Remove this line if your project does not use Tailwind.

---

## 7. ESLint and Prettier — Resolving the Conflict

### The Problem

ESLint has its own formatting rules (quote style, semicolons, indentation, spacing). Prettier also has opinions on these exact same things. When both run on the same file, they fight:

1. ESLint says: *"use single quotes"*
2. Prettier says: *"I reformatted to double quotes"*
3. ESLint says: *"that's a lint error, fix it"*
4. Infinite loop.

### The Solution — `eslint-config-prettier`

`eslint-config-prettier` is an ESLint config that **turns off every ESLint rule that conflicts with Prettier**. It does not add any rules — it only disables conflicting ones. After adding it, the responsibilities are cleanly separated:

| Concern | Handled by |
|---|---|
| Quote style, semicolons, commas, spacing, indentation, line length, bracket placement | **Prettier** |
| Unused variables, missing dependencies in useEffect, React hooks rules, no-console, etc. | **ESLint** |

### Why We Do NOT Use `eslint-plugin-prettier`

There is another package called `eslint-plugin-prettier` that runs Prettier *inside* ESLint as a rule. **We do not use this.** Reasons:

- Significantly slower — Prettier runs per-file inside every ESLint invocation
- Prettier errors show up as red ESLint squiggles — confusing for developers
- The Prettier team themselves [do not recommend this approach](https://prettier.io/docs/en/integrating-with-linters.html)
- More complex to configure and maintain

The correct approach is `eslint-config-prettier` (config, not plugin): let each tool run independently, with non-overlapping responsibilities.

---

## 8. Pre-Commit Hooks with Husky + lint-staged

### What Husky Does

Husky manages git hooks. Git hooks are scripts that run at specific points in the git workflow (before commit, before push, etc.). Husky makes these hooks easy to set up, version-controlled (they live in `.husky/` in the repo), and automatically activated when any developer runs `npm install`.

### What lint-staged Does

lint-staged runs commands **only on the files that are currently staged** (`git add`-ed) for the current commit. Without lint-staged, you would run Prettier on the entire `src/` directory on every commit — slow and unnecessary. With lint-staged, a commit touching 3 files only formats those 3 files.

### How They Work Together

```
git add src/pages/Dashboard/index.jsx
git commit -m "feat: add dashboard filters"

  1. Git fires the pre-commit hook
  2. Husky catches it, runs .husky/pre-commit
  3. .husky/pre-commit runs: npx lint-staged
  4. lint-staged finds staged files matching src/**/*.{js,jsx}
  5. lint-staged runs: prettier --write src/pages/Dashboard/index.jsx
  6. If Prettier changed the file → it's now formatted but unstaged
     → Developer sees: "your staged files were modified, please re-stage"
     → Developer runs: git add . && git commit -m "feat: add dashboard filters"
  7. If Prettier did NOT change the file → commit goes through immediately
```

### Performance

lint-staged on 2–3 staged files: **< 1 second**  
lint-staged on 10+ staged files: **1–3 seconds**  
Running `npm run format` on 1,255 files: **~9 seconds**

Pre-commit hooks add negligible overhead to the development workflow.

### Bypassing (Emergency Only)

If a developer absolutely must commit without the hook (broken build, urgent hotfix), they can use:

```bash
git commit --no-verify -m "hotfix: critical production fix"
```

The `--no-verify` flag skips all git hooks. This should be used extremely rarely. The CI/Docker `format:check` layer will still catch unformatted code before deployment.

---

## 9. CI/CD and Docker Integration

### Dockerfile

Add `npm run format:check` before the build step:

```dockerfile
RUN npm ci
COPY ./ /usr/src/app
RUN npm run format:check    # Gate: fails the build if any file is unformatted
RUN npm run build
```

`format:check` reads all files and exits with a non-zero code if any file does not match the Prettier configuration. It **does not modify files** — it only reports.

**What a failure looks like:**

```
[warn] src/pages/Dashboard/index.jsx
[warn] src/components/Header/styles.js
[warn] Code style issues found in 2 files. Forgot to run Prettier?
```

**Build time impact:** `format:check` on a typical FE repository with 1,000+ files adds approximately 5–10 seconds to the Docker build. This is negligible compared to the `npm run build` step.

### GitHub Actions / CI Pipeline (non-Docker)

If your repository uses GitHub Actions instead of or in addition to Docker:

```yaml
jobs:
  lint-and-format:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
          cache: npm
      - run: npm ci
      - run: npm run format:check
      - run: npm run lint
      - run: npm run build
```

---

## 10. IDE Setup for Developers

### VS Code (Recommended)

**1. Install the Prettier extension:**

- Extension ID: `esbenp.prettier-vscode`
- Install from the Extensions panel or run: `ext install esbenp.prettier-vscode`

**2. Add these settings to your VS Code settings (User or Workspace):**

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.formatOnPaste": false,
  "files.eol": "\n"
}
```

**What each setting does:**

| Setting | Effect |
|---|---|
| `editor.defaultFormatter` | Uses Prettier for all formatting instead of VS Code's built-in formatter |
| `editor.formatOnSave` | Automatically formats the file every time you press Cmd+S / Ctrl+S |
| `editor.formatOnPaste` | Disabled — formatting pasted code can be disruptive |
| `files.eol` | Ensures new files use Unix line endings |

**3. (Optional) Create a `.vscode/settings.json` in the repository:**

To enforce these settings for all developers who clone the repo, commit a `.vscode/settings.json`:

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "[javascript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[javascriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[json]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[css]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

### Cursor IDE

Same as VS Code — Cursor uses the same settings system and supports the same Prettier extension.

### IntelliJ / WebStorm

1. Go to **Settings → Languages & Frameworks → JavaScript → Prettier**
2. Set Prettier package path to `node_modules/prettier`
3. Check **On save** and **On 'Reformat Code' action**
4. Set file pattern: `{**/*.{js,jsx,ts,tsx,css,json}}`

### vim / Neovim

Use [`prettier/vim-prettier`](https://github.com/prettier/vim-prettier) or configure via your LSP client (e.g., coc.nvim, nvim-lspconfig with null-ls/none-ls).

---

## 11. Handling the First Format Sweep

When Prettier runs on an existing codebase for the first time, it reformats every file. Here is the recommended process to minimize disruption.

### Pre-Sweep Checklist

1. **Coordinate timing** — notify the team at least 2–3 days in advance: *"Prettier formatting sweep will be merged on [date]. Please rebase your branches after that."*
2. **Fix existing ESLint warnings** — if your lint script uses `--max-warnings 0`, fix all warnings before the sweep. Otherwise, lint-staged will block commits on pre-existing issues.
3. **Merge or note all active feature branches** — active branches will need a rebase after the sweep commit.

### Running the Sweep

```bash
npm run format
git add -A
git commit -m "chore: apply prettier formatting to entire codebase"
```

### Post-Sweep — Rebasing Feature Branches

Every developer with an active feature branch should run:

```bash
git fetch origin
git rebase origin/main
```

If conflicts arise, they will be formatting-only conflicts. Accept the incoming (main) version for any formatting-only changes, then re-run `npm run format` on your branch:

```bash
# During rebase, if a conflict is purely formatting:
git checkout --theirs <conflicted-file>
npm run format
git add <conflicted-file>
git rebase --continue
```

### Preserving `git blame`

The format sweep commit will appear in `git blame` for every line it touched. To skip it in blame:

```bash
# Create a file listing commits to ignore in blame
echo "<commit-hash-of-format-sweep>" > .git-blame-ignore-revs

# Configure git to use it
git config blame.ignoreRevsFile .git-blame-ignore-revs
```

Commit `.git-blame-ignore-revs` to the repository so all developers benefit:

```bash
git add .git-blame-ignore-revs
git commit -m "chore: add prettier sweep commit to git blame ignore list"
```

---

## 12. Before vs After — Real Code Example

Here is a real component from our codebase showing the Prettier diff.

### Before Prettier

```jsx
import React, {useMemo, useState,useEffect} from 'react'

import {BreakdownTableContainer,ButtonsContainer,Header,TitleContainer,
  PaginationContainer,SubHeaderContainer,TableContainer,
  Note,InfoContainer,Arrow,InfoText} from './styles'

const BreakdownTable = ({data,config,filters,combinedFilters,
  advancedFilters,advancedFiltersOptions,widgetId}) => {

  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [searchText,setSearchText] = useState('')
  const [isColumnSelectionOpen,toggleColumnSelection] = useState(false)

  const columns = useMemo(() => {
    if(!config) return []
    return getColumnsFromSelections({data: tableData,config,
      source: filters?.source,selections: columnSelections,
      showBackfill,toggleBackfill: setShowBackfill})
  }, [tableData,config,filters?.source,columnSelections,showBackfill])

  return <BreakdownTableContainer>
    <Header>
      <TitleContainer>
        <Title text={config?.title || 'Breakdown table'}/>
        <div style={{display:'flex',alignItems:'center',gap:'0.5rem'}}>
          <Icon name='info' />
          <InfoText>Table shows the latest order data and is not affected by date filters</InfoText>
        </div>
      </TitleContainer>
    </Header>
  </BreakdownTableContainer>
}
```

### After Prettier

```jsx
import React, { useMemo, useState, useEffect } from "react";

import {
  BreakdownTableContainer,
  ButtonsContainer,
  Header,
  TitleContainer,
  PaginationContainer,
  SubHeaderContainer,
  TableContainer,
  Note,
  InfoContainer,
  Arrow,
  InfoText,
} from "./styles";

const BreakdownTable = ({
  data,
  config,
  filters,
  combinedFilters,
  advancedFilters,
  advancedFiltersOptions,
  widgetId,
}) => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [searchText, setSearchText] = useState("");
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false);

  const columns = useMemo(() => {
    if (!config) return [];
    return getColumnsFromSelections({
      data: tableData,
      config,
      source: filters?.source,
      selections: columnSelections,
      showBackfill,
      toggleBackfill: setShowBackfill,
    });
  }, [tableData, config, filters?.source, columnSelections, showBackfill]);

  return (
    <BreakdownTableContainer>
      <Header>
        <TitleContainer>
          <Title text={config?.title || "Breakdown table"} />
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Icon name="info" />
            <InfoText>
              Table shows the latest order data and is not affected by date filters
            </InfoText>
          </div>
        </TitleContainer>
      </Header>
    </BreakdownTableContainer>
  );
};
```

### What Changed

| Aspect | Before | After |
|---|---|---|
| Quotes | Mixed single/double | Consistent double quotes everywhere |
| Semicolons | Missing in some places | Present on every statement |
| Import formatting | Cramped single-line imports | One import per line when > 3 items |
| Object spacing | `{display:'flex',alignItems:'center'}` | `{ display: "flex", alignItems: "center" }` |
| Function parameters | Inline, hard to scan | Destructured on separate lines |
| Trailing commas | Missing | Present in all multi-line structures |
| JSX return | No parentheses wrapping | Wrapped in `return ( ... )` |

---

## 13. Enforcement Chain — The Three Layers

| Layer | Tool | When It Runs | What Happens on Failure | Can Be Bypassed? |
|---|---|---|---|---|
| **Layer 1 — Editor** | VS Code Prettier extension | On every file save (Cmd+S) | File is auto-formatted | Yes — developer can disable extension |
| **Layer 2 — Pre-commit** | Husky + lint-staged | On every `git commit` | Commit is blocked; files are auto-fixed | Yes — `git commit --no-verify` |
| **Layer 3 — CI/Docker** | `npm run format:check` | On every build | Build fails, deployment blocked | No — this is the hard gate |

**Design philosophy:** Layers 1 and 2 are developer conveniences — they catch issues early and fix them automatically. Layer 3 is the non-bypassable safety net. Even if a developer disables their editor extension and uses `--no-verify`, the CI/Docker build will reject unformatted code.

---

## 14. Frequently Asked Questions

### Q: Will Prettier break my code logic?

**No.** Prettier only changes whitespace, line breaks, quotes, semicolons, commas, and bracket placement. It parses your code into an AST and reprints it. If the AST-level logic is the same, the code behavior is identical. Prettier has been used in production at Meta, Google, Stripe, Airbnb, and thousands of other companies for years.

### Q: Does this slow down the Docker build?

`npm run format:check` adds approximately 5–10 seconds to the build. The `npm run build` (Vite compilation) step takes 30–120 seconds. The added time is negligible.

### Q: What if I need to commit code that Prettier would change?

Use `// prettier-ignore` above the specific line or block:

```javascript
// prettier-ignore
const matrix = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];
```

Prettier will skip that block entirely. Use this sparingly — it should be the exception, not the norm.

### Q: Can I use a different Prettier config in my repository?

The rules in Section 4 are the company standard. The only value that may be adjusted per-repository is `printWidth` (80, 100, or 120). All other values must remain consistent across repositories to ensure developers can switch between repos without confusion.

### Q: What happens to my active feature branch after the format sweep?

Rebase onto `main` after the sweep commit is merged. Formatting-only merge conflicts are resolved by accepting the incoming (main) version and running `npm run format` on your branch. See Section 11 for the full process.

### Q: Does Prettier work with TypeScript?

Yes. Prettier supports `.ts` and `.tsx` files natively. No additional plugins are needed. Ensure your `format` script glob includes `ts,tsx`:

```json
"format": "prettier --write \"src/**/*.{js,jsx,ts,tsx,css,json}\""
```

### Q: Does Prettier format CSS / Tailwind?

Yes. Prettier formats `.css` files by default. With `prettier-plugin-tailwindcss`, it also sorts Tailwind class names in JSX `className` attributes and `clsx()` / `cn()` calls.

### Q: What about styled-components?

Prettier formats the CSS inside styled-component template literals automatically. No additional configuration is needed.

---

## 15. Troubleshooting

### "ESLint and Prettier are conflicting"

**Symptom:** ESLint shows errors that Prettier immediately re-introduces on save.  
**Fix:** Ensure `'prettier'` (or `prettierConfig` for flat config) is the **last** entry in your ESLint `extends` array. The order matters — `eslint-config-prettier` must override all previous formatting rules.

### "Husky hooks are not running"

**Symptom:** `git commit` goes through without running Prettier.  
**Fix:** Run `npm install` to trigger the `prepare` script. Verify `.husky/pre-commit` exists and is executable (`chmod +x .husky/pre-commit`).

### "format:check fails but format doesn't change anything"

**Symptom:** `npm run format:check` reports files, but `npm run format` says nothing changed.  
**Fix:** This usually means `.prettierignore` and the script glob are mismatched. Ensure the `--check` and `--write` scripts use the same glob pattern.

### "Prettier formats file differently on different machines"

**Symptom:** Two developers get different Prettier output.  
**Fix:** Ensure both developers are on the same Prettier version. Run `npx prettier --version` on both machines. If versions differ, delete `node_modules/` and `package-lock.json`, then run `npm install`.

### "Cannot find module 'prettier-plugin-tailwindcss'"

**Symptom:** Error when running `npm run format`.  
**Fix:** The plugin must be installed as a devDependency: `npm install -D prettier-plugin-tailwindcss`. If your project does not use Tailwind, remove the `"plugins"` line from `.prettierrc`.

### "Line endings keep changing"

**Symptom:** Git shows every line in a file as changed, but the content is the same.  
**Fix:** This is a CRLF vs LF issue. The `.prettierrc` has `"endOfLine": "lf"` and `.editorconfig` has `end_of_line = lf`. Additionally, configure git:

```bash
git config --global core.autocrlf input
```

---

## 16. Appendix — Checklist for New Repositories

Use this checklist when integrating Prettier into any new or existing FE repository:

- [ ] **Install dependencies:** `npm install -D prettier@^3 eslint-config-prettier husky lint-staged`
- [ ] **Install Tailwind plugin (if applicable):** `npm install -D prettier-plugin-tailwindcss`
- [ ] **Create `.prettierrc`** with the standard config from Section 4.1
- [ ] **Create `.prettierignore`** with the standard ignores from Section 4.2
- [ ] **Create `.editorconfig`** with the standard config from Section 4.3
- [ ] **Update ESLint config** — add `'prettier'` as the last entry in `extends`
- [ ] **Remove stale `eslintConfig` from `package.json`** (if present)
- [ ] **Add `format` script** to `package.json`
- [ ] **Add `format:check` script** to `package.json`
- [ ] **Add `prepare` script** to `package.json`
- [ ] **Add `lint-staged` config** to `package.json`
- [ ] **Initialize Husky:** `npx husky init`
- [ ] **Create `.husky/pre-commit`** with `npx lint-staged`
- [ ] **Add `npm run format:check`** to Dockerfile / CI pipeline before the build step
- [ ] **Run the initial format sweep:** `npm run format`
- [ ] **Commit the sweep:** `git commit -m "chore: apply prettier formatting to entire codebase"`
- [ ] **Add sweep commit to `.git-blame-ignore-revs`**
- [ ] **Communicate to the team** — all developers must run `npm install` after pulling
- [ ] **(Optional) Commit `.vscode/settings.json`** with `formatOnSave` enabled

---

*This document is maintained by Frontend Engineering. For questions or exceptions, contact the FE platform team.*
