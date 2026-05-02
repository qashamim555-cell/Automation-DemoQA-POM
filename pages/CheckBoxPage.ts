import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { URLS } from '../constants/urls';

export class CheckBoxPage extends BasePage {
  // Locators
  private homeCheckbox: Locator;
  private resultText: Locator;

  readonly url = URLS.CHECKBOX;

  constructor(page: Page) {
    super(page);
    this.homeCheckbox = page.getByRole('checkbox', { name: 'Home' });
    this.resultText = page.locator('#result');
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
    await this.waitForPageLoad();
  }

  async clickHomeCheckbox(): Promise<void> {
    await this.homeCheckbox.click();
  }

  async verifyResultContains(text: string): Promise<void> {
    await expect(this.resultText).toContainText(text);
  }
}


