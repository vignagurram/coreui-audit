# How each audit finding was handled

This table maps every finding in `Findings.xlsx` to what changed in the fork. "Confirm with" says how to prove it: **axe** means the automated WCAG 2.1 AA test (`npm run test:e2e`, output in `audit/after/`), **tokens** means `npm run tokens:check`, **unit** means `npm test`, and **visual** means the screen snapshots.

## Dashboard

| ID | What changed | Confirm with |
|---|---|---|
| D1 | The unlabelled icon buttons (bell, list, mail, theme, ⋮, download) were removed because they did nothing. Every remaining icon-only button is an `IconButton`, which requires a label. | axe |
| D2 | No `<img>` elements remain. Avatars are decorative initials beside the person’s name. Country flags and payment icons are gone. | axe |
| D3 | All text and control colours come from tokens that pass AA (31 pairs checked). | tokens, axe |
| D4 | Every link has text that says where it goes. | axe |
| D5 | The chart has a written legend. Lines also differ by style and marker, not only colour. | visual |
| D6 | `Progress` requires a label, which becomes its accessible name. | axe |
| D7 | The chart has a text summary and a “View the chart data as a table” disclosure. | axe, e2e flow |
| D8 | The CoreUI shell that held the invalid ARIA value is replaced by `AppShell`. The new code uses only valid attributes. | axe |
| D9 | One `<main>` landmark, plus a skip link. | e2e flow, axe |
| D10 | Status is a text badge (Active, Invited, Suspended) in the Status column. There are no colour-only dots. | visual |
| D11 | The y axis runs 0 to 250K in even steps of 50K. The subtitle is built from the same data as the axis (Jun to Dec 2026). | visual |
| D12 | All numbers, percentages and dates go through `format.mjs`: “26K”, “29,703”, “40.2%”, “Mar 1, 2026”. | unit |
| D13 | The navigation is a real `<ul>` of `<li>` items. | axe |
| D14 | All data uses one accent colour. Status is carried by words. Red is only used for destructive and error states. | visual |
| D15 | One `StatCard` replaces the four tile styles. Brand cards are removed. | visual |
| D16 | One `Card` component sets the title, description and padding. The Sales card was removed. | visual |
| D17 | Text columns are left-aligned. Numbers use the same alignment rule in every table. | visual |
| D18 | KPI numbers are calculated from one data source, so the same metric cannot show two values. | visual |

## Form Control (now “Add user”)

| ID | What changed | Confirm with |
|---|---|---|
| FC1 | Control borders are 3.18:1 to 4.74:1 against their backgrounds. | tokens, axe |
| FC2 | Placeholders are not used. The format goes in a hint under the label. | visual |
| FC3 | Same as D1, D2, D4, D8 and D9. | axe |
| FC4 | Read-only fields have no fill and a dashed border. Disabled fields are dimmed. Both are shown in Storybook. The screen uses a read-only User ID. | visual, docs site |
| FC5 | The “Choose file” button is styled as a primary button (used on the Users import). | visual |
| FC6 | Buttons and the selected navigation item use the one primary colour. Links use the link colour. | visual |
| FC7 | No inline rows remain. All fields are stacked, and heights come from tokens. | visual |
| FC8 | Every label sits above its field. | visual |
| FC9 | The form card is limited to 640px. Search and file fields are limited to 360px. | visual |
| FC10 | Type sizes come from the scale: 14px labels and hints, 16px body. | visual |
| FC11 | One `Card` with a title and description. The Preview/Code tab chrome is gone. | visual |
| FC12 | The duplicate demo examples are gone. | visual |

## Tables (now “Users”)

| ID | What changed | Confirm with |
|---|---|---|
| T1, T2, T3 | Same as D3, D4 and D1/D2/D8. | tokens, axe |
| T4 | The pastel variant rows are removed. There is one table style. | visual |
| T5 | Columns are User, Team, Role, Status, Storage used and Last active. | visual |
| T6 | The promo banner is not on the reworked screens. | visual |
| T7, T8 | Same as D13 and D9. | axe |
| T9 | One header style for every table. | visual |
| T10 | One table with one set of columns. | visual |
| T11 | Same as D16. | visual |
| T12 | Every table has a caption, `scope="col"` headers, a `scope="row"` first cell and `aria-sort` on sortable columns. | axe, e2e flow |
| T13 | Every cell has a value. A missing date shows “Not yet”. | visual |

## Login (now “Sign in”)

| ID | What changed | Confirm with |
|---|---|---|
| L1 | Links use the link colour (7:1 and above). | tokens, axe |
| L2 | The “OR” divider is gone, because the social sign-in buttons it separated are gone (see below). | visual |
| L3 | Placeholders are not used. | visual |
| L4 | The “Remember me” checkbox was removed because it did nothing. The `Checkbox` component has a 2px border at 3:1 or more and is used on Add user. | tokens, visual |
| L5 | The show/hide password button is 44px wide, named “Show password”, and reports its state with `aria-pressed`. | e2e flow |
| L6 | One term is used: “Sign in”, and “Create an account”. | visual |
| L7 | “I forgot password” was removed (see below). | n/a |
| L8 | One `<main>` landmark. | axe |
| L9 | One heading size (30px), 14px labels and 16px body. | visual |
| L10 | The form uses a single 24px gap between fields. | visual |
| L11 | The card is now lighter than the page and has a 1px border. The two colours are still close (about 1.2:1). This boundary is decorative, so WCAG does not require more. | visual |

## Not done, and why

- **Social sign-in (Google, Apple) and “Forgot password”** were removed, not fixed. They need a server, and the brief puts the backend out of scope. Sign-in here is a demo: any valid email and a password of 8 or more characters.
- **The Register page, Charts, Widgets, Buttons and the other template pages** are not reworked. They are not in the navigation. They still load at their old addresses, inside the new frame.
- **Light mode** is not provided. The design tokens are dark only.
