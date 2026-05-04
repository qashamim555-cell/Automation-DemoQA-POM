import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ToolTipsPage extends BasePage {
  // Locators
  private buttonToolTip: Locator;
  private textFieldToolTip: Locator;
  private tooltipInner: Locator;

  readonly url = 'https://demoqa.com/tool-tips';

  constructor(page: Page) {
    super(page);
    this.buttonToolTip = page.locator('#toolTipButton');
    this.textFieldToolTip = page.locator('#toolTipTextField');
    this.tooltipInner = page.locator('.tooltip-inner').first();
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async hoverButtonAndVerifyTooltip(): Promise<void> {
    await this.page.evaluate(() => {
      const el = document.querySelector('#toolTipButton');
      if (el) {
        el.dispatchEvent(new Event('mouseover', { bubbles: true }));
      }
    });
    let tooltip = this.page.locator('.tooltip-inner').first();
    await expect(tooltip).toHaveText('You hovered over the Button');
  }

  async cleanOldTooltip(): Promise<void> {
    await this.page.evaluate(() => {
      document.querySelectorAll('.tooltip').forEach(el => el.remove());
    });
  }

  async hoverInputAndVerifyTooltip(): Promise<void> {
    await this.page.evaluate(() => {
      const el = document.querySelector('#toolTipTextField');
      if (el) {
        el.dispatchEvent(new Event('mouseover', { bubbles: true }));
      }
    });
    let tooltip = this.page.locator('.tooltip-inner').first();
    await expect(tooltip).toHaveText('You hovered over the text field');
  }
}
