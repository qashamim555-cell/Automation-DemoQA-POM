import { test } from '@playwright/test';
import { MenusPage } from '../pages/MenusPage';

test('Menus', async ({ page }) => {
  const menusPage = new MenusPage(page);

  await menusPage.navigateTo();

  // Navigate to Sub Sub Item 1 through menu interactions
  await menusPage.navigateToSubSubItem1();

  // Verify final item is visible
  await menusPage.verifySubSubItem1Visible();

});