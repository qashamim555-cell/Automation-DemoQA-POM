import { test } from '@playwright/test';
import { FramesPage } from '../pages/FramesPage';

test('Frames', async ({ page }) => {
  const framesPage = new FramesPage(page);

  // =========================
  // Step 1: Go to page
  // =========================
  await framesPage.navigateTo();

  // =========================
  // Step 2: Frame 1
  // =========================
  await framesPage.verifyFrame1Content();

  // =========================
  // Step 3: Frame 2
  // =========================
  await framesPage.verifyFrame2Content();

  

});