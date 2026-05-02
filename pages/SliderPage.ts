import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { URLS } from '../constants/urls';

export class SliderPage extends BasePage {
  // Locators
  private slider: Locator;
  private valueBox: Locator;

  readonly url = URLS.SLIDER;

  constructor(page: Page) {
    super(page);
    this.slider = page.locator('input[type="range"]');
    this.valueBox = page.locator('#sliderValue');
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async setSliderValue(value: string): Promise<void> {
    await this.slider.fill(value);
  }

  async verifySliderValue(value: string): Promise<void> {
    await expect(this.slider).toHaveValue(value);
  }

  async verifyValueBoxValue(value: string): Promise<void> {
    await expect(this.valueBox).toHaveValue(value);
  }
}



