import { test, expect } from '@playwright/test';

test('Positive Login Test', async ({ page }) => {

  // Step 1: Open login page
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // Step 2: Enter username
  await page.locator('//*[@id="username"]').fill('student');

  // Step 3: Enter password
  await page.locator('//*[@id="password"]').fill('Password123');

  // Step 4: Click Submit
  await page.locator('//button[@id="submit"]').click();

  // Step 5: Verify URL
  await expect(page).toHaveURL(/logged-in-successfully/);

  // Step 6: Verify success message
  await expect(
    page.getByText(/Congratulations|successfully logged in/i).first()
  ).toBeVisible();

  // Step 7: Verify Log out button
  await expect(
    page.getByRole('link', { name: 'Log out', exact: true })
  ).toBeVisible();

  // Step 8: Capture screenshot
  await test.info().attach('Positive Login Screenshot', {
  body: await page.screenshot({ fullPage: true }),
  contentType: 'image/png'
});

});
