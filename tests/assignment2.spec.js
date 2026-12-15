import { test, expect } from '@playwright/test';

test('smoke test with base URL', async ({ page }) => 
{
    await page.goto('/login');
    await expect(page.getByPlaceholder('you@email.com' )).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();
     await expect(page).toHaveTitle(/EventHub/);
});

test('built-in page fixture', async ({ page, browser }) => 
{
    await page.goto('/login');
    await page.getByPlaceholder('you@email.com' ).fill('beginner@sample.com');
    await expect(page.getByPlaceholder('you@email.com')).toHaveValue('beginner@sample.com');

    const context= await browser.newContext();
    const page1= await context.newPage();
    await page1.goto('https://eventhub.rahulshettyacademy.com/login');
    await expect(page1).toHaveTitle(/EventHub/);
    await expect (page1.getByRole('heading', { name: 'Sign in to EventHub' })).toBeVisible();
    await expect(page1.getByPlaceholder('you@email.com')).toHaveValue('');
    //await page1.pause();
    await context.close()
});


