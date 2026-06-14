import { Locator, Page, expect } from '@playwright/test';

export class EdcHomePage {
  readonly page: Page;
  readonly edcMenuLink: Locator;
  readonly aboutUsLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.edcMenuLink = page.getByRole('link', { name: 'EDC' }).first();
    this.aboutUsLink = page.getByRole('link', { name: 'About US' }).first();
  }

  async goto() {
    await this.page.goto('https://www.edcus.com/');
  }

  async openAboutUs() {
    await this.edcMenuLink.click();
    await expect(this.aboutUsLink).toBeVisible();
    await Promise.all([
      this.page.waitForURL(/About-us\.php/),
      this.aboutUsLink.click(),
    ]);
  }
}
