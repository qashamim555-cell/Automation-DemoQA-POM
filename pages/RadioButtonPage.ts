import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { URLS } from '../constants/urls';

export class RadioButtonPage extends BasePage {
  // Locators
  private yesRadio: Locator;
  private impressiveRadio: Locator;
  private resultText: Locator;

  readonly url = URLS.RADIO_BUTTON;

  constructor(page: Page) {
    super(page);
    this.yesRadio = page.locator('#yesRadio');
    this.impressiveRadio = page.locator('#impressiveRadio');
    this.resultText = page.locator('.text-success');
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async selectYesRadio(): Promise<void> {
    await this.yesRadio.click();
  }

  async selectImpressiveRadio(): Promise<void> {
    await this.impressiveRadio.click();
  }

  async verifySelectedOption(option: string): Promise<void> {
    await expect(this.resultText).toHaveText(option);
  }
}



