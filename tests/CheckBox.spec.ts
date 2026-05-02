import { test } from '@playwright/test';
import { CheckBoxPage } from '../pages/CheckBoxPage';

// =====================
// DemoQA - Check Box Test
// =====================
test('checkbox final working', async ({ page }) => {
  const checkBoxPage = new CheckBoxPage(page);

  // open page
  await checkBoxPage.navigateTo();

  // select Home checkbox directly
  await checkBoxPage.clickHomeCheckbox();

  // verify result
  await checkBoxPage.verifyResultContains('home');

  
});