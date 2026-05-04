import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class WebTablesPage extends BasePage {
  // Locators
  private addBtn: Locator;
  private firstNameField: Locator;
  private lastNameField: Locator;
  private emailField: Locator;
  private ageField: Locator;
  private salaryField: Locator;
  private departmentField: Locator;
  private submitBtn: Locator;
  private editBtn: Locator;
  private deleteBtn: Locator;

  readonly url = 'https://demoqa.com/webtables';

  constructor(page: Page) {
    super(page);
    this.addBtn = page.getByRole('button', { name: 'Add' });
    this.firstNameField = page.locator('#firstName');
    this.lastNameField = page.locator('#lastName');
    this.emailField = page.locator('#userEmail');
    this.ageField = page.locator('#age');
    this.salaryField = page.locator('#salary');
    this.departmentField = page.locator('#department');
    this.submitBtn = page.getByRole('button', { name: 'Submit' });
    this.editBtn = page.locator('[title="Edit"]').first();
    this.deleteBtn = page.locator('[title="Delete"]').first();
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async clickAddButton(): Promise<void> {
    await this.addBtn.click();
  }

  async fillEmployeeForm(data: { firstName: string; lastName: string; email: string; age: string; salary: string; department: string }): Promise<void> {
    await this.firstNameField.fill(data.firstName);
    await this.lastNameField.fill(data.lastName);
    await this.emailField.fill(data.email);
    await this.ageField.fill(data.age);
    await this.salaryField.fill(data.salary);
    await this.departmentField.fill(data.department);
  }

  async submitForm(): Promise<void> {
    await this.submitBtn.click();
  }

  async verifyEmployeeVisible(name: string): Promise<void> {
    await expect(this.page.getByText(name)).toBeVisible();
  }

  async clickEdit(): Promise<void> {
    await this.editBtn.click();
  }

  async verifyEmployeeNotVisible(name: string): Promise<void> {
    await expect(this.page.getByText(name)).toHaveCount(0);
  }

  async clickDelete(): Promise<void> {
    await this.deleteBtn.click();
  }
}
