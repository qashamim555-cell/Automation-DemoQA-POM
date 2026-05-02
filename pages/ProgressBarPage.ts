import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { URLS } from '../constants/urls';

export class ProgressBarPage extends BasePage {
  private startBtn: Locator;
  private resetBtn: Locator;
  private progressBar: Locator;

  readonly url = URLS.PROGRESS_BAR;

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
    await expect(this.progressBar).toHaveAttribute('aria-valuenow', '100', { timeout: 20000 });
  }

  async clickReset(): Promise<void> {
    await this.resetBtn.waitFor({ state: 'visible' });
    await this.resetBtn.click();
  }

  async verifyProgressReset(): Promise<void> {
    // wait until reset fully applied
    await expect(this.progressBar).toHaveAttribute('aria-valuenow', '0', { timeout: 5000 });
  }
}