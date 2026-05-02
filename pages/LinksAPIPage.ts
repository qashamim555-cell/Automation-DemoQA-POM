import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { URLS } from '../constants/urls';

export class LinksAPIPage extends BasePage {
  readonly url = URLS.LINKS_API;

  constructor(page: Page) {
    super(page);
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async clickLinkByName(name: string): Promise<void> {
    await this.page.getByRole('link', { name }).click();
  }

  async verifyResponseCode(code: string): Promise<void> {
    await expect(this.page.locator('#linkResponse')).toContainText(code);
  }
}


