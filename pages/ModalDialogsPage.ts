import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ModalDialogsPage extends BasePage {
  // Locators
  private showSmallModalBtn: Locator;
  private showLargeModalBtn: Locator;
  private closeSmallModalBtn: Locator;
  private closeLargeModalBtn: Locator;
  private modalContent: Locator;

  readonly url = 'https://demoqa.com/modal-dialogs';

  constructor(page: Page) {
    super(page);
    this.showSmallModalBtn = page.locator('#showSmallModal');
    this.showLargeModalBtn = page.locator('#showLargeModal');
    this.closeSmallModalBtn = page.locator('#closeSmallModal');
    this.closeLargeModalBtn = page.locator('#closeLargeModal');
    this.modalContent = page.locator('.modal-content');
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async openSmallModal(): Promise<void> {
    await this.showSmallModalBtn.click();
  }

  async verifySmallModalTitle(): Promise<void> {
    await expect(this.modalContent.locator('#example-modal-sizes-title-sm')).toHaveText('Small Modal');
  }

  async verifySmallModalBody(): Promise<void> {
    await expect(this.modalContent.locator('.modal-body')).toContainText('This is a small modal');
  }

  async closeSmallModal(): Promise<void> {
    await this.closeSmallModalBtn.click();
  }

  async openLargeModal(): Promise<void> {
    await this.showLargeModalBtn.click();
  }

  async verifyLargeModalTitle(): Promise<void> {
    await expect(this.modalContent.locator('#example-modal-sizes-title-lg')).toHaveText('Large Modal');
  }

  async verifyLargeModalBody(): Promise<void> {
    await expect(this.modalContent.locator('.modal-body')).toContainText('Lorem Ipsum');
  }

  async closeLargeModal(): Promise<void> {
    await this.closeLargeModalBtn.click();
  }
}
