# Configuration Guide

## Playwright Configuration (`playwright.config.ts`)

### Base URL
Update the base URL to test different environments:

```typescript
use: {
  baseURL: 'https://www.flipkart.com',  // or staging URL
}
```

### Timeout Settings
Adjust timeouts based on your network:

```typescript
use: {
  navigationTimeout: 30000,  // Time to wait for page navigation
  actionTimeout: 10000,      // Time to wait for actions
}
```

### Screenshot & Video
Configure artifacts for debugging:

```typescript
use: {
  screenshot: 'only-on-failure',  // Capture screenshots on failure
  video: 'retain-on-failure',     // Record video on failure
  trace: 'on-first-retry'         // Trace on first retry
}
```

### Browser Selection
Run tests on specific browsers:

```typescript
projects: [
  { name: 'chromium', ... },
  { name: 'firefox', ... },
  { name: 'webkit', ... },
  { name: 'Mobile Chrome', ... },
  { name: 'Mobile Safari', ... }
]
```

### Parallel Execution
Control parallel test execution:

```typescript
fullyParallel: true,  // Run tests in parallel
workers: 4,           // Number of workers
```

---

## Test Data Configuration (`utils/testData.ts`)

### Update User Credentials
```typescript
export const testData = {
  credentials: {
    validEmail: 'your-email@example.com',
    validPassword: 'your-password',
    validPhone: '1234567890',
  }
}
```

### Update Delivery Address
```typescript
deliveryAddress: {
  firstName: 'John',
  lastName: 'Doe',
  phone: '9876543210',
  address: '123 Main Street',
  city: 'New York',
  state: 'NY',
  pinCode: '10001'
}
```

### Update Payment Details
```typescript
paymentDetails: {
  creditCard: {
    cardNumber: '4532015112830366',
    expiryDate: '12/25',
    cvv: '123'
  }
}
```

---

## Environment Variables

### Create `.env` file
```bash
cp .env.example .env
```

### Configure Environment
```env
APP_URL=https://www.flipkart.com
USER_EMAIL=testuser@example.com
USER_PASSWORD=Test@123456
TEST_ENV=staging
HEADLESS=true
```

---

## Locator Configuration

### Finding Locators
In `pages/*.ts` files, update locators:

```typescript
// CSS Selector
readonly searchBox = 'input[name="q"]';

// XPath
readonly searchBox = '//input[@name="q"]';

// Text content
readonly loginButton = 'button:has-text("Login")';

// Test IDs
readonly addBtn = '[data-testid="addToCart"]';
```

### Tips for Finding Selectors
1. Open DevTools (F12)
2. Inspect element
3. Find unique identifier:
   - id attribute: `#elementId`
   - class: `.className`
   - data-testid: `[data-testid="value"]`
   - name attribute: `[name="value"]`

---

## Running Tests in Different Modes

### Development Mode
```bash
npm run test:headed  # See browser
npm run test:ui      # Interactive mode
npm run test:debug   # Debug mode
```

### CI/CD Mode
```bash
npm test             # Headless mode
```

### Specific Configuration
```bash
# Run on specific browser
npm run test:chrome
npm run test:firefox
npm run test:webkit

# Run with specific workers
npx playwright test --workers=1  # Sequential
npx playwright test --workers=4  # Parallel
```

---

## Report Configuration

### Generate Reports
```bash
npm test  # Generates HTML report
npm run test:report  # View HTML report
```

### Report Location
All reports are in `test-results/`:
- `index.html` - HTML test report
- `results.json` - JSON format
- `screenshots/` - Failed test screenshots
- `videos/` - Failed test recordings

---

## Debugging Configuration

### Enable All Debugging Features
```typescript
// playwright.config.ts
use: {
  screenshot: 'on', // All tests
  video: 'on',      // All tests
  trace: 'on'       // All tests
}
```

### Debug Specific Test
```bash
npx playwright test tests/homePageTests.spec.ts --debug
```

### View Traces
```bash
npx playwright show-trace path/to/trace.zip
```

---

## CI/CD Configuration

### GitHub Actions
Edit `.github/workflows/playwright.yml`:

```yaml
strategy:
  matrix:
    browser: [chromium, firefox, webkit]
```

### Environment in CI
```bash
CI=true npm test
```

---

## Performance Tuning

### Reduce Test Duration
```typescript
// Sequential execution (faster for small test suites)
fullyParallel: false,
workers: 1,

// Parallel execution (faster for large test suites)
fullyParallel: true,
workers: 4
```

### Optimize Waits
```typescript
// Use network idle instead of time-based waits
await page.waitForLoadState('networkidle');

// Set shorter timeout for quick operations
await page.waitForSelector(selector, { timeout: 1000 });
```

---

## Common Configuration Scenarios

### Local Testing
```typescript
use: {
  baseURL: 'http://localhost:3000',
  screenshot: 'only-on-failure',
  video: 'off'
}
```

### Staging Testing
```typescript
use: {
  baseURL: 'https://staging.flipkart.com',
  screenshot: 'only-on-failure',
  video: 'retain-on-failure'
}
```

### Production Testing (Read-Only)
```typescript
use: {
  baseURL: 'https://www.flipkart.com',
  screenshot: 'on',
  video: 'on'
}
```

---

## Troubleshooting Configuration

### Tests Timing Out
```typescript
// Increase timeout
use: {
  navigationTimeout: 60000,  // 60 seconds
  actionTimeout: 30000       // 30 seconds
}
```

### Flaky Tests
```typescript
// Add retry logic
retries: 2,  // Retry failed tests

// Use explicit waits
fullyParallel: false  // Run sequentially for debugging
```

### Memory Issues
```typescript
// Reduce workers for memory-constrained systems
workers: 1  // Or 2
```

---

For more info, see:
- [Full README](./README.md)
- [Playwright Docs](https://playwright.dev/)
- [Configuration API](https://playwright.dev/docs/test-configuration)
