import { Page, Locator, expect } from '@playwright/test';

export class NoBrokerHomePage {
  readonly page: Page;
  readonly cityDropdown: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly propertyCards: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cityDropdown = page.locator("(//div[@id='searchCity'])[1]");
    this.searchInput = page.locator('#listPageSearchLocality');
    this.searchButton = page.locator('#search');
    this.propertyCards = page.locator('.nb__7nqQI'); // property card
  }

  async navigate() {
    await this.page.goto('https://www.nobroker.in/');
  }

  async selectCity(city: string) {
    await this.cityDropdown.click();
    await this.page.locator(`text=${city}`).first().click();
  }

 async searchByLocality(locality: string) {
  await this.searchInput.fill(locality);
  await this.page.locator(`text=${locality}`).first().click();
}
 

  async selectHouseType() {
    await this.page.locator("(//div[@name='appartment1BHK'])[1]").click();
  }

  async clickSearch() {
    await this.searchButton.click();
  
  }

  async printTop5Results() {
    const count = await this.propertyCards.count();
    const resultsToPrint = Math.min(count, 5);

    console.log(`\nTop ${resultsToPrint} Search Results:\n`);

    for (let i = 0; i < resultsToPrint; i++) {
      const card = this.propertyCards.nth(i);
      const rent= await card.locator('text=/₹.*\\/month/i').first().innerText();
     
      console.log(`Result ${i}`);
      console.log(`Rent   : ${rent}`);
      
      console.log('----------------------------');
    }
  }
}
