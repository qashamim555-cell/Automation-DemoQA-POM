import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccordionPage extends BasePage {
  readonly url = 'https://demoqa.com/accordian';

  constructor(page: Page) {
    super(page);
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  // =========================
  // Locators
  // =========================

  section1 = this.page.getByText('Lorem Ipsum is simply dummy text');

  section2 = this.page.locator('text=Contrary to popular belief');
  section3 = this.page.locator('text=It is a long established fact');

  // FIXED (use text-based button)
  heading2 = this.page.getByRole('button', { name: 'Where does it come from?' });
  heading3 = this.page.getByRole('button', { name: 'Why do we use it?' });

  // =========================
  // Section 1
  // =========================
  async verifySection1Visible(): Promise<void> {
    await expect(this.section1).toBeVisible();
  }

  // =========================
  // Section 2
  // =========================
  async clickSection2(): Promise<void> {
    await this.heading2.click();
    await expect(this.section2).toBeVisible();
  }

  async verifySection2Visible(): Promise<void> {
    await expect(this.section2).toBeVisible();
  }

  // =========================
  // Section 3
  // =========================
  async clickSection3(): Promise<void> {
    await this.heading3.click();
    await expect(this.section3).toBeVisible();
  }

  async verifySection3Visible(): Promise<void> {
    await expect(this.section3).toBeVisible();
  }
}