import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class MenusPage extends BasePage {
  readonly url = 'https://demoqa.com/menu';

  constructor(page: Page) {
    super(page);
  }

  async navigateTo(): Promise<void> {
    await this.goto(this.url);
  }

  async navigateToSubSubItem1(): Promise<void> {
    const main2 = this.page.getByText('Main Item 2');
    const subSubList = this.page.getByText('SUB SUB LIST »');
    const subItem = this.page.getByText('Sub Sub Item 1');

    // Move to Main Item 2
    const box1 = await main2.boundingBox();
    await this.page.mouse.move(box1!.x + 5, box1!.y + 5);

    // Move to SUB SUB LIST
    const box2 = await subSubList.boundingBox();
    await this.page.mouse.move(box2!.x + 5, box2!.y + 5);

    // Move to final item
    const box3 = await subItem.boundingBox();
    await this.page.mouse.move(box3!.x + 5, box3!.y + 5);

    await subItem.click();
  }

  async verifySubSubItem1Visible(): Promise<void> {
    await expect(this.page.getByText('Sub Sub Item 1')).toBeVisible();
  }
}
