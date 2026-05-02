import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { URLS } from '../constants/urls';

export class ButtonsPage extends BasePage {
  // Locators
  private doubleClickButton: Locator;
  private rightClickButton: Locator;
  private singleClickButton: Locator;
  private doubleClickMessage: Locator;
  private rightClickMessage: Locator;
  private dynamicClickMessage: Locator;

  // URL
  readonly url = URLS.BUTTONS;

  constructor(page: Page) {
    super(page);
    this.doubleClickButton = page.getByRole('button', { name: 'Double Click Me' });
    this.rightClickButton = page.getByRole('button', { name: 'Right Click Me' });
    this.singleClickButton = page.getByRole('button', { name: 'Click Me' }).last();
    this.doubleClickMessage = page.locator('#doubleClickMessage');
    this.rightClickMessage = page.locator('#rightClickMessage');
    this.dynamicClickMessage = page.locator('#dynamicClickMessage');
  }

  /**
   * Navigate to buttons page
   */
  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  /**
   * Double click the double click button
   */
  async doubleClick(): Promise<void> {
    await this.doubleClickButton.dblclick();
  }

  /**
   * Verify double click message
   */
  async verifyDoubleClickMessage(): Promise<void> {
    await expect(this.doubleClickMessage).toContainText('You have done a double click');
  }

  /**
   * Right click the right click button
   */
  async rightClick(): Promise<void> {
    await this.rightClickButton.click({ button: 'right' });
  }

  /**
   * Verify right click message
   */
  async verifyRightClickMessage(): Promise<void> {
    await expect(this.rightClickMessage).toContainText('You have done a right click');
  }

  /**
   * Single click the click button
   */
  async singleClick(): Promise<void> {
    await this.singleClickButton.click();
  }

  /**
   * Verify single/dynamic click message
   */
  async verifySingleClickMessage(): Promise<void> {
    await expect(this.dynamicClickMessage).toHaveText('You have done a dynamic click');
  }
}


