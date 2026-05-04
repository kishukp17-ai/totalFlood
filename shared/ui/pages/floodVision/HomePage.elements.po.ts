import { BaseElements } from "@lereta/test-automation-framework";

export default class HomePageElements extends BaseElements {
  ipt_userName = this.page.locator("//input[contains(@id, 'UserName')]");

  ipt_password = this.page.locator("//input[contains(@id, 'Password')]");

  btn_submit = this.page.locator("//input[@value = 'Log in']");

  lnk_floodVisionLoc = this.page.locator("//a[@aria-label='Flood Vision']");

  lnk_certificate = this.page.locator("//a[text() = 'Certificate']");

  lnk_NewCertificateNew = this.page.locator("//a[text() = 'New'");

  ipt_userName_FM = this.page.locator("//input[contains(@id, 'username')]");

  ipt_password_FM = this.page.locator("//input[contains(@id, 'password')]");

  btn_submit_FM = this.page.locator("//button[text() = 'Login']");
}
