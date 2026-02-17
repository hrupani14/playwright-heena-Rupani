
playwright-flipkart-automation/
│
├── 📁 pages/                          # Page Object Models
│   ├── BasePage.ts                   # Base class with common methods
│   ├── HomePage.ts                   # Home page object
│   ├── LoginPage.ts                  # Login page object
│   ├── ProductsPage.ts               # Product listing page object
│   ├── ProductDetailsPage.ts         # Product details page object
│   ├── CartPage.ts                   # Shopping cart page object
│   ├── CheckoutPage.ts               # Checkout page object
│   └── index.ts                      # Export all page objects
│
├── 📁 tests/                         # Test Specifications
│   ├── homePageTests.spec.ts         # Home page test cases (TC_01-TC_05)
│   ├── productPageTests.spec.ts      # Product page test cases (TC_06-TC_14)
│   ├── cartPageTests.spec.ts         # Cart page test cases (TC_15-TC_22)
│   ├── checkoutTests.spec.ts         # Checkout test cases (TC_23-TC_29)
│   └── e2eTests.spec.ts              # End-to-end test cases (TC_30-TC_32)
│
├── 📁 utils/                         # Utility Files
│   ├── testData.ts                   # Test data and configuration
│   ├── testUtils.ts                  # Helper utilities
│   ├── mockData.ts                   # Mock responses for testing
│   └── index.ts                      # Export utilities
│
├── 📁 test-results/                  # Generated Reports & Artifacts
│   ├── screenshots/                  # Failed test screenshots
│   ├── videos/                       # Failed test recordings
│   ├── index.html                    # HTML test report
│   └── results.json                  # JSON test report
│
├── 📁 .github/                       # GitHub Configuration
│   └── workflows/
│       └── playwright.yml            # CI/CD pipeline configuration
│
├── 📄 playwright.config.ts           # Playwright configuration
├── 📄 tsconfig.json                  # TypeScript configuration
├── 📄 package.json                   # Project dependencies
├── 📄 .gitignore                     # Git ignore patterns
├── 📄 .env.example                   # Environment variables template
│
├── 📄 README.md                      # Main documentation
├── 📄 QUICKSTART.md                  # Quick start guide
├── 📄 CONFIGURATION.md               # Configuration guide
└── 📄 PROJECT_STRUCTURE.md           # This file

















