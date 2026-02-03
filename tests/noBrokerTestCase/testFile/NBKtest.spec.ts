import { test } from '@playwright/test';
import { NoBrokerHomePage } from '../pageFactory/NoBrockerPage.ts';

test('NoBroker search and print top 5 house listings', async ({ page, context }) => {
  const nobroker = new NoBrokerHomePage(page);

  await nobroker.navigate();

  // Step 2: Select any city apart from default
  await nobroker.selectCity('Pune');

  // Step 3: Search by locality & select Houses
  
    const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    nobroker.searchByLocality('Baner')
  ]);

  await newPage.waitForLoadState('domcontentloaded');

  const resultPage = new NoBrokerHomePage(newPage);

  await resultPage.selectHouseType();
  await resultPage.clickSearch();
  await resultPage.printTop5Results();
});
