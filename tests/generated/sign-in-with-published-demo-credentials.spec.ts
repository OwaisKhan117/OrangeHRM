import { test, expect } from '@playwright/test';

// spec: specs/orangehrm-core-user-operations.plan.md
// seed: tests/seed.spec.ts

test.describe('Authentication and Dashboard', () => {
  test('Sign in with the published demo credentials', async ({ page }) => {
    // 1. Start from a signed-out fresh browser context and open the login page.
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page.getByText('Forgot your password?')).toBeVisible();

    // 2. Enter the published credentials, submit, and verify the Dashboard loads.
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/dashboard\/index/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Sidepanel' })).toBeVisible();
    await expect(page.getByText('Time at Work')).toBeVisible();
    await expect(page.getByText('Quick Launch')).toBeVisible();
  });
});