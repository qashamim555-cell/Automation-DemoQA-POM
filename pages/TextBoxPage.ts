import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class TextBoxPage extends BasePage {
  // Locators
  private userNameField: Locator;
  private userEmailField: Locator;
  private currentAddressField: Locator;
  private permanentAddressField: Locator;
  private submitButton: Locator;
  private nameOutput: Locator;
  private emailOutput: Locator;

  readonly url = 'https://demoqa.com/text-box';

  constructor(page: Page) {
    super(page);
    this.userNameField = page.locator('#userName');
    this.userEmailField = page.locator('#userEmail');
    this.currentAddressField = page.locator('#currentAddress');
    this.permanentAddressField = page.locator('#permanentAddress');
    this.submitButton = page.locator('#submit');
    this.nameOutput = page.locator('#name');
    this.emailOutput = page.locator('#email');
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async fillUserName(name: string): Promise<void> {
    await this.userNameField.fill(name);
  }

  async fillEmail(email: string): Promise<void> {
    await this.userEmailField.fill(email);
  }

  async fillCurrentAddress(address: string): Promise<void> {
    await this.currentAddressField.fill(address);
  }

  async fillPermanentAddress(address: string): Promise<void> {
    await this.permanentAddressField.fill(address);
  }

  async submitForm(): Promise<void> {
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click();
  }

  async verifyNameOutput(name: string): Promise<void> {
    await expect(this.nameOutput).toContainText(name);
  }

  async verifyEmailOutput(email: string): Promise<void> {
    await expect(this.emailOutput).toContainText(email);
  }
}
