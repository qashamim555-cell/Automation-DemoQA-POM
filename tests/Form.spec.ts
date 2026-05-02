import { test } from '@playwright/test';
import { FormPage } from '../pages/FormPage';

test('practice form', async ({ page }) => {
  const formPage = new FormPage(page);

  await formPage.navigateTo();

  // ---------------------
  // Close modal if visible (helper)
  // ---------------------
  await formPage.closeModalIfVisible();

  // ---------------------
  // Basic Info
  // ---------------------
  await formPage.fillFirstName('Samsuzzoha');
  await formPage.fillLastName('Shamim');
  await formPage.fillEmail('shamimtester@gmail.com');
  await formPage.selectGender();
  await formPage.fillMobileNumber('1714021555');

  // Date of Birth
  await formPage.setDateOfBirth('1995', '3', '014');

  // Subjects (Auto Complete Suggestions Input)
  await formPage.fillSubjects('Computer Science');

  // Hobbies
  await formPage.selectHobby();

  // File Upload
  await formPage.uploadFile('tests/sample.txt');

  // Address
  await formPage.fillCurrentAddress('Dhaka, Bangladesh');

  // State & City (dropdown with search)
  await formPage.selectState('NCR');
  await formPage.selectCity('Delhi');

  // Submit
  await formPage.submitForm();

  // ---------------------
  // Verify Modal
  // ---------------------
  await formPage.verifyModalVisible();

  // ---------------------
  // Verify Data
  // ---------------------
  await formPage.verifySubmittedData('Samsuzzoha Shamim', 'shamimtester@gmail.com', 'Male', '1714021555');

  // ---------------------
  // Close Modal
  // ---------------------
  await formPage.closeModalIfVisible();

  

});