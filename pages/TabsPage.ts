import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class TabsPage extends BasePage {
  // Locators
  private whatTab: Locator;
  private originTab: Locator;
  private useTab: Locator;
  private whatTabPane: Locator;
  private originTabPane: Locator;
  private useTabPane: Locator;

  readonly url = 'https://demoqa.com/tabs';

  constructor(page: Page) {
    super(page);
    this.whatTab = page.locator('#demo-tab-what');
    this.originTab = page.locator('#demo-tab-origin');
    this.useTab = page.locator('#demo-tab-use');
    this.whatTabPane = page.locator('#demo-tabpane-what');
    this.originTabPane = page.locator('#demo-tabpane-origin');
    this.useTabPane = page.locator('#demo-tabpane-use');
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async verifyWhatTabContent(): Promise<void> {
    await expect(this.whatTabPane).toContainText('Lorem Ipsum');
  }

  async clickOriginTab(): Promise<void> {
    await this.originTab.click();
  }

  async verifyOriginTabContent(): Promise<void> {
    await expect(this.originTabPane).toContainText('Contrary to popular belief');
  }

  async clickUseTab(): Promise<void> {
    await this.useTab.click();
  }

  async verifyUseTabContent(): Promise<void> {
    await expect(this.useTabPane).toContainText('It is a long established fact');
  }
}
