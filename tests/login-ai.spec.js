import { test, expect } from '@playwright/test';

// ✅ Test 1: Valid Login
test('Valid login should succeed', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');

  await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
});

// ❌ Test 2: Invalid Login
test('Invalid login should show error', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  await page.fill('#username', 'wronguser');
  await page.fill('#password', 'wrongpassword');
  await page.click('button[type="submit"]');

  await expect(page.locator('#flash')).toContainText('Your username is invalid!');
});

// ❌ Test 3: Empty login
test('Empty login should show validation', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  await page.click('button[type="submit"]');

  await expect(page.locator('#flash')).toContainText('Your username is invalid!');
});