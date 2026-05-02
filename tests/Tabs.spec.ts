import { test } from '@playwright/test';
import { TabsPage } from '../pages/TabsPage';

test('Tabs (Simple)', async ({ page }) => {
  const tabsPage = new TabsPage(page);

  await tabsPage.navigateTo();

  // =========================
  // What Tab (default open)
  // =========================
  await tabsPage.verifyWhatTabContent();

  // =========================
  // Origin Tab
  // =========================
  await tabsPage.clickOriginTab();
  await tabsPage.verifyOriginTabContent();

  // =========================
  // Use Tab
  // =========================
  await tabsPage.clickUseTab();
  await tabsPage.verifyUseTabContent();

});