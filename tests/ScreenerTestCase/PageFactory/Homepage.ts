import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  private searchBox = "(//input[@autofocus='true'])[1]";
  private firstSuggestion = "body > main > div.flex.flex-column > div > div > div > ul > li.active";

  async openUrl() {
    await this.page.goto('https://www.screener.in/');
  }

  async searchCompany(company: string) {
    await this.page.fill(this.searchBox, company);
    await this.page.waitForSelector(this.firstSuggestion);
    await this.page.click(this.firstSuggestion);
  }
}
