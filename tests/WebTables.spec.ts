import { test } from '@playwright/test';
import { WebTablesPage } from '../pages/WebTablesPage';

// =====================
// DemoQA - Add + Edit + Delete (Single Flow)
// =====================
test('web tables full flow', async ({ page }) => {
  const webTablesPage = new WebTablesPage(page);

  // open page
  await webTablesPage.navigateTo();

  // ---------------------
  // ADD
  // ---------------------
  await webTablesPage.clickAddButton();

  await webTablesPage.fillEmployeeForm({
    firstName: 'Shamim',
    lastName: 'Hasan',
    email: 'test@mail.com',
    age: '25',
    salary: '5000',
    department: 'QA'
  });

  await webTablesPage.submitForm();

  // verify added
  await webTablesPage.verifyEmployeeVisible('Shamim');

  // ---------------------
  // EDIT (same row)
  // ---------------------
  await webTablesPage.clickEdit();

  await webTablesPage.fillEmployeeForm({
    firstName: 'Samsuzzoha',
    lastName: 'Hasan',
    email: 'test@mail.com',
    age: '25',
    salary: '100000',
    department: 'QA'
  });

  await webTablesPage.submitForm();

  // verify updated
  await webTablesPage.verifyEmployeeVisible('Samsuzzoha');

  // ---------------------
  // DELETE (same row)
  // ---------------------
  await webTablesPage.clickDelete();

  // verify deleted
  await webTablesPage.verifyEmployeeNotVisible('Samsuzzoha');

  
});