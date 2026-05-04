import { test } from '@playwright/test';
import { ProgressBarPage } from '../pages/ProgressBarPage';

test('Progress Bar', async ({ page }) => {
  const progressPage = new ProgressBarPage(page);

  await progressPage.navigateTo();

  // Start
  await progressPage.clickStart();

  // ✅ Increase timeout (important)
  await progressPage.verifyProgressComplete();

  // Reset
  await progressPage.clickReset();

  await progressPage.verifyProgressReset();

});