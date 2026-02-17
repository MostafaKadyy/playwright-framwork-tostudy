# 🎯 Mazaady Playwright Automation Framework

A professional-grade test automation framework built with **Playwright** and the **Page Object Model (POM)** pattern for the [Mazaady](https://staging.mazaady.com/en) platform.

---

## 📁 Project Structure

```
playwright/
├── playwright.config.ts          # Multi-env Playwright configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies & scripts
├── .env                          # Environment variables (gitignored)
├── .env.staging                  # Staging overrides
│
├── src/
│   ├── pages/                    # 📄 Page Object Model classes
│   │   ├── BasePage.ts           # Base class with shared methods
│   │   └── LoginPage.ts          # Login page interactions
│   │
│   ├── fixtures/                 # 🔧 Custom test fixtures
│   │   └── test-fixtures.ts      # Extended test with auto-logging
│   │
│   ├── helpers/                  # 🛠️ Utility functions
│   │   ├── Logger.ts             # Structured console logging
│   │   └── WaitHelper.ts         # Smart wait strategies
│   │
│   ├── data/                     # 📊 Test data (separated from logic)
│   │   └── login.data.ts         # Login credentials & scenarios
│   │
│   └── types/                    # 📐 TypeScript interfaces
│       └── index.ts              # Shared type definitions
│
├── tests/                        # ✅ Test specifications
│   └── login/
│       └── login.spec.ts         # Login test scenarios
│
├── .github/
│   └── workflows/
│       └── playwright.yml        # CI/CD pipeline
│
└── test-results/                 # 📸 Screenshots, videos, traces
```

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Run all tests
npm test

# Run in headed mode (see the browser)
npm run test:headed

# Run specific browser
npm run test:chromium

# Debug mode (step through tests)
npm run test:debug

# Playwright UI mode (interactive)
npm run test:ui

# View HTML report
npm run report
```

---

## 📋 Available Scripts

| Script                  | Description               |
| ----------------------- | ------------------------- |
| `npm test`              | Run all tests (headless)  |
| `npm run test:headed`   | Run with visible browser  |
| `npm run test:chromium` | Chromium only             |
| `npm run test:firefox`  | Firefox only              |
| `npm run test:webkit`   | WebKit/Safari only        |
| `npm run test:debug`    | Debug mode with Inspector |
| `npm run test:ui`       | Playwright UI mode        |
| `npm run test:login`    | Login tests only          |
| `npm run report`        | Open HTML report          |
| `npm run codegen`       | Launch Playwright codegen |
| `npm run trace`         | Open trace viewer         |

---

## 🏗️ Architecture: Page Object Model

```
┌─────────────────────────────┐
│         Test Spec           │  ← Test logic & assertions
├─────────────────────────────┤
│       Page Objects          │  ← Element interactions
├─────────────────────────────┤
│        Base Page            │  ← Shared methods
├─────────────────────────────┤
│ Helpers / Fixtures / Data   │  ← Utilities & test data
└─────────────────────────────┘
```

---

## 🌍 Multi-Environment Support

Create `.env.{environment}` files and run with:

```bash
ENV=staging npx playwright test
ENV=production npx playwright test
```

---

## 🔄 CI/CD

GitHub Actions pipeline automatically:

- Runs on push/PR to `main` and `develop`
- Tests across Chromium, Firefox, and WebKit in parallel
- Uploads reports as artifacts
- Uses GitHub Secrets for credentials

---

## 📝 Adding New Tests

1. **Create a Page Object** in `src/pages/`
2. **Create Test Data** in `src/data/`
3. **Write Test Spec** in `tests/{feature}/`
4. **Import from fixtures** for enhanced logging

---
