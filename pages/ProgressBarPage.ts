import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProgressBarPage extends BasePage {
  // Locators
  private startBtn: Locator;
  private resetBtn: Locator;
  private progressBar: Locator;

  readonly url = 'https://demoqa.com/progress-bar';

  constructor(page: Page) {
    super(page);
    this.startBtn = page.locator('#startStopButton');
    this.resetBtn = page.locator('#resetButton');
    this.progressBar = page.locator('.progress-bar');
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async clickStart(): Promise<void> {
    await this.startBtn.click();
  }

  async verifyProgressComplete(): Promise<void> {
    await expect(this.progressBar).toHaveAttribute('aria-valuenow', '100', { timeout: 15000 });
    await expect(this.progressBar).toHaveText('100%');
  }

  async clickReset(): Promise<void> {
    await this.resetBtn.click();
  }

  async verifyProgressReset(): Promise<void> {
    await expect(this.progressBar).toHaveAttribute('aria-valuenow', '0');
    await expect(this.progressBar).toHaveText('0%');
  }
}
