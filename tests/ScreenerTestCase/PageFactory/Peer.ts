import { Page } from "@playwright/test";

export class CompanyPage {
  constructor(private page: Page) {}

  peerSection = "(//section[@id='peers'])[1]";


  async navigateToPeerComparison() {
    await this.page.locator(this.peerSection).scrollIntoViewIfNeeded();
     await this.page.waitForSelector("#peers table tbody tr", {
    timeout: 10000
  });
  }

  async getPeerData(): Promise<string[][]> {
   
     const rows = this.page.locator("#peers table tbody tr");

  const rowCount = await rows.count();
    console.log("Peer row count:", rowCount);
    const peerData: string[][] = [];

    for (let i = 0; i < rowCount; i++) {
      const cells = rows.nth(i).locator("td");
      const cellCount = await cells.count();
      

      const row: string[] = [];
      for (let j = 0; j < cellCount; j++) {
        row.push((await cells.nth(j).innerText()).trim());
      }
      peerData.push(row);
      console.log("Peer Data:", peerData);
    }

    return peerData;
    
  }
}
