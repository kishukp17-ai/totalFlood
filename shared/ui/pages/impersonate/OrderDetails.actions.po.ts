import { BasePage } from "@lereta/test-automation-framework";
import { Page } from "@playwright/test";
import ImpersonateOrderDetails from "shared/ui/pages/impersonate/OrderDetails.elements.po";

export default class ImpersonateOrderDetailsActions extends BasePage {
  elements: ImpersonateOrderDetails;

  constructor(public page: Page) {
    super(page);
    this.elements = new ImpersonateOrderDetails(page);
  }

  goto(..._args: any[]): Promise<void> {
    throw new Error("Method not implemented.");
  }
  waitForPageToLoad(): Promise<void> {
    throw new Error("Method not implemented.");
  }
  refresh(): Promise<void> {
    throw new Error("Method not implemented.");
  }

  async clickSystemMenu() {
    // Wait for a key element that indicates the page is loaded (customize selector if needed)
    await this.page.waitForTimeout(50000); // wait and retry
    await this.page.waitForLoadState('networkidle');
    await this.elements.lnk_systemMenu.waitFor({ state: "visible", timeout: 50000 });
    await this.elements.lnk_systemMenu.focus();
    let lastError;
    for (let i = 0; i < 3; i++) {
      try {
        await this.elements.lnk_systemMenu.click({ force: true });
        return;
      } catch (err) {
        lastError = err;
        await this.page.waitForTimeout(1000); // wait and retry
      }
    }
    console.error('Failed to click system menu after retries:', lastError);
    throw lastError;
  }


  async clickSystemMenuMain() {
    await this.elements.lnk_systemMenuMain.waitFor({ state: "visible" });
    await this.elements.lnk_systemMenuMain.click();
  }

  async clickImpersonate() {
    await this.elements.tab_Impersonate.waitFor({ state: "visible" });
    await this.elements.tab_Impersonate.click();
  }

  async enterImpersonateDetails(lenderID: string, floodLOB: string) {
    await this.elements.ipt_lenderId.waitFor({ state: "visible" });
    await this.elements.ipt_floodLOB.waitFor({ state: "visible" });
    await this.elements.ipt_floodLOB.fill(floodLOB);
    await this.elements.ipt_lenderId.fill(lenderID);
    await this.elements.btn_continue.click();
    await this.elements.btn_continue.waitFor({ state: "visible" });
    await this.elements.btn_continue.click();
  }

  async clickCustomerServiceRequestLoc() {
    await this.elements.lnk_Reports.hover();
    await this.elements.lnk_CustomerServiceRequestLoc.waitFor({ state: "visible" });
    await this.elements.lnk_CustomerServiceRequestLoc.click();
  }
}
