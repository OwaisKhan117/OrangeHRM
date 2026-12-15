import { test, expect } from '@playwright/test';

// spec: specs/orangehrm-core-user-operations.plan.md
// seed: tests/seed.spec.ts

test.describe('Authentication and Dashboard', () => {
  test('Reject invalid and missing credentials', async ({ page }) => {
    // 1. Start signed out, submit empty credentials, and verify required-field validation.
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/auth\/login/);
    await expect(page.getByText('Required', { exact: true })).toHaveCount(2);

    // 2. Enter invalid credentials and verify the session remains signed out.
    await page.getByRole('textbox', { name: 'Username' }).fill('invalid-user-unique');
    await page.getByRole('textbox', { name: 'Password' }).fill('wrong-password');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/auth\/login/);
    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Sidepanel' })).toHaveCount(0);
  });
});