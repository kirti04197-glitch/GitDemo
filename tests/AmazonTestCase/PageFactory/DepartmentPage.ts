import { Page, Locator } from '@playwright/test';

export class DepartmentPage {
   readonly page: Page;
   readonly seeMore: Locator;
  readonly books: Locator;
  readonly selectItem:Locator;

  constructor(page: Page) {
    this.page = page;
     this.seeMore = page.locator("(//a[text()='See more'])[1]");
    this.books = page.locator("//span[text()='Books']");
   this.selectItem= page.locator('[data-testid="product-card-link"]'); 

   }
   async clickOnSeeMore() {
    await this.seeMore.click();
  }
  async selectDept(){
    await this.books.click();
  }
    async selectFirst5Item(){
    const cards = this.page.locator('[data-testid="product-card-link"]');

  // Wait once
  await cards.first().waitFor({ state: 'visible', timeout: 30000 });

  // Freeze elements into array (VERY IMPORTANT)
  const cardHandles = await cards.elementHandles();
  const items = Math.min(cardHandles.length, 5);

 let printed = 0;

  for (const card of cardHandles) {
    if (printed === 5) break;

    // Try to get product name safely
    const name = await card
      .$eval('img[alt]', img => img.getAttribute('alt'))
      .catch(() => null);

    if (!name) continue; // Skip invalid cards

    // Price
    const price = await card
      .$eval('.a-price-whole', el => el.textContent)
      .catch(() => 'N/A');

    // Discount
    const discount = await card.$eval(
    'span:has-text("% off")',el => el.textContent).catch(() => 'No Discount');

    printed++;

    console.log(`\nItem ${printed}`);
    console.log(`Name     : ${name}`);
    console.log(`Price    : ₹${price}`);
    console.log(`Discount : ${discount}`);
  }
}

  } 
    
