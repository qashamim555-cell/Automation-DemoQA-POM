import { test } from '@playwright/test';
import { AlertsPage } from '../pages/AlertsPage';

test('Alerts', async ({ page }) => {
  const alertsPage = new AlertsPage(page);

  await alertsPage.navigateTo();

  // =========================
  // Simple Alert
  // =========================
  await alertsPage.handleSimpleAlert();

  // =========================
  // Timer Alert
  // =========================
  await alertsPage.handleTimerAlert();

  // =========================
  // Confirm Alert
  // =========================
  await alertsPage.handleConfirmAlert();

  // =========================
  // Prompt Alert
  // =========================
  await alertsPage.handlePromptAlert('Shamim');

  

});