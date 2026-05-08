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

test('input 80, 99, output 2640', async ({page}) => {
    await page.goto(url);
    
    await page.locator('#area').fill('80');
    await page.locator('#height').fill('99');
    await page.locator('text=Számít').click();

    const result = page.locator('#volume');
    await expect(result).toHaveValue(/2640/);
});

test('input 0, 99, output 0', async ({page}) => {
    await page.goto(url);
    
    await page.locator('#area').fill('0');
    await page.locator('#height').fill('99');
    await page.locator('text=Számít').click();

    const result = page.locator('#volume');
    await expect(result).toHaveValue(/0/);
});

test('input 100, 0, output 0', async ({page}) => {
    await page.goto(url);
    
    await page.locator('#area').fill('100');
    await page.locator('#height').fill('0');
    await page.locator('text=Számít').click();

    const result = page.locator('#volume');
    await expect(result).toHaveValue(/0/);
});