import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly dismiss: Locator;
  readonly todaysDeal: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dismiss = page.locator("//input[@data-action-type='DISMISS']");
  
    this.todaysDeal = page.locator("//a[text()=\"Today's Deals\"]");
  }

  async openUrl() {
    await this.page.goto('https://www.amazon.com/');
    await this.page.reload();
  }

  async clickOnDismiss() {
    await this.dismiss.click();
  }

  async clickOnTodaysDeal() {
    await this.todaysDeal.click();
  }
}

