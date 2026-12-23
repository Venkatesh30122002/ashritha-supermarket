# Ashritha Supermarket

A responsive, static corporate website for Ashritha Supermarket, part of Ashritha Group.

The website showcases grocery departments, shopping inspiration, the brand, and physical store information.

## Features

- Responsive homepage and navigation
- Grocery department showcase
- Shopping experience and cooking inspiration
- Physical store directory
- Client-side store search and filtering
- About, Contact, and Privacy pages
- Custom 404 page
- SEO metadata
- Accessible mobile navigation
- Static site generation
- Automated unit and browser tests

## Technology Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Vitest
- Playwright

## Project Structure

```text
ashritha-supermarket/
├── app/
├── components/
├── data/
├── e2e/
├── screenshots/
├── tests/
├── next.config.ts
├── playwright.config.ts
├── vitest.config.mts
└── package.json
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Quality Checks

### Unit Tests

```bash
npm test
```

### Browser Tests

```bash
npx playwright install chromium
npx playwright test
```

### ESLint

```bash
npm run lint
```

### TypeScript

```bash
npx tsc --noEmit
```

## Production Build

```bash
npm run build
```

The generated static website is placed in the `out/` directory.

## Website Pages

- Home
- Departments
- Shopping Experience
- Stores
- About Us
- Contact Us
- Privacy Policy
- Custom 404 page

## Content and Publication Notes

- Demo Market A and Demo Market B are sample store entries.
- Store locations and business details must be verified before publication.
- Department visuals currently use placeholders.
- Official brand assets, approved content, and photography should be supplied before public release.
- The privacy notice requires final review and approval.

## Project Scope

This is a frontend-only informational website.

It does not include online ordering, payments, shopping carts, customer accounts, inventory management, or backend services.

## Screenshots

### Desktop Homepage

![Ashritha Supermarket Desktop Homepage](screenshots/homepage-desktop.png)

### Mobile Homepage

![Ashritha Supermarket Mobile Homepage](screenshots/homepage-mobile.png)

## License

All rights reserved. Ashritha Supermarket.