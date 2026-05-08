import {test, expect} from "@playwright/test";

const url = 'https://szit.hu/m/tetetrader';

test('title', async ({page}) => {
    await page.goto(url);
    await expect(page).toHaveTitle(/Tetraéder/);
});

test('h1', async ({page}) => {
    await page.goto(url);
    const text = page.locator('h1');
    await expect(text).toContainText(/Tetraéder térfogata/)
});

test('input 30, 35, output 350', async ({page}) => {
    await page.goto(url);
    
    await page.locator('#area').fill('30');
    await page.locator('#height').fill('35');
    await page.locator('text=Számít').click();

    const result = page.locator('#volume');
    await expect(result).toHaveValue(/350/);
})