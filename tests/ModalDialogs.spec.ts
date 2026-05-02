import { test } from '@playwright/test';
import { ModalDialogsPage } from '../pages/ModalDialogsPage';

test('Modal Dialogs', async ({ page }) => {
  const modalPage = new ModalDialogsPage(page);

  // =========================
  // Step 1: Go to page
  // =========================
  await modalPage.navigateTo();

  // =========================
  // Step 2: Small Modal
  // =========================
  await modalPage.openSmallModal();
  await modalPage.verifySmallModalTitle();
  await modalPage.verifySmallModalBody();
  await modalPage.closeSmallModal();

  // =========================
  // Step 3: Large Modal
  // =========================
  await modalPage.openLargeModal();
  await modalPage.verifyLargeModalTitle();
  await modalPage.verifyLargeModalBody();
  await modalPage.closeLargeModal();

});