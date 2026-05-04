import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class FramesPage extends BasePage {
  readonly url = 'https://demoqa.com/frames';

  constructor(page: Page) {
    super(page);
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async verifyFrame1Content(): Promise<void> {
    const frame1 = this.page.frameLocator('#frame1');
    await expect(frame1.locator('#sampleHeading')).toHaveText('This is a sample page');
  }

  async verifyFrame2Content(): Promise<void> {
    const frame2 = this.page.frameLocator('#frame2');
    await expect(frame2.locator('#sampleHeading')).toHaveText('This is a sample page');
  }
}
