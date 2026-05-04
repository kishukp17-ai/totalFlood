import { BasePage } from "@lereta/test-automation-framework";
import { Page } from "@playwright/test";
import LoginPageElements from "shared/ui/pages/totalFlood/LoginPage.elements.po";

export default class LoginPageActions extends BasePage {
  elements: LoginPageElements;

  constructor(public page: Page) {
    super(page);
    this.elements = new LoginPageElements(page);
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
}
