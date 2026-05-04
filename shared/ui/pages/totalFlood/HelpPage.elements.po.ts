import { BaseElements } from "@lereta/test-automation-framework";

export default class HelpPageElements extends BaseElements {
  lbl_pageTitle = this.page.locator("text=Email Flood Customer Service");

  txt_emailAddress = this.page.locator("//input[@name='from']");

  txt_lastName = this.page.locator("//input[@name='lastname']");

  txt_firstName = this.page.locator("//input[@name='firstname']");

  txt_companyName = this.page.locator("//input[@name='company' or @name='companyname']");

  txt_workPhone = this.page.locator("//input[@name='workphone' or @name='phone']");

  txt_extension = this.page.locator("//input[@name='ext' or @name='extension']");

  txt_loanId = this.page.locator("input[name='loanid']");

  txt_certificateNumber = this.page.locator("input[name='certno']");
  
  txt_seq = this.page.locator("input[name='seq']");
  
  ddl_typeOfRequest = this.page.locator("select[name='requesttype']");
  
  file_attachment = this.page.locator("input[type='file']");
  
  txt_subject = this.page.locator("//input[@name='subject']");
  
  txt_comments = this.page.locator("//textarea[@name='comments']");
  
  btn_send = this.page.locator("//button[normalize-space()='Send'] | //input[@type='submit' and @value='Send']");
  
  btn_reset = this.page.locator("//button[normalize-space()='Reset'] | //input[@type='reset' and @value='Reset']");
}
 