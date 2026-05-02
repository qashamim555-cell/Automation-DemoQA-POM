import { test } from '@playwright/test';
import { AccordionPage } from '../pages/AccordionPage';

test('Accordion', async ({ page }) => {
  const accordionPage = new AccordionPage(page);

  await accordionPage.navigateTo();

  // =========================
  // Section 1 (already open)
  // =========================
  await accordionPage.verifySection1Visible();

  // =========================
  // Section 2
  // =========================
  await accordionPage.clickSection2();
  await accordionPage.verifySection2Visible();

  // =========================
  // Section 3
  // =========================
  await accordionPage.clickSection3();
  await accordionPage.verifySection3Visible();

});