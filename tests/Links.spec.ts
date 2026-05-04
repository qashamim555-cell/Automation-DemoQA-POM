import { test, expect } from '@playwright/test';
import { LinksPage } from '../pages/LinksPage';

// =====================
// DemoQA - Links (New Tab)
// =====================
test('open links in new tab', async ({ page }) => {
  const linksPage = new LinksPage(page);

  // open page
  await linksPage.navigateTo();

  // ---------------------
  // Home (new tab)
  // ---------------------
  const newPage = await linksPage.clickHomeLink(0);

  // verify URL
  await expect(newPage).toHaveURL('https://demoqa.com/');

  // close new tab
  await newPage.close();

  // ---------------------
  // Home (second link)
  // ---------------------
  const newPage2 = await linksPage.clickHomeLink(1);

  // verify URL again
  await expect(newPage2).toHaveURL('https://demoqa.com/');

  

});