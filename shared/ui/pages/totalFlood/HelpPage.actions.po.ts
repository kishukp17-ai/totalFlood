import { BasePage } from "@lereta/test-automation-framework";
import { Page } from "@playwright/test";
import HelpPageElements from "./HelpPage.elements.po";
 
type HelpCustomerServiceData = {
  emailAddress: string;
  lastName: string;
  firstName: string;
  companyName: string;
  workPhone: string;
  extension: string;
  loanId: string;
  certificateNumber: string;
  seq: string;
  requestType: string;
  subject: string;
  comments: string;
  attachmentPath?: string;
};
 
export default class HelpPageActions extends BasePage {
  elements: HelpPageElements;
 
  constructor(public page: Page) {
    super(page);
    this.elements = new HelpPageElements(page);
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
 
  async verifyHelpPageVisible() {
    await this.elements.lbl_pageTitle.waitFor({ state: "visible" });
  }
 
  async fillEmailAddress(value: string) {
    await this.elements.txt_emailAddress.fill(value);
  }
 
  async fillLastName(value: string) {
    await this.elements.txt_lastName.fill(value);
  }
 
  async fillFirstName(value: string) {
    await this.elements.txt_firstName.fill(value);
  }
 
  async fillCompanyName(value: string) {
    await this.elements.txt_companyName.fill(value);
  }
 
  async fillWorkPhone(value: string) {
    await this.elements.txt_workPhone.waitFor({ state: "visible" });
    await this.elements.txt_workPhone.fill(value);
  }
 
  async fillExtension(value: string) {
    await this.elements.txt_extension.waitFor({ state: "visible" });
    await this.elements.txt_extension.fill(value);
  }
 
  async fillLoanId(value: string) {
    await this.elements.txt_loanId.waitFor({ state: "visible" });
    await this.elements.txt_loanId.click();
    await this.elements.txt_loanId.fill(value);
  }
 
  async fillCertificateNumber(value: string) {
    await this.elements.txt_certificateNumber.waitFor({ state: "visible" });
    await this.elements.txt_certificateNumber.click();
    await this.elements.txt_certificateNumber.fill(value);
  }
 
  async fillSeq(value: string) {
    await this.elements.txt_seq.waitFor({ state: "visible" });
    await this.elements.txt_seq.click();
    await this.elements.txt_seq.fill(value);
  }
 
  async selectTypeOfRequest(value: string) {
    await this.elements.ddl_typeOfRequest.waitFor({ state: "visible" });
    const selection = await this.elements.ddl_typeOfRequest.selectOption({ label: value });
    if (!selection || (Array.isArray(selection) && selection.length === 0)) {
      await this.elements.ddl_typeOfRequest.selectOption({ value });
    }
  }
 
  async uploadAttachment(filePath: string) {
    await this.elements.file_attachment.waitFor({ state: "visible" });
    await this.elements.file_attachment.setInputFiles(filePath);
  }
 
  async fillSubject(value: string) {
    await this.elements.txt_subject.fill(value);
  }
 
  async fillComments(value: string) {
    await this.elements.txt_comments.fill(value);
  }
 
  async clickSend() {
    await this.elements.btn_send.click();
  }
 
  async clickReset() {
    await this.elements.btn_reset.click();
  }
 
  async fillHelpForm(data: HelpCustomerServiceData) {
    await this.fillEmailAddress(data.emailAddress);
    await this.fillLastName(data.lastName);
    await this.fillFirstName(data.firstName);
    await this.fillCompanyName(data.companyName);
    await this.fillWorkPhone(data.workPhone);
    await this.fillExtension(data.extension);
    await this.fillLoanId(data.loanId);
    await this.fillCertificateNumber(data.certificateNumber);
    await this.fillSeq(data.seq);
    await this.selectTypeOfRequest(data.requestType);
 
    if (data.attachmentPath) {
      await this.uploadAttachment(data.attachmentPath);
    }
 
    await this.fillSubject(data.subject);
    await this.fillComments(data.comments);
  }
}