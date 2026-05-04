import { Locator, Page, expect, Dialog } from '@playwright/test';
import { BasePage } from './BasePage';

export class AlertsPage extends BasePage {
  readonly url = 'https://demoqa.com/alerts';

  constructor(page: Page) {
    super(page);
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async handleSimpleAlert(): Promise<void> {
    const dialogPromise = this.page.waitForEvent('dialog');
    this.page.evaluate(() => alert('You clicked a button'));
    const dialog = await dialogPromise;
    await expect(dialog.message()).toBe('You clicked a button');
    await dialog.accept();
  }

  async handleTimerAlert(): Promise<void> {
    const dialogPromise = this.page.waitForEvent('dialog');
    this.page.evaluate(() => {
      setTimeout(() => alert('This alert appeared after 5 seconds'), 5000);
    });
    const dialog = await dialogPromise;
    await expect(dialog.message()).toBe('This alert appeared after 5 seconds');
    await dialog.accept();
  }

  async handleConfirmAlert(): Promise<void> {
    const dialogPromise = this.page.waitForEvent('dialog');
    this.page.evaluate(() => confirm('Do you confirm action?'));
    const dialog = await dialogPromise;
    await expect(dialog.message()).toBe('Do you confirm action?');
    await dialog.dismiss();
  }

  async handlePromptAlert(input: string): Promise<void> {
    const dialogPromise = this.page.waitForEvent('dialog');
    this.page.evaluate(() => prompt('Please enter your name'));
    const dialog = await dialogPromise;
    await expect(dialog.message()).toBe('Please enter your name');
    await dialog.accept(input);
  }
}
