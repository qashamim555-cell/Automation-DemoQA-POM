import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ButtonsPage extends BasePage {
  readonly url = 'https://demoqa.com/buttons';

  constructor(page: Page) {
    super(page);
  }

  // =========================
  // Navigation
  // =========================
  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  // =========================
  // Locators
  // =========================

  // Buttons
  doubleBtn = this.page.getByRole('button', { name: 'Double Click Me' });
  rightBtn = this.page.getByRole('button', { name: 'Right Click Me' });

  // 🔥 FIXED (exact match)
  clickBtn = this.page.getByRole('button', { name: 'Click Me', exact: true });

  // Messages
  doubleMsg = this.page.locator('#doubleClickMessage');
  rightMsg = this.page.locator('#rightClickMessage');
  clickMsg = this.page.locator('#dynamicClickMessage');

  // =========================
  // Actions
  // =========================

  async doubleClick(): Promise<void> {
    await this.doubleBtn.scrollIntoViewIfNeeded();
    await this.doubleBtn.dblclick();
  }

  async rightClick(): Promise<void> {
    await this.rightBtn.click({ button: 'right' });
  }

  async singleClick(): Promise<void> {
    await this.clickBtn.click();
  }

  // =========================
  // Verifications
  // =========================

  async verifyDoubleClickMessage(): Promise<void> {
    await expect(this.doubleMsg).toHaveText('You have done a double click');
  }

  async verifyRightClickMessage(): Promise<void> {
    await expect(this.rightMsg).toHaveText('You have done a right click');
  }

  async verifySingleClickMessage(): Promise<void> {
    await expect(this.clickMsg).toHaveText('You have done a dynamic click');
  }
}