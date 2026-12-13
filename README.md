# CoreUI Design System Audit and Implementation

A dark-theme accessibility audit and design-system implementation based on the **CoreUI Free React Admin Template**. This project documents the original interface review, introduces reusable UI components and design tokens, and applies the updated design system to key application screens.

**Repository:** https://github.com/vignagurram/coreui-audit  
**Branch:** `day4-design-system`

---

## 1. Project Overview

This project focuses on auditing and improving the CoreUI Free React Admin Template, a React-based admin dashboard.

The work includes an accessibility and UI review of the original Dashboard, Form Control, Tables, and Login screens. Based on the audit findings, a reusable dark-theme design system was developed and applied to the application.

The project also introduces Users and Add User screens to demonstrate reusable table and form components in practical application workflows.

## 2. Objectives

- Review the original interface for accessibility and usability issues.
- Identify colour contrast, typography, spacing, and component consistency problems.
- Record audit findings and supporting evidence.
- Establish reusable design tokens and UI components.
- Improve the consistency of the dark-theme interface.
- Apply the design system to key application screens.
- Validate the implementation using automated tests and build checks.

## 3. Features and Improvements

### Accessibility and UI Audit

- Manual review of four original screens: Dashboard, Form Control, Tables, and Login.
- Lighthouse accessibility checks.
- axe DevTools accessibility checks.
- Documentation of findings, priorities, and supporting screenshots.

### Design System

- Centralised colour, typography, and spacing tokens.
- Reusable buttons, inputs, cards, badges, and tables.
- Consistent component states and interaction styling.
- Shared design-system styles and documentation.

### Updated Application

- Updated Dashboard interface.
- Users management screen.
- Add User form.
- Updated Sign In screen.
- Reusable components for consistent layouts and interactions.

### Testing

- Unit tests.
- Visual regression tests.
- Design-token contrast checks.
- Production build verification.

## 4. Design System

The project uses a dark-theme design system with centralised design tokens.

### Colour Palette

| Token | Colour | Usage |
|---|---|---|
| Page Background | `#232B3A` | Main application background |
| Card Background | `#2F3848` | Cards and panels |
| Input Background | `#3E4653` | Form fields |
| Primary | `#403F6C` | Primary actions |
| Danger | `#9F2628` | Destructive actions |
| Focus | `#A89ABF` | Focus indicators |
| Primary Text | `#FFFFFF` | Main content |
| Secondary Text | `#E0E5EC` | Supporting content |
| Muted Text | `#D8DEE9` | Muted content |
| Link | `#E0DEFF` | Links |
| Border | `#8A96A8` | Component boundaries |

### Typography

- Font family: Roboto
- Font sizes: 12, 14, 16, 18, 20, 24, 30, 36, and 48 px.
- Font weights: 400, 500, 600, and 700.

### Spacing

The spacing scale uses 4, 8, 12, 16, 20, 24, 32, 40, 48, and 64 px.

### Components

The reusable component library includes:

- Buttons and icon buttons
- Input fields, checkboxes, selects, and text areas
- Cards and stat cards
- Badges and alerts
- Data tables
- Page headers
- Navigation and application shell components
- Loading and empty states
- Modal and progress components

## 5. Project Structure

```text
coreui-audit/
│
├── .storybook/
│   ├── main.js
│   └── preview.jsx
│
├── audit/
│   ├── baseline/
│   ├── day-2/
│   ├── inventory/
│   └── after/
│
├── docs/
│
├── public/
│
├── scripts/
│   └── check-tokens.mjs
│
├── src/
│   ├── app/
│   │   └── Application utilities and data
│   │
│   ├── components/
│   │   └── design-system/
│   │
│   ├── design-system/
│   │   ├── components/
│   │   ├── docs/
│   │   ├── styles/
│   │   └── index.js
│   │
│   ├── layout/
│   ├── scss/
│   └── views/
│       ├── authentication/
│       ├── dashboard/
│       ├── forms/
│       ├── components/
│       ├── users/
│       └── widgets/
│
├── tests/
│   ├── e2e/
│   ├── unit/
│   └── fixtures/
│
├── Findings.xlsx
├── APPLY.md
├── inventory.ps1
├── package.json
├── package-lock.json
├── playwright.config.mjs
└── README.md
```

## 6. Requirements

Before installing the project, ensure the following are available:

- Node.js (use a version supported by the installed Vite version).
- npm (included with Node.js).
- Git.
- A modern web browser such as Chrome or Edge.
- A code editor such as Visual Studio Code.

Check the installed versions:

```bash
node -v
npm -v
git --version
```

## 7. Installation

### Clone the repository

```bash
git clone --branch day4-design-system https://github.com/vignagurram/coreui-audit.git
```

### Navigate to the project folder

```bash
cd coreui-audit
```

### Install dependencies

```bash
npm ci
```

`npm ci` installs the dependencies recorded in `package-lock.json` and provides a reproducible installation.

## 8. Configuration

The project uses configuration files for application tooling and testing.

Important files include:

- `package.json` – project metadata, dependencies, and npm scripts.
- `vite.config.mjs` – Vite development and build configuration.
- `eslint.config.mjs` – ESLint configuration.
- `playwright.config.mjs` – Playwright end-to-end test configuration.
- `.storybook/main.js` – Storybook configuration.
- `src/scss/_design-tokens.scss` – centralised SCSS design tokens.
- `src/design-system/styles/` – design-system styles and token definitions.

The basic application setup does not require a separate database configuration.

## 9. Running the Application

Start the development environment:

```bash
npm run dev
```

Open the local application URL displayed in the terminal.

The project also includes Storybook for viewing and developing reusable components. Use the Storybook script listed in `package.json` if you want to launch it separately.

To stop the development server, press:

```text
Ctrl + C
```

## 10. Testing

Run the available validation commands from the project root.

### Lint

```bash
npm run lint
```

### Unit Tests

```bash
npm test
```

### Design Token Contrast Check

```bash
npm run tokens:check
```

### Production Build

```bash
npm run build
```

### Visual Regression Tests

To update visual snapshots:

```bash
npm run test:visual:update
```

Review generated screenshots before accepting updated snapshots.

The recorded project test results include 23 passing unit tests, 5 passing visual tests, a successful production build, and 31 configured colour pairs checked with no reported contrast failures.

**Accessibility note:** These results verify specific automated checks only. They do not establish complete WCAG compliance or accessibility certification.

## 11. Troubleshooting

### Dependencies fail to install

Try a clean dependency installation:

```bash
npm ci
```

If the lockfile and package configuration are out of sync, review the changes before regenerating the lockfile.

### Application does not start

- Confirm that you are inside the project directory.
- Check the Node.js and npm versions.
- Confirm that dependency installation completed successfully.
- Check whether the development port is already in use.
- Review the terminal output for errors.

### Port is already in use

Stop the process using the port or use the alternative local URL provided by Vite.

### Tests fail

- Confirm dependencies are installed.
- Check the terminal output for the failing test.
- For Playwright browser errors, install the required browser:

```bash
npx playwright install chromium
```

### Formatting errors

Run Prettier on the affected files or use the formatting command configured in `package.json`.

### Production build fails

Run:

```bash
npm run build
```

Review the first reported error and resolve it before trying again.

## 12. Uninstallation

To remove the project from your computer:

1. Stop any running development or test servers using `Ctrl + C`.
2. Close terminals opened inside the project.
3. Delete the local `coreui-audit` project folder.

On Windows PowerShell, from the parent directory:

```powershell
Remove-Item -Recurse -Force .\coreui-audit
```

This removes the local project copy only. It does not delete the GitHub repository.

## 13. Known Limitations

- The initial accessibility audit covers four original screens, not every screen or interaction in the template.
- Automated accessibility tools cannot identify every accessibility issue.
- Manual keyboard and screen-reader testing across browsers is still required.
- Some chart and table accessibility details require additional verification.
- Contrast checks cover configured colour pairs, not every possible rendered component and interaction state.
- Visual regression tests compare screenshots against stored snapshots and do not independently establish accessibility.
- Full WCAG compliance has not been claimed or certified.

## 14. Credits and Licence

### Credits

This project is based on the **CoreUI Free React Admin Template**.

Original project: https://github.com/coreui/coreui-free-react-admin-template

The audit, design-system additions, reusable components, documentation, and implementation work were developed as part of this project.

### Licence

The original CoreUI template is distributed under the MIT Licence.

Refer to the repository's `LICENSE` file for the applicable licence terms. Retain the original copyright and licence notices when redistributing the template or derivative work.

---

**Project:** CoreUI Design System Audit and Implementation  
**Repository:** https://github.com/vignagurram/coreui-audit  
**Branch:** `day4-design-system`