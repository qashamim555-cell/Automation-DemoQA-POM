import { test } from '@playwright/test';
import { LinksAPIPage } from '../pages/LinksAPIPage';

// =====================
// DemoQA - Links (API)
// =====================
test('links api full', async ({ page }) => {
  const linksAPIPage = new LinksAPIPage(page);

  // open page
  await linksAPIPage.navigateTo();

  // ---------------------
  // Created → 201
  // ---------------------
  await linksAPIPage.clickLinkByName('Created');
  await linksAPIPage.verifyResponseCode('201');

  // ---------------------
  // No Content → 204
  // ---------------------
  await linksAPIPage.clickLinkByName('No Content');
  await linksAPIPage.verifyResponseCode('204');

  // ---------------------
  // Moved → 301
  // ---------------------
  await linksAPIPage.clickLinkByName('Moved');
  await linksAPIPage.verifyResponseCode('301');

  // ---------------------
  // Bad Request → 400
  // ---------------------
  await linksAPIPage.clickLinkByName('Bad Request');
  await linksAPIPage.verifyResponseCode('400');

  // ---------------------
  // Unauthorized → 401
  // ---------------------
  await linksAPIPage.clickLinkByName('Unauthorized');
  await linksAPIPage.verifyResponseCode('401');

  // ---------------------
  // Forbidden → 403
  // ---------------------
  await linksAPIPage.clickLinkByName('Forbidden');
  await linksAPIPage.verifyResponseCode('403');

  // ---------------------
  // Not Found → 404
  // ---------------------
  await linksAPIPage.clickLinkByName('Not Found');
  await linksAPIPage.verifyResponseCode('404');

  

});