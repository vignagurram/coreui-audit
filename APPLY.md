# Apply the Day 4 package to your fork

This package adds the design system, rebuilds your four screens (Dashboard, Users, Add user, Sign in), and adds the tests, the docs site and the one-command run.

## 1. Before you copy anything (5 minutes)

Open a terminal in your fork and make a branch:

```powershell
git checkout -b day4-design-system
git status
```

Check that these files are where I expect them. Each command should print one path:

```powershell
Get-ChildItem src -Recurse -Filter DefaultLayout.*
Get-ChildItem src\views -Recurse -Include Dashboard.jsx,Tables.jsx,FormControl.jsx,Login.jsx
Get-ChildItem src -Filter routes.js
```

Expected (these match your project): `src\layout\DefaultLayout.jsx`, `src\views\dashboard\Dashboard.jsx`, `src\views\components\tables\Tables.jsx`, `src\views\forms\form-control\FormControl.jsx`, `src\views\authentication\login\Login.jsx` and `src\routes.js`.

If any path is different (for example the folder is `layouts`, not `layout`), copy my file to the folder you have instead of the one in the zip.

## 2. Copy the files

Unzip the package over the root of your fork and choose to overwrite when asked. These existing files are replaced:

- `package.json`, `eslint.config.mjs`, `.gitignore`
- `src/layout/DefaultLayout.jsx`
- the four screen files listed above

Everything else is new.

## 3. Install and format

```powershell
npm install
npm run format
npm run lint
```

`npm run format` runs Prettier over the new files so that `npm run lint` is clean. If lint still reports something, paste the output to me.

## 4. Run it

```powershell
npm run dev
```

This starts both the app (http://localhost:3000) and the docs site (http://localhost:6006). Or run them one at a time with `npm start` and `npm run docs`.

Sign in with any valid email address and a password of 8 or more characters.

## 5. Run the checks

```powershell
npm run test:setup          # once: downloads the test browser
npm test                    # unit tests (23)
npm run tokens:check        # colour contrast of every token pair
npm run test:visual:update  # once: saves the screen snapshots on your machine
npm run test:e2e            # accessibility, flows and snapshots
```

Then commit the snapshots and the check output:

```powershell
git add tests audit
git commit -m "Day 4: design system applied to four screens, with tests"
```

`npm run check` runs lint, the token check, the unit tests and the browser tests in one go.

## 6. After a successful run

- `audit/after/axe-*.json` is your WCAG AA evidence for Day 5. Compare it with your "before" results (Dashboard 75 issues, Form Control 44).
- Run your inventory script again for the "after" numbers: `powershell -ExecutionPolicy Bypass -File .\audit\inventory.ps1 -Out .\audit\after`. The tokens count as colours there because they are defined in one file, so report where the colours live, not only how many there are.
- The old shell files (`AppHeader`, `AppSidebar`, `AppSidebarNav`, `AppBreadcrumb`, `AppFooter`, `AppContent`, `_nav.jsx`) are no longer used by the four screens. Delete them only after this check shows nothing else imports them:

```powershell
Select-String -Path src\*.js*,src\views\**\*.js* -Pattern "AppHeader|AppSidebar|AppBreadcrumb|AppFooter|AppContent|_nav"
```

## What is in the package

| Folder or file | What it is |
|---|---|
| `src/design-system/` | Tokens (`styles/_tokens.scss`), 28 components and helpers, formatting helpers, and a Storybook story for each component |
| `src/app/` | Users data, sign-in, import, status and the sample data |
| `src/layout/DefaultLayout.jsx` | The signed-in frame and the routes |
| `src/views/...` | The four reworked screens |
| `tests/` | Unit tests, browser tests, snapshots folder and sample import files |
| `.storybook/` | Docs site setup |
| `scripts/check-tokens.mjs` | Contrast check for the tokens |
| `docs/FINDINGS-COVERAGE.md` | How each of your findings was handled |

## What was and was not tested

I could not run `npm install` or your real toolchain here, so these were **not** run: Sass compile, Prettier, ESLint, Storybook, the Playwright config against your Vite server, axe, and the real Chart.js drawing.

What I did check:

- Every JavaScript and JSX file parses.
- The 23 unit tests pass.
- All 31 colour pairs in the tokens pass WCAG AA.
- The four screens render in a real browser with no console errors, on desktop and phone width. For this I used stand-ins for the router, Chart.js and the Sass compiler.
- A browser run of 18 flow checks passed: sign in and out, validation, add user, sorting, search, CSV and JSON import, reset, dialogs, skip link and landmarks.
- Every button, link, input and progress bar on the four screens has an accessible name.

If anything fails on your machine, paste the full error and I will fix it.
