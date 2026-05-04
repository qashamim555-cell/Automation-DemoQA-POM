import { test } from '@playwright/test';
import { ParentChildFramesPage } from '../pages/ParentChildFramesPage';

test('Nested Frames', async ({ page }) => {
  const parentChildPage = new ParentChildFramesPage(page);

  // =========================
  // Step 1: Go to page
  // =========================
  await parentChildPage.navigateTo();

  // =========================
  // Step 2: Parent Frame
  // =========================
  await parentChildPage.verifyParentFrameContent();

  // =========================
  // Step 3: Child Frame (inside parent)
  // =========================
  await parentChildPage.verifyChildFrameContent();

  

});