// Test Data for E-commerce Tests

export const testData = {
  // User credentials
  credentials: {
    validEmail: 'testuser@example.com',
    validPassword: 'Test@123456',
    validPhone: '9876543210',
    inValidEmail: 'invalid@test.com',
    inValidPassword: 'wrongpassword'
  },

  // Product search keywords
  products: {
    laptop: 'laptop',
    phone: 'smartphone',
    headphones: 'wireless headphones',
    tablet: 'ipad',
    smartwatch: 'smartwatch'
  },

  // Delivery address
  deliveryAddress: {
    firstName: 'John',
    lastName: 'Doe',
    phone: '9876543210',
    address: '123 Main Street',
    city: 'New York',
    state: 'NY',
    pinCode: '10001'
  },

  // Payment details (Test card - DO NOT USE REAL CARDS)
  paymentDetails: {
    creditCard: {
      cardNumber: '4532015112830366',
      expiryDate: '12/25',
      cvv: '123'
    },
    debitCard: {
      cardNumber: '6011111111111117',
      expiryDate: '12/25',
      cvv: '123'
    },
    upi: {
      upiId: 'testuser@okhdfcbank'
    }
  },

  // Discount codes
  discountCodes: {
    validCode: 'SAVE10',
    expiredCode: 'EXPIRED2023'
  },

  // Filter values
  filters: {
    minPrice: '5000',
    maxPrice: '50000',
    rating: '4★'
  }
};

export const testConfig = {
  baseUrl: 'https://www.flipkart.com',
  timeout: 30000,
  navigationTimeout: 30000,
  screenshotsPath: './test-results/screenshots/',
  reportsPath: './test-results/'
};
