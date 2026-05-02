import { test } from '@playwright/test';
import { RadioButtonPage } from '../pages/RadioButtonPage';

// =====================
// DemoQA - Radio Button Test
// =====================
test('radio button (consistent style)', async ({ page }) => {
  const radioButtonPage = new RadioButtonPage(page);

  // open page
  await radioButtonPage.navigateTo();

  // click "Yes" radio button
  await radioButtonPage.selectYesRadio();

  // verify result text
  await radioButtonPage.verifySelectedOption('Yes');

  // click "Impressive" radio button
  await radioButtonPage.selectImpressiveRadio();

  // verify result text
  await radioButtonPage.verifySelectedOption('Impressive');

  
});