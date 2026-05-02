import { test } from '@playwright/test';
import { BrowserWindowPage } from '../pages/BrowserWindowPage';

test('DemoQA - Browser Windows (Standard)', async ({ page, context }) => {
  const browserWindowPage = new BrowserWindowPage(page);

  await browserWindowPage.navigateTo();

  // =========================
  // 1. New Tab
  // =========================
  const newTab = await browserWindowPage.openNewTab(context);
  await browserWindowPage.verifySampleHeading(newTab);

  // =========================
  // 2. New Window
  // =========================
  const newWindow = await browserWindowPage.openNewWindow(context);
  await browserWindowPage.verifySampleHeading(newWindow);

  // =========================
  // 3. New Window Message
  // =========================
  const messageWindow = await browserWindowPage.openMessageWindow(context);

});