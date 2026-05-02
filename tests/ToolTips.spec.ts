import { test } from '@playwright/test';
import { ToolTipsPage } from '../pages/ToolTipsPage';

test('DemoQA - Tool Tips (Final Fixed)', async ({ page }) => {
  const toolTipsPage = new ToolTipsPage(page);

  await toolTipsPage.navigateTo();

  // =========================
  // Button Tooltip
  // =========================
  await toolTipsPage.hoverButtonAndVerifyTooltip();

  // =========================
  // Clean old tooltip
  // =========================
  await toolTipsPage.cleanOldTooltip();

  // =========================
  // Input Tooltip
  // =========================
  await toolTipsPage.hoverInputAndVerifyTooltip();

});