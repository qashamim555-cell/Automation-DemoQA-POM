import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { URLS } from '../constants/urls';

export class UploadDownloadPage extends BasePage {
  // Locators
  private uploadInput: Locator;
  private uploadedFilePath: Locator;
  private downloadBtn: Locator;

  readonly url = URLS.UPLOAD_DOWNLOAD;

  constructor(page: Page) {
    super(page);
    this.uploadInput = page.locator('#uploadFile');
    this.uploadedFilePath = page.locator('#uploadedFilePath');
    this.downloadBtn = page.getByRole('button', { name: 'Download' });
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async uploadFile(filePath: string): Promise<void> {
    await this.page.setInputFiles('#uploadFile', filePath);
  }

  async verifyFileUploaded(fileName: string): Promise<void> {
    await expect(this.uploadedFilePath).toContainText(fileName);
  }

  async downloadFile(): Promise<any> {
    const downloadPromise = this.page.waitForEvent('download');
    await this.downloadBtn.click();
    return await downloadPromise;
  }

  async verifyDownloadFileName(download: any): Promise<void> {
    expect(download.suggestedFilename()).toContain('.');
  }
}



