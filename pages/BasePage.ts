import { Page, Locator } from '@playwright/test';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   */
  async goto(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Wait for page to load with specific state
   */
  async waitForPageLoad(state: 'load' | 'domcontentloaded' | 'networkidle' = 'domcontentloaded'): Promise<void> {
    await this.page.waitForLoadState(state);
  }

  /**
   * Verify if element is visible
   */
  async isElementVisible(locator: Locator): Promise<boolean> {
    return await locator.isVisible().catch(() => false);
  }

  /**
   * Close modal if visible (generic helper)
   */
  async closeModalIfVisible(): Promise<void> {
    const modal = this.page.getByRole('dialog');
    if (await this.isElementVisible(modal)) {
      await this.page.getByRole('button', { name: 'Close' }).click();
    }
  }

  /**
   * Pause browser (for debugging)
   */
  async pauseBrowser(): Promise<void> {
    await this.page.pause();
  }
}
