import { test } from '@playwright/test';
import { TextBoxPage } from '../pages/TextBoxPage';

// =====================
// DemoQA - Text Box Test
// =====================
test('textbox complete', async ({ page }) => {
  const textBoxPage = new TextBoxPage(page);

  // Step 1: open page
  await textBoxPage.navigateTo();

  // Step 2: fill Full Name
  await textBoxPage.fillUserName('Shamim');

  // Step 3: fill Email
  await textBoxPage.fillEmail('test@mail.com');

  // Step 4: fill Current Address
  await textBoxPage.fillCurrentAddress('Dhaka');

  // Step 5: fill Permanent Address
  await textBoxPage.fillPermanentAddress('Bangladesh');

  // Step 6-7: scroll to Submit button and click Submit
  await textBoxPage.submitForm();

  // Step 8: verify Name output
  await textBoxPage.verifyNameOutput('Shamim');

  // Step 9: verify Email output
  await textBoxPage.verifyEmailOutput('test@mail.com');

  

});