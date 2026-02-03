import companiesData from "../data/inputCompanies.json";

export function getRandomStock(): string {
  const stocks = companiesData.companies;
  const randomIndex = Math.floor(Math.random() * stocks.length);
  return stocks[randomIndex];
}
