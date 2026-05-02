import { test } from '@playwright/test';
import { TextBoxPage } from '../pages/TextBoxPage';
import { textBoxTestData } from '../test-data/textBoxData';

// =====================
// DemoQA - Text Box Test
// =====================
test('textbox complete', async ({ page }) => {
  const textBoxPage = new TextBoxPage(page);

  // Step 1: open page
  await textBoxPage.navigateTo();

  // Step 2: fill Full Name
  await textBoxPage.fillUserName(textBoxTestData.name);

  // Step 3: fill Email
  await textBoxPage.fillEmail(textBoxTestData.email);

  // Step 4: fill Current Address
  await textBoxPage.fillCurrentAddress(textBoxTestData.currentAddress);

  // Step 5: fill Permanent Address
  await textBoxPage.fillPermanentAddress(textBoxTestData.permanentAddress);

  // Step 6-7: scroll to Submit button and click Submit
  await textBoxPage.submitForm();

  // Step 8: verify Name output
  await textBoxPage.verifyNameOutput(textBoxTestData.name);

  // Step 9: verify Email output
  await textBoxPage.verifyEmailOutput(textBoxTestData.email);

  
});