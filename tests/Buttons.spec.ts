// minor update: re-run full CI flow

import { test } from '@playwright/test';
import { ButtonsPage } from '../pages/ButtonsPage';

// =====================
// DemoQA - Buttons Test
// =====================
test('buttons (double + right click + single click)', async ({ page }) => {

  const buttonsPage = new ButtonsPage(page);

  // Open page
  await buttonsPage.navigateTo();

  // ---------------------
  // Double Click
  // ---------------------
  await buttonsPage.doubleClick();
  await buttonsPage.verifyDoubleClickMessage();

  // ---------------------
  // Right Click
  // ---------------------
  await buttonsPage.rightClick();
  await buttonsPage.verifyRightClickMessage();

  // ---------------------
  // Single Click
  // ---------------------
  await buttonsPage.singleClick();
  await buttonsPage.verifySingleClickMessage();

});