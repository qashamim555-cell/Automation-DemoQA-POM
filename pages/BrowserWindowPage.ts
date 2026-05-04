import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class BrowserWindowPage extends BasePage {
  // Locators
  private tabButton: Locator;
  private windowButton: Locator;
  private messageWindowButton: Locator;
  private sampleHeading: Locator;

  readonly url = 'https://demoqa.com/browser-windows';

  constructor(page: Page) {
    super(page);
    this.tabButton = page.locator('#tabButton');
    this.windowButton = page.locator('#windowButton');
    this.messageWindowButton = page.locator('#messageWindowButton');
    this.sampleHeading = page.locator('#sampleHeading');
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async openNewTab(context: any): Promise<Page> {
    const [newTab] = await Promise.all([
      context.waitForEvent('page'),
      this.tabButton.click()
    ]);
    await newTab.waitForLoadState();
    return newTab;
  }

  async openNewWindow(context: any): Promise<Page> {
    const [newWindow] = await Promise.all([
      context.waitForEvent('page'),
      this.windowButton.click()
    ]);
    await newWindow.waitForLoadState();
    return newWindow;
  }

  async openMessageWindow(context: any): Promise<Page> {
    const [messageWindow] = await Promise.all([
      context.waitForEvent('page'),
      this.messageWindowButton.click()
    ]);
    await messageWindow.waitForLoadState();
    return messageWindow;
  }

  async verifySampleHeading(newPage: Page): Promise<void> {
    await expect(newPage.locator('#sampleHeading')).toHaveText('This is a sample page');
  }
}
