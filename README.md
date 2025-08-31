# Playwright TypeScript Advanced Framework

An advanced **Playwright + TypeScript** automation framework with Page Object Model, API + UI tests, visual regression, and CI/CD.

## 🚀 Features
- Page Object Model (POM)
- UI + API + Visual tests
- Allure reporting
- Cross-browser (Chromium, Firefox, Webkit)
- Config & Test Data management
- Faker for dynamic data
- Dockerized for CI/CD
- GitHub Actions CI with matrix builds
- ESLint + Prettier for code quality
- Tagging (`@smoke`, `@api`, `@visual`) for test selection

## 🛠 Setup
```bash
npm install
```

## ▶ Run Tests
```bash
npx playwright test
```

Run only smoke:
```bash
npx playwright test -g "@smoke"
```

## 📊 Allure Report
```bash
npm run report
```

## 🐳 Docker
```bash
docker build -t playwright-tests .
docker run --rm playwright-tests
```

## 🔄 GitHub Actions
CI runs tests across browsers and uploads Allure results as artifacts.
