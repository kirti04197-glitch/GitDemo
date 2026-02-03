import { Page, Locator } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly clickProduct:Locator;
  readonly deliveryInfo: Locator;
  readonly pinInput: Locator;
  readonly pinChange:Locator;
 readonly applyPinBtn: Locator;
 readonly continueBtn:Locator;
  readonly errorMsg: Locator;

  constructor(page: Page) {
    this.page = page;
   
   this.clickProduct= page.locator("(//*[@id=\"DealsGridScrollAnchor\"]/div[3]/div/div/div[2]/div[1]/div/div/div[1]/div[2]/div[1]/a/div)[1]");
  this.deliveryInfo = page.locator('//*[@id="mir-layout-DELIVERY_BLOCK-slot-PRIMARY_DELIVERY_MESSAGE_LARGE"]/span/span');
  this.pinChange=page.locator('//*[@id="contextualIngressPtLabel_deliveryShortLine"]')
    this.pinInput = page.getByRole('textbox', { name: /pin|zip/i })
    this.applyPinBtn = page.getByText('Apply');
    this.continueBtn=page.locator('(//*[@id="GLUXConfirmClose"])[2]');
    this.errorMsg = page.locator('#GLUXErrorFeature');
    
   
  }
 
  async ClickOnProduct(){
    await this.clickProduct.click();
  }

  async printDeliveryDate() {
    const deldata=  await this.deliveryInfo.innerText();
    console.log(
      'Delivery Info:',deldata
    
    );
  }


  async updatePincode(pincode: string) {
    await this.pinChange.click()
    await this.pinInput.fill(pincode);
    await this.applyPinBtn.click();
    await this.continueBtn.click();
  }

  async printUpdatedDeliveryOrError() {
   

if (await this.errorMsg.isVisible()) {
  console.log('Delivery Error:', await this.errorMsg.innerText());
} else {
 const updata= this.page.locator('//*[@id="mir-layout-DELIVERY_BLOCK-slot-PRIMARY_DELIVERY_MESSAGE_LARGE"]/span/span').innerText()
  console.log('Updated Delivery Info:',updata );
}
  }
}

