import { test } from '@playwright/test';
import { SelectDropdownPage } from '../pages/SelectDropdownPage';

test('Select Menu', async ({ page }) => {
  const selectPage = new SelectDropdownPage(page);

  await selectPage.navigateTo();

  // --- Select Value ---
  await selectPage.selectValueWithOptGroup();

  // --- Select One ---
  await selectPage.selectOneOption();

  // --- Old Select ---
  await selectPage.selectOldSelectMenu('Purple');

  // --- Multi Select (REAL FIX) ---
  await selectPage.selectMultiValue('Green');
  await selectPage.selectMultiValue('Blue');

  // --- verify (simple & safe) ---
  await selectPage.verifyMultiValueVisible('Green');
  await selectPage.verifyMultiValueVisible('Blue');

});