import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class SelectDropdownPage extends BasePage {
  // Locators
  private withOptGroup: Locator;
  private selectOne: Locator;
  private oldSelectMenu: Locator;
  private multiInput: Locator;

  readonly url = 'https://demoqa.com/select-menu';

  constructor(page: Page) {
    super(page);
    this.withOptGroup = page.locator('#withOptGroup');
    this.selectOne = page.locator('#selectOne');
    this.oldSelectMenu = page.locator('#oldSelectMenu');
    this.multiInput = page.locator('#react-select-4-input');
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async selectValueWithOptGroup(): Promise<void> {
    await this.withOptGroup.click();
    await this.page.getByText('Group 1, option 1').click();
  }

  async selectOneOption(): Promise<void> {
    await this.selectOne.click();
    await this.page.getByText('Mr.').click();
  }

  async selectOldSelectMenu(value: string): Promise<void> {
    await this.oldSelectMenu.selectOption(value);
  }

  async selectMultiValue(value: string): Promise<void> {
    await this.multiInput.click();
    const dropdown = this.page.locator('[id^="react-select-4-option"]');
    await dropdown.filter({ hasText: value }).click();
  }

  async verifyMultiValueVisible(value: string): Promise<void> {
    await expect(this.page.locator('text=' + value).last()).toBeVisible();
  }
}
