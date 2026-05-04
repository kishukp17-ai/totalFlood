import { BaseElements } from "@lereta/test-automation-framework";

export default class LoginPageElements extends BaseElements {
  ipt_userName = this.page.locator("//input[@name = 'username']");

  ipt_password = this.page.locator("//input[@name = 'password']");

  btn_submit = this.page.locator("//input[@type= 'submit']");
}
