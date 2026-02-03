import { test } from '@playwright/test';
import { HomePage } from '../PageFactory/Homepage';
import { DepartmentPage } from '../PageFactory/DepartmentPage';
import { ProductPage } from '../PageFactory/ProductPage';


 test(`Amazon Today Deals Flow using POM `, async ({ page }) => {
    const homePage = new HomePage(page);
    const deptPage = new DepartmentPage(page);
     const product = new ProductPage(page);

    await homePage.openUrl();
    await homePage.clickOnDismiss();
 
    await homePage.clickOnTodaysDeal();
    await deptPage.clickOnSeeMore();
    await deptPage.selectDept();
    await deptPage.selectFirst5Item( );
    await product.ClickOnProduct();
   await product.printDeliveryDate();
  await product.updatePincode('60614'); 
  await product.printUpdatedDeliveryOrError();

   
 });