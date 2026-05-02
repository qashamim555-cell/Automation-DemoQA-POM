import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { URLS } from '../constants/urls';

export class AutoCompletePage extends BasePage {
  // Locators
  private multiInput: Locator;
  private autocompleteLabels: Locator;

  readonly url = URLS.AUTO_COMPLETE;

  constructor(page: Page) {
    super(page);
    this.multiInput = page.locator('#autoCompleteMultipleInput');
    this.autocompleteLabels = page.locator('.auto-complete__multi-value__label');
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async addAutoCompleteValue(value: string): Promise<void> {
    await this.multiInput.fill(value);
    await this.page.waitForTimeout(500);
    await this.page.keyboard.press('Enter');
  }

  async verifyValuesCount(count: number): Promise<void> {
    await expect(this.autocompleteLabels).toHaveCount(count);
  }
}



