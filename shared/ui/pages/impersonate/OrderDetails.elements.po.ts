import { BaseElements } from "@lereta/test-automation-framework";

export default class ImpersonateOrderDetailsElements extends BaseElements {
  lnk_systemMenu = this.page.locator("//a[@aria-label = 'System Menu']");

  lnk_systemMenuMain = this.page.locator("//div[contains(@id, '_IAS')]//a");

  tab_Impersonate = this.page.locator("//a[text() = 'Impersonate']");

  ipt_lenderId = this.page.locator("//input[@placeholder = 'Lender ID']");

  ipt_floodLOB = this.page.locator("//input[@id = 'ctl00_cpBody_txtBranch']");

  btn_continue = this.page.locator("//input[@value= 'Continue']");

  lnk_Reports = this.page.locator("//*[@id='UIRefreshBlockMain_IFL']//a[@aria-label='Reports']");

  lnk_CustomerServiceRequestLoc = this.page.locator(
    "//*[@id='UIRefreshBlockMain_IFL']//a[@aria-label='Customer Service Request']"
  );
}
