const { test, expect } = require('@playwright/test');
const testData = require('../data/users.json'); // Import the data

test.describe('Data-Driven Login Suite', () => {
  for (const user of testData) {
    test(`Login test for user: ${user.username}`, async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
      await page.fill('#user-name', user.username);
      await page.fill('#password', 'secret_sauce');
      await page.click('#login-button');

      if (user.expected === 'inventory') {
        // Check if we reached the inventory page
        await expect(page).toHaveURL(/.*inventory/);
      } else {
        // Check if an error message appeared
        const error = page.locator('[data-test="error"]');
        await expect(error).toBeVisible();
      }
    });
  }
});