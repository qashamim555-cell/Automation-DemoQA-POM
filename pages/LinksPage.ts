import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LinksPage extends BasePage {
  readonly url = 'https://demoqa.com/links';

  constructor(page: Page) {
    super(page);
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async clickHomeLink(linkIndex: number = 0): Promise<Page> {
    const [newPage] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.page.getByRole('link', { name: 'Home' }).nth(linkIndex).click()
    ]);
    return newPage;
  }

  async verifyLinkResponseCode(code: string): Promise<void> {
    await expect(this.page.locator('#linkResponse')).toContainText(code);
  }

  async clickLinkByName(name: string): Promise<void> {
    await this.page.getByRole('link', { name }).click();
  }
}
