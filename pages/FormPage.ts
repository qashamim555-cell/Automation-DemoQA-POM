import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class FormPage extends BasePage {
  // Locators - Basic Info
  private firstNameField: Locator;
  private lastNameField: Locator;
  private emailField: Locator;
  private genderRadio: Locator;
  private mobileField: Locator;

  // Locators - Date of Birth
  private dateOfBirthInput: Locator;
  private yearSelect: Locator;
  private monthSelect: Locator;

  // Locators - Subjects
  private subjectsInput: Locator;

  // Locators - Hobbies
  private sportsCheckbox: Locator;

  // Locators - File Upload
  private uploadPictureInput: Locator;

  // Locators - Address
  private currentAddressField: Locator;

  // Locators - State & City
  private stateDropdown: Locator;
  private cityDropdown: Locator;

  // Locators - Form Actions
  private submitBtn: Locator;
  private modalDialog: Locator;

  readonly url = 'https://demoqa.com/automation-practice-form';

  constructor(page: Page) {
    super(page);
    this.firstNameField = page.locator('#firstName');
    this.lastNameField = page.locator('#lastName');
    this.emailField = page.locator('#userEmail');
    this.genderRadio = page.locator('#gender-radio-1');
    this.mobileField = page.locator('#userNumber');
    this.dateOfBirthInput = page.locator('#dateOfBirthInput');
    this.yearSelect = page.locator('.react-datepicker__year-select');
    this.monthSelect = page.locator('.react-datepicker__month-select');
    this.subjectsInput = page.locator('#subjectsInput');
    this.sportsCheckbox = page.getByRole('checkbox', { name: 'Sports' });
    this.uploadPictureInput = page.locator('#uploadPicture');
    this.currentAddressField = page.locator('#currentAddress');
    this.stateDropdown = page.locator('#state');
    this.cityDropdown = page.locator('#city');
    this.submitBtn = page.locator('#submit');
    this.modalDialog = page.getByRole('dialog');
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async closeModalIfVisible(): Promise<void> {
    if (await this.isElementVisible(this.modalDialog)) {
      await this.page.getByRole('button', { name: 'Close' }).click();
    }
  }

  // Basic Info
  async fillFirstName(firstName: string): Promise<void> {
    await this.firstNameField.fill(firstName);
  }

  async fillLastName(lastName: string): Promise<void> {
    await this.lastNameField.fill(lastName);
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailField.fill(email);
  }

  async selectGender(): Promise<void> {
    await this.page.waitForTimeout(300);
    await this.genderRadio.check();
  }

  async fillMobileNumber(mobile: string): Promise<void> {
    await this.mobileField.fill(mobile);
  }

  // Date of Birth
  async setDateOfBirth(year: string, month: string, day: string): Promise<void> {
    await this.page.waitForTimeout(300);
    await this.dateOfBirthInput.click();
    await this.page.waitForTimeout(300);
    await this.yearSelect.selectOption(year);
    await this.monthSelect.selectOption(month);
    await this.page.waitForTimeout(200);
    await this.page.locator(`.react-datepicker__day--${day}:not(.react-datepicker__day--outside-month)`).click();
    await this.page.waitForTimeout(200);
  }

  // Subjects
  async fillSubjects(subject: string): Promise<void> {
    await this.subjectsInput.fill(subject);
    await this.page.keyboard.press('Enter');
  }

  // Hobbies
  async selectHobby(): Promise<void> {
    // Wait to ensure page is settled
    await this.page.waitForTimeout(800);
    
    // Close any visible modal dialogs that might be interfering
    const allDialogs = this.page.locator('[role="dialog"]');
    const dialogCount = await allDialogs.count();
    if (dialogCount > 0) {
      // Try to close the modal by pressing Escape
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(300);
    }
    
    // Click the checkbox using JavaScript to bypass any UI blocking
    await this.page.evaluate(() => {
      const checkbox = document.getElementById('hobbies-checkbox-1') as HTMLInputElement;
      if (checkbox && !checkbox.checked) {
        checkbox.click();
      }
    });
    
    await this.page.waitForTimeout(300);
  }

  // File Upload
  async uploadFile(filePath: string): Promise<void> {
    await this.page.setInputFiles('#uploadPicture', filePath);
  }

  // Address
  async fillCurrentAddress(address: string): Promise<void> {
    await this.currentAddressField.fill(address);
  }

  // State & City
  async selectState(state: string): Promise<void> {
    await this.page.waitForTimeout(300);
    await this.stateDropdown.click();
    await this.page.waitForTimeout(300);
    await this.page.getByText(state).click();
    await this.page.waitForTimeout(200);
  }

  async selectCity(city: string): Promise<void> {
    await this.page.waitForTimeout(300);
    await this.cityDropdown.click();
    await this.page.waitForTimeout(300);
    await this.page.getByText(city).click();
    await this.page.waitForTimeout(200);
  }

  // Submit
  async submitForm(): Promise<void> {
    await this.page.waitForTimeout(500);
    await this.submitBtn.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(300);
    await this.submitBtn.click();
    await this.page.waitForTimeout(500);
  }

  // Verify Modal
  async verifyModalVisible(): Promise<void> {
    await expect(this.modalDialog).toBeVisible();
    await expect(this.page.getByText('Thanks for submitting the form')).toBeVisible();
  }

  // Verify Data
  async verifySubmittedData(fullName: string, email: string, gender: string, mobile: string): Promise<void> {
    await expect(this.page.getByText(fullName)).toBeVisible();
    await expect(this.page.getByText(email)).toBeVisible();
    await expect(this.page.getByRole('cell', { name: gender })).toBeVisible();
    await expect(this.page.getByText(mobile)).toBeVisible();
  }
}
