import {test, expect} from "@playwright/test";

const url = 'https://szit.hu/m/tetetrader';

test('', async ({page}) => {
    await page.goto(url);
});