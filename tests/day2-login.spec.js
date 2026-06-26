import { test, expect } from '@playwright/test';

test('Day 2: First Login Test', async ({ page }) => {
  // Step 1: Website ki vellu
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // Step 2: Locators - Interview Q #2
  // getByLabel = Form fields ki best
  await page.getByLabel('Username').fill('student');
  await page.getByLabel('Password').fill('Password123');
  
  // getByRole = Buttons ki best  
  await page.getByRole('button', { name: 'Submit' }).click();

  // Step 3: Assert - Login ayyinda check chey
  // getByText = Text kanipinchinda ani check
  await expect(page.getByText('Logged In Successfully')).toBeVisible();
  
  // URL kuda change ayyinda check chey
  await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');
  
  console.log('DAY 2 TEST PASS: Login Successful');
});