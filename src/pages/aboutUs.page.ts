import { expect, Locator, Page } from '@playwright/test';

export class AboutUsPage {
  readonly page: Page;
  readonly footer: Locator;
  readonly productsServicesLabel: Locator;
  readonly digitalInventoriesLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.footer = page.locator('footer');
    this.productsServicesLabel = this.footer.locator('text=Products & services');
    this.digitalInventoriesLink = this.footer.locator('a:has-text("Digital Inventories")');
  }

  async verifyPageLoaded() {
    await expect(this.page).toHaveURL(/About-us\.php/);
    await expect(this.page.locator('h1', { hasText: '26 years of Innovation and Impact' })).toBeVisible();
  }

  async scrollToFooter() {
    await this.footer.scrollIntoViewIfNeeded();
  }

  async getProductsServicesLabelText(): Promise<string> {
    return (await this.productsServicesLabel.textContent())?.trim() ?? '';
  }

  async clickDigitalInventories() {
    await Promise.all([
      this.page.waitForURL(/Digital-Inventories/),
      this.digitalInventoriesLink.click(),
    ]);
  }
}
