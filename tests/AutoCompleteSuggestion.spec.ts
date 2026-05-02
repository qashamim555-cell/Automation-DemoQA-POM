import { test } from '@playwright/test';
import { AutoCompletePage } from '../pages/AutoCompletePage';

test('Auto Complete Fix Final', async ({ page }) => {
  const autoCompletePage = new AutoCompletePage(page);

  await autoCompletePage.navigateTo();

  // Add Red
  await autoCompletePage.addAutoCompleteValue('Red');

  // Add Green
  await autoCompletePage.addAutoCompleteValue('Green');

  // Verify
  await autoCompletePage.verifyValuesCount(2);

});