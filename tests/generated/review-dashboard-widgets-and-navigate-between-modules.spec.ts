import { test, expect } from '@playwright/test';

// spec: specs/orangehrm-core-user-operations.plan.md
// seed: tests/seed.spec.ts

test.describe('Authentication and Dashboard', () => {
  test('Review dashboard widgets and navigate between modules', async ({ page }) => {
    // 1. Sign in with the published credentials and inspect Dashboard.
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page.getByText('Time at Work')).toBeVisible();
    await expect(page.getByText('My Actions')).toBeVisible();
    await expect(page.getByText('Quick Launch')).toBeVisible();
    await expect(page.getByText('Employees on Leave Today')).toBeVisible();
    await expect(page.getByText('Employee Distribution by Sub Unit')).toBeVisible();

    // 2. Search for Directory, open it, then return to Dashboard.
    await page.getByRole('textbox', { name: 'Search' }).fill('Directory');
    const directoryLink = page.getByRole('link', { name: 'Directory' });
    await expect(directoryLink).toBeVisible();
    await directoryLink.click();
    await expect(page).toHaveURL(/directory\/viewDirectory/);
    await expect(page.getByRole('heading', { name: 'Directory' })).toBeVisible();
    await page.getByRole('link', { name: 'Dashboard' }).click();
    await expect(page).toHaveURL(/dashboard\/index/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });
});