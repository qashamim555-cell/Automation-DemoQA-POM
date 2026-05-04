import { test } from '@playwright/test';
import { UploadDownloadPage } from '../pages/UploadDownloadPage';

// =====================
// DemoQA - Upload & Download
// =====================
test('upload and download (stable)', async ({ page }) => {
  const uploadPage = new UploadDownloadPage(page);

  // open page
  await uploadPage.navigateTo();

  // ---------------------
  // Upload File
  // ---------------------
  await uploadPage.uploadFile('tests/sample.txt');

  // verify uploaded file name
  await uploadPage.verifyFileUploaded('sample.txt');

  // ---------------------
  // Download File
  // ---------------------
  const download = await uploadPage.downloadFile();

  // verify file name (optional but good)
  await uploadPage.verifyDownloadFileName(download);

  

});