import { test, expect } from '@playwright/test';

test('basic test', async ({ page }) => {
await page.goto("https://demoqa.com/automation-practice-form");

const firstname: string="vasista";
const mobile: string="8892932010";

await page.locator('input#firstName').fill(firstname);
await page.locator('input#userNumber').fill(mobile);
}); 