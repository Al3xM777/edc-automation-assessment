import { test, expect } from '@playwright/test';
// @ts-ignore
const { mkdirSync } = require('fs');
import { EdcHomePage } from '../pages/edcHome.page';
import { AboutUsPage } from '../pages/aboutUs.page';

const screenshotDir = 'test-results/screenshots';
mkdirSync(screenshotDir, { recursive: true });

test.describe('EDC site automation', () => {
  test('Validate About Us Page', async ({ page }) => {
    const homePage = new EdcHomePage(page);
    const aboutUsPage = new AboutUsPage(page);

    await homePage.goto();
    await homePage.openAboutUs();
    await aboutUsPage.verifyPageLoaded();
    await page.screenshot({ path: `${screenshotDir}/about-us.png`, fullPage: true });
  });

  test('Validate Digital Inventories in Footer', async ({ page }) => {
    const homePage = new EdcHomePage(page);
    const aboutUsPage = new AboutUsPage(page);

    await homePage.goto();
    await homePage.openAboutUs();
    await aboutUsPage.verifyPageLoaded();

    await aboutUsPage.scrollToFooter();
    const productsServicesText = await aboutUsPage.getProductsServicesLabelText();
    console.log('Products & services label:', productsServicesText);
    expect(productsServicesText).toBe('Products & services');

    await aboutUsPage.clickDigitalInventories();
    await page.screenshot({ path: `${screenshotDir}/digital-inventories.png`, fullPage: true });
    console.log('Navigated URL:', page.url());
    await expect(page).toHaveURL(/Digital-Inventories/);
  });
});
