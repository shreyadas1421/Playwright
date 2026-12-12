import { test, expect } from '@playwright/test';

test('EvenHub Login-Page validation_1', async ({ page }) => {

  await page.goto('https://eventhub.rahulshettyacademy.com/login');

  await expect(page.getByPlaceholder('you@email.com' )).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Sign in to EventHub' })).toBeVisible();
 

  ;
});

test('EvenHub Login-Page validation_2', async ({ page }) => {

  await page.goto('https://eventhub.rahulshettyacademy.com/login');
  await expect(page).toHaveURL(/login/);
  await expect(page.getByRole('heading', { name: 'Sign in to EventHub' })).toBeVisible();
  await expect(page.getByLabel('Password' )).toBeVisible();

  ;
});
