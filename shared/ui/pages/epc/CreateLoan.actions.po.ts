import { Page, expect } from "@playwright/test";
import EpcCreateLoanPageLocators from "./CreateLoan.elements.po";
import { logger } from "@lereta/test-automation-common";
import { BasePage } from "@lereta/test-automation-framework";

export default class EPCCreateLoanPage extends BasePage {
  elements: EpcCreateLoanPageLocators;

  goto(): Promise<void> {
    throw new Error("Method not implemented.");
  }

  waitForPageToLoad(): Promise<void> {
    throw new Error("Method not implemented.");
  }

  refresh(): Promise<void> {
    throw new Error("Method not implemented.");
  }

  constructor(public page: Page) {
    super(page);
    this.elements = new EpcCreateLoanPageLocators(page);
  }

  async createLoanAndApplyTemplate() {
    await this.page.waitForTimeout(3000); //FIXME
    await this.elements.lnkMenu.waitFor({ state: "visible" });
    await this.elements.lnkMenu.click();
    await this.elements.lnkPipeline.click();
    // await this.page.waitForTimeout(3000); //FIXME

    await this.elements.btnNewLoan.click();
    await this.elements.btnPublicLoanTemplates.waitFor({ state: "visible" });
    await this.elements.btnPublicLoanTemplates.click();
    await this.elements.btnCompanywide.click();
    await this.elements.btnCompanywideTemplate.click();
    await this.elements.btnApply.click();
  }

  async fillBorrowerInfo(firstName: string, middleName: string, lastName: string) {
    var timestamp = Number(new Date()); // current time as number
    const txt = timestamp;
    // await this.page.waitForTimeout(3000);  //FIXME
    await this.elements.lnkBorrowerInformation.click();
    await this.elements.iptBorrowerFirstName.fill(firstName + "_" + txt);
    await this.elements.iptBorrowerMiddleName.fill(middleName + "_" + txt);
    await this.elements.iptBorrowerLastName.fill(lastName + "_" + txt);
    await this.elements.btnSave.waitFor({ state: "visible" });
    await this.elements.btnSave.click();
    await this.elements.lnkApplicationView.waitFor({ state: "visible" });
    await this.elements.lnkApplicationView.click();
  }

  async fillPropertyInfo(StreetName: string, city: string, state: string, zip: string) {
    await this.elements.lnkPropertyTitleTrust.waitFor({ state: "visible" });
    await this.elements.lnkPropertyTitleTrust.click();
    await this.elements.iptStreetAddress.fill(StreetName);
    await this.elements.iptCity.fill(city);
    await this.elements.ipt_State.fill(state);
    await this.elements.iptZip.fill(zip);
    await this.elements.btnSave.waitFor({ state: "visible" });
    await this.elements.btnSave.click();
    await this.elements.lnkApplicationView.waitFor({ state: "visible" });
    await this.elements.lnkApplicationView.click();
  }

  async addOrderServices() {
    const allframes = this.page.frames();
    logger.info("No.of frames: " + allframes.length);
    // await this.page.waitForTimeout(3000);  //FIXME
    await this.elements.lnkForms.waitFor({ state: "visible" });
    await this.elements.lnkForms.click();
    await this.elements.lnkServices.waitFor({ state: "visible" });
    await this.elements.lnkServices.click();
    await this.elements.lnkAllServices.waitFor({ state: "visible" });
    await this.elements.lnkAllServices.click();
    await this.elements.btnOrderService.waitFor({ state: "visible" });
    await this.elements.btnOrderService.click();
    await this.elements.lnkFloodService.waitFor({ state: "visible" });
    await this.elements.lnkFloodService.click();
  }

  async selectFloodService() {
    await this.elements.lnkLeretaFloodServices.click();
    await this.elements.btnNextTemplate.click();
  }

  async selectQAFloodProduct() {
    await this.elements.lnkQaFloodProduct.click();
    await this.elements.btnNextTemplate.click();
  }

  async submitOrder(CertificationName: string) {
    // await this.page.waitForTimeout(3000);  //FIXME
    if (CertificationName == "Single") {
      await this.elements.labelSingleCertification.waitFor({ state: "visible" });
      await this.elements.labelSingleCertification.click();
    } else if (CertificationName == "LifeofLoan") {
      await this.elements.labelLifeofLoanCertification.waitFor({ state: "visible" });
      await this.elements.labelLifeofLoanCertification.click();
    }

    await this.elements.btnSubmit.waitFor({ state: "visible" });
    await this.elements.btnSubmit.click();
    await this.elements.txtPopUp.waitFor({ state: "visible" });
    await expect(
      this.elements.txtPopUp.getByText("Please wait while we process your request.")
    ).toBeVisible();
    // await this.page.waitForTimeout(10000); //FIXME
    // await this.page.waitForTimeout(50000); //FIXME
    try {
      if ((await this.elements.btnDocumentViewer.count()) > 0) {
        await this.elements.btnDocumentViewer.waitFor({ state: "visible" });
        await expect(this.elements.btnDocumentViewer.getByText("Document Viewer")).toBeVisible();
        await this.elements.btnPdfCancel.waitFor({ state: "visible" });
        await this.elements.btnPdfCancel.click();
      }
      const certificateNum = await this.elements.txtcertificateNumber.textContent();
      logger.info("Certificate Num - " + certificateNum);
      const orderStatus = await this.elements.txtOrderStatus.textContent();
      logger.info("Order Status - " + orderStatus);
    } catch (error) {
      console.error("Error when generating certification number and order status :", error);
      throw error;
    }
    const certificateNum = await this.elements.txtcertificateNumber.textContent();
    logger.info("Certificate Num - " + certificateNum);
    const orderStatus = await this.elements.txtOrderStatus.textContent();
    logger.info("Order Status - " + orderStatus);

    //var expectedStatus = await this.locators.txt_orderStatus.textContent()
    //expect("Completed").toContain(expectedStatus?.trim());
  }
}
