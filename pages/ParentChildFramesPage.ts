import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { URLS } from '../constants/urls';

export class ParentChildFramesPage extends BasePage {
  readonly url = URLS.NESTED_FRAMES;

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



