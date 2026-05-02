import { test } from '@playwright/test';
import { ProgressBarPage } from '../pages/ProgressBarPage';

test('Progress Bar', async ({ page }) => {
  const progressPage = new ProgressBarPage(page);

  await progressPage.navigateTo();

  // Start
  await progressPage.clickStart();

  // Wait until complete
  await progressPage.verifyProgressComplete();

  // Reset
  await progressPage.clickReset();

  // Verify reset
  await progressPage.verifyProgressReset();
});