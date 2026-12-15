import { test, expect } from '@playwright/test';

// spec: specs/orangehrm-core-user-operations.plan.md
// seed: tests/seed.spec.ts

test.describe('Employee Records (PIM)', () => {
  test('Search and filter the employee roster', async ({ page }) => {
    // 1. Sign in and open PIM > Employee List.
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();
    await page.locator('a[href="/web/index.php/pim/viewPimModule"]').click();
    await expect(page.getByRole('heading', { name: 'Employee Information' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Reset' })).toBeVisible();

    // 2. Search for a known employee from the current roster.
    await page.locator('input[placeholder="Type for hints..."]').first().fill('Amelia Brown');
    await page.locator('button:has-text("Search")').click();
    await expect(page.getByRole('row', { name: /01715 Amelia Brown/ })).toBeVisible();
    await expect(page.getByText('(1) Record Found')).toBeVisible();

    // 3. Search using a unique employee ID that should not match a record.
    await page.getByRole('textbox').nth(2).fill('9876543210');
    await page.locator('button:has-text("Search")').click();
    await expect(page.getByText('No Records Found')).toBeVisible();
    await expect(page.getByRole('row', { name: /Amelia Brown/ })).toHaveCount(0);

    // 4. Reset filters and verify the roster is restored.
    await page.locator('button:has-text("Reset")').click();
    await expect(page.getByText(/Records Found/)).toBeVisible();
    await expect(page.getByRole('row', { name: /Amelia Brown/ })).toHaveCount(0);
  });
});