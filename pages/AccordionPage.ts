import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { URLS } from '../constants/urls';

export class AccordionPage extends BasePage {
  readonly url = URLS.ACCORDION;

  constructor(page: Page) {
    super(page);
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async verifySection1Visible(): Promise<void> {
    await expect(this.page.getByText('Lorem Ipsum is simply dummy text')).toBeVisible();
  }

  async clickSection2(): Promise<void> {
    await this.page.getByText('Where does it come from?').click();
  }

  async verifySection2Visible(): Promise<void> {
    await expect(this.page.getByText('Contrary to popular belief')).toBeVisible();
  }

  async clickSection3(): Promise<void> {
    await this.page.getByText('Why do we use it?').click();
  }

  async verifySection3Visible(): Promise<void> {
    await expect(this.page.getByText('It is a long established fact')).toBeVisible();
  }
}



