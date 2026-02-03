import { test } from '@playwright/test';
import { HomePage } from '../PageFactory/Homepage';
import { CompanyPage } from '../PageFactory/Peer';
import {getRandomStock } from "../util/randomStock.ts";
import { writeToCSV } from "../util/csvWrite";


test(`Extracting data and putting in file`, async ({ page }) => {
    const homePage = new HomePage(page);
    const companyPage= new CompanyPage(page);

     const randomStock = getRandomStock();
  console.log(`Selected Stock: ${randomStock}`);

  await homePage.openUrl();
  await homePage.searchCompany(randomStock);

  await companyPage.navigateToPeerComparison();

  const peerData = await companyPage.getPeerData();

  const headers = [
    "Company",
    "Market Cap",
    "Current Price",
    "P/E",
    "ROCE",
    "ROE"
  ];

  writeToCSV(headers, peerData, `./peer-data-${randomStock}.csv`);
});
    

