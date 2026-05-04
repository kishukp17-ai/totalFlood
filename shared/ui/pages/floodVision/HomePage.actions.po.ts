import { BasePage } from "@lereta/test-automation-framework";
import { Page } from "@playwright/test";
import HomePageElements from "shared/ui/pages/floodVision/HomePage.elements.po";

export default class HomePageActions extends BasePage{
  elements: HomePageElements;

  constructor(public page: Page) {
    super(page)
    this.elements = new HomePageElements(page);
  }

  goto(): Promise<void> {
    throw new Error("Method not implemented.");
  }
  waitForPageToLoad(): Promise<void> {
    throw new Error("Method not implemented.");
  }
  refresh(): Promise<void> {
    throw new Error("Method not implemented.");
  }

  async loginToTotalFlood(userName: string, password: string) {
    await this.enterUserName(userName);
    await this.enterPassword(password);
    await this.clickLoginBtn();
  }

  async enterUserName(userName: string) {
    await this.elements.ipt_userName.fill(userName);
  }

  async enterPassword(password: string) {
    await this.elements.ipt_password.fill(password);
  }

  async clickLoginBtn() {
    await this.elements.btn_submit.click();
  }

  async clickFloodVision() {
    await this.elements.lnk_floodVisionLoc.click();
  }

  async loginToFloodMaintenance(userName: string, password: string) {
    await this.elements.ipt_userName_FM.fill(userName);
    await this.elements.ipt_password_FM.fill(password);
    await this.elements.btn_submit_FM.click();
  }
  async loginToFloodMars(userName: string, password: string) {
    await this.elements.ipt_userName_FM.fill(userName);
    await this.elements.ipt_password_FM.fill(password);
    await this.elements.btn_submit_FM.click();
  }
}
