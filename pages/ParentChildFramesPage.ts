import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ParentChildFramesPage extends BasePage {
  readonly url = 'https://demoqa.com/nestedframes';

  constructor(page: Page) {
    super(page);
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async verifyParentFrameContent(): Promise<void> {
    const parentFrame = this.page.frameLocator('#frame1');
    await expect(parentFrame.locator('body')).toHaveText('Parent frame');
  }

  async verifyChildFrameContent(): Promise<void> {
    const parentFrame = this.page.frameLocator('#frame1');
    const childFrame = parentFrame.frameLocator('iframe');
    await expect(childFrame.locator('p')).toHaveText('Child Iframe');
  }
}
