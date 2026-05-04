import { BaseElements, BasePage } from "@lereta/test-automation-framework";
import { Page } from "@playwright/test";
import LoginPage from "shared/ui/pages/epc/OrderDetailsPage.elements.po";

export default class EPCLoginPage extends BasePage {
  public elements: BaseElements;
  loginPage: LoginPage;

  constructor(public page: Page) {
    super(page);
    this.loginPage = new LoginPage(page);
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

  async loginToEPCPortal(InstanceID: string, userName: string, password: string) {
    await this.enterInstanceID(InstanceID);
    await this.enterUserName(userName);
    await this.enterPassword(password);
    await this.clickLoginBtn();
  }

  async enterInstanceID(InstanceID: string) {
    await this.loginPage.iptInstanceId.fill(InstanceID.trim());
    await this.loginPage.iptInstanceId.click();
    await this.loginPage.iptInstanceId.dblclick();
    await this.loginPage.btnNext.waitFor({ state: "visible" });
    await this.loginPage.btnNext.focus();
    await this.loginPage.btnNext.click();
  }

  async enterUserName(userName: string) {
    await this.loginPage.iptUserId.fill(userName);
  }

  async enterPassword(password: string) {
    await this.loginPage.iptPasswordId.fill(password);
  }

  async clickLoginBtn() {
    await this.loginPage.btnLogin.click();
  }
}
