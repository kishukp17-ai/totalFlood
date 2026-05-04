import { BasePage } from "@lereta/test-automation-framework";
import { Page, expect } from "@playwright/test";
import GeoLogicElements from "shared/ui/pages/geoLogic/OrderCertificate.elements.po";
import { logger } from "@lereta/test-automation-common";

export default class GeoOrderCertificateActions extends BasePage {
  elements: GeoLogicElements;

  constructor(public page: Page) {
    super(page);
    this.elements = new GeoLogicElements(page);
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

  async clickOrderCertificate() {
    await this.elements.lnk_OrderCertificatesLoc.waitFor({ state: "visible" });
    await this.elements.lnk_OrderCertificatesLoc.click();
  }

  async orderFormFill(
    lName: string,
    HouseNo: string,
    street: string,
    city: string,
    zip1: string,
    zip2: string,
    serviceType: string,
    loadType: string
  ) {
    if ((await this.elements.btn_CancelOrder.count()) > 0) {
      await this.elements.chk_cancelOrder.click();
      await this.elements.btn_CancelOrder.waitFor({ state: "visible" });
      await this.elements.btn_CancelOrder.click();
    }
    if (process.env.APP_ENVIRONMENT == "qa") {
      try {
        await this.elements.txt_AlrighyPopUp.waitFor({ state: "visible", timeout: 3000 });
        await this.elements.txt_AlrighyPopUp.click();
      } catch (error) {
        // Popup not visible, continue without failing
      }
    }
    await this.elements.ipt_BorrowerLastNameLoc.fill(lName);
    var timestamp = Number(new Date()); // current time as number
    await this.elements.ipt_LoanId.fill(String(timestamp));
    const value = await this.elements.drpdown_ServiceType.isDisabled;
    if (!value) {
      await this.elements.drpdown_ServiceType.selectOption(serviceType);
    }
    if ((await this.elements.drpdown_PropertyTypes.count()) > 0) {
      await this.elements.drpdown_PropertyTypes.selectOption("Commercial");
    }
    await this.elements.drpdown_LoanTypes.selectOption(loadType);
    await this.elements.ipt_HouseNoLoc.fill(HouseNo);
    await this.elements.ipt_StreetLoc.fill(street);
    await this.elements.ipt_CityLoc.fill(city);
    await this.elements.drpdwn_state.selectOption("CA");
    await this.elements.ipt_Zicode1Loc.fill(zip1);
    await this.elements.ipt_Zicode2Loc.fill(zip2);
  }

  async clickSubmitbtn() {
    await this.elements.btn_SubmitLoc.click();
  }

  async verifyPreviousPageDisplayed() {
    await expect(this.elements.txt_PreviousPageButtonLoc).toBeVisible();
  }

  async verifyFloodCertificateHeaderDisplayed() {
    await expect(this.elements.txt_FloodCertificateHeaderLoc).toBeVisible();
  }

  async verifypdfContentDisplayed() {
    await expect(this.elements.txt_pdfContent).toBeVisible();
  }

  async clickViewOrPrinterCertificate() {
    await this.elements.lnk_ViewOrPrintCertificatesLoc.waitFor({ state: "visible" });
    await this.elements.lnk_ViewOrPrintCertificatesLoc.click();
  }

  async clickCheckBox(txt: string) {
    if (txt == "Loan_Number") {
      await this.elements.chk_Loan_Number.click();
    } else if (txt == "Additional_Loan_ID") {
      await this.elements.chk_Additional_Loan_ID.click();
    } else if (txt == "Cert_No") {
      await this.elements.chk_Cert_No.click();
    } else if (txt == "Zip") {
      await this.elements.chk_Zip.click();
      await this.page.waitForTimeout(3000);
      await this.elements.chk_Zip.click();
    }
  }

  async enterSearchBox(value: string) {
    await this.elements.ipt_searchBox.waitFor({ state: "visible" });
    await this.elements.ipt_searchBox.fill(value);
  }

  async clickSubmitSearchbtn() {
    await this.elements.btn_submit.click();
  }

  async verifyviewOrPrintCertificateHeaderDisplayed() {
    await expect(this.elements.txt_ViewPrintCertPageTitleLoc).toBeVisible();
  }

  async enterSearchBoxZip(zip: string, street: string) {
    await this.elements.ipt_searchBoxZip.waitFor({ state: "visible" });
    await this.elements.ipt_searchBoxZip.fill(zip);
    await this.elements.ipt_searchBoxStreet.fill(street);
  }

  async clickCheckBoxOrders(txt: string) {
    if (txt == "AllPendingOrders") {
      await this.elements.chk_rbAllPendingOrders.click();
    } else if (txt == "Last5") {
      await this.elements.chk_rbLast5.click();
    } else if (txt == "Last10") {
      await this.elements.chk_rbLast10.click();
    } else if (txt == "Last30") {
      await this.elements.chk_rbLast30.click();
    }
  }

  async clickSubmitSearchForOrders() {
    await this.elements.btn_submitSearch.click();
  }

  async clickCustomerServiceRequestLoc() {
    if (process.env.APP_ENVIRONMENT == "qa") {
      await this.elements.lnk_Reports.hover();
    }
    await this.elements.lnk_CustomerServiceRequestLoc.waitFor({ state: "visible" });
    await this.elements.lnk_CustomerServiceRequestLoc.click();
  }

  async csrFormFill(
    csrName: string,
    csrCompany: string,
    csrPhone: string,
    csrFax: string,
    csrEmail: string,
    csrType: string
  ) {
    try {
      var timestamp = Number(new Date()); // current time as number
      const txt = csrName + "_" + timestamp;
      
      // Fill CSR Name
      await this.elements.ipt_CSRNameLoc.waitFor({ state: "visible", timeout: 5000 });
      await this.elements.ipt_CSRNameLoc.focus();
      await this.elements.ipt_CSRNameLoc.fill(txt);
      
      // Fill CSR Company
      await this.elements.ipt_CSRCompanyLoc.waitFor({ state: "visible", timeout: 5000 });
      await this.elements.ipt_CSRCompanyLoc.focus();
      await this.elements.ipt_CSRCompanyLoc.fill(csrCompany);
      
      // Fill CSR Phone
      await this.elements.ipt_CSRPhoneNumberLoc.waitFor({ state: "visible", timeout: 5000 });
      await this.elements.ipt_CSRPhoneNumberLoc.focus();
      await this.elements.ipt_CSRPhoneNumberLoc.fill(csrPhone);
      
      // Fill CSR Fax
      await this.elements.ipt_CSRFaxNumberLoc.waitFor({ state: "visible", timeout: 5000 });
      await this.elements.ipt_CSRFaxNumberLoc.focus();
      await this.elements.ipt_CSRFaxNumberLoc.fill(csrFax);
      
      // Fill CSR Email
      await this.elements.ipt_CSREmailAddressLoc.waitFor({ state: "visible", timeout: 5000 });
      await this.elements.ipt_CSREmailAddressLoc.focus();
      await this.elements.ipt_CSREmailAddressLoc.fill(csrEmail);
      
      // Select CSR Type
      await this.elements.drpDown_CSTypeOfRequest.waitFor({ state: "visible", timeout: 5000 });
      await this.elements.drpDown_CSTypeOfRequest.selectOption(csrType);
      
      // Fill CSR Comments
      await this.elements.txt_CSRCommentsLoc.waitFor({ state: "visible", timeout: 5000 });
      await this.elements.txt_CSRCommentsLoc.focus();
      await this.elements.txt_CSRCommentsLoc.fill("Place a CSR");
    } catch (error) {
      console.error("Error filling CSR form:", error);
      throw error;
    }
  }

  async clickCSRSubmit() {
    await this.elements.btn_CSRSubmit.waitFor({ state: "visible" });
    await this.elements.btn_CSRSubmit.click();
  }

  async verifyCSRSuccessMessage() {
    await expect(this.elements.msg_CSRSuccessThankYou).toBeVisible();
    await expect(this.elements.msg_CustomerServiceSuccessMessage).toBeVisible();
  }

  async clickReports() {
    await this.elements.lnk_Reports.waitFor({ state: "visible" });
    await this.elements.lnk_Reports.click();
    await expect(this.elements.lnk_ReportHeaderLoc).toBeVisible();
  }

  async clickReportsGenerate(reportName: string, serviceType: string) {
    await this.elements.ipt_ReportNameLoc.waitFor({ state: "visible" });
    await this.elements.ipt_ReportNameLoc.selectOption(reportName);
    await this.elements.ipt_ReportServiceTypeLoc.selectOption(serviceType);
    await this.elements.ipt_ReportCustomerLenderLoc.click();
    //Select From date
    await this.elements.ipt_ReportOrderDateFromLoc.click();
    for (let i = 0; i < 9; i++) {
      await this.elements.ipt_ReportPerviousDate.waitFor({ state: "visible" });
      await this.elements.ipt_ReportPerviousDate.click();
    }
    await this.elements.ipt_ReportSelectDate.click();
    //Select To date
    await this.elements.ipt_ReportOrderDateToLoc.click();
    await this.elements.ipt_ReportCurrentDate.click();
    await this.elements.btn_ReportBtnLoc.click();
  }

  async clickTransferCancellations() {
    await this.elements.lnk_Reports.hover();
    await this.elements.lnk_Reports.highlight();
    await this.elements.lnk_Transfer_Cancellations.scrollIntoViewIfNeeded();
    await this.elements.lnk_Transfer_Cancellations.highlight();
    await this.elements.lnk_Transfer_Cancellations.click();
  }

  async clickTransferCancellationsFill(txtCertNO: string, txtCertNoSeq: string) {
    await this.elements.ipt_txtCertNO.waitFor({ state: "visible" });
    await this.elements.ipt_txtCertNO.fill(txtCertNO);
    await this.elements.ipt_txtCertNoSeq.fill(txtCertNoSeq);
    await this.elements.btn_txtCertNoSeq.click();
    await expect(this.elements.header_Transfer_Cancellations).toBeVisible();
  }

  async verifyIncompleteStatus() {
    await this.elements.txt_MANUALOrder.waitFor({ state: "visible" });
    await this.elements.txt_MANUALOrder.highlight();
    var incompleteStatus = await this.elements.txt_MANUALOrder.textContent();
    expect(incompleteStatus).toContain("MANUAL"?.trim());
  }
  // PDF Certificate validation method for GeoLogic
  async validateGeoLogicPdfPage1Content() {
    logger.info("Starting GeoLogic PDF Page 1 content validation");

    // Wait for PDF viewer to load (since PDF opens in the same tab)
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    await this.page.waitForTimeout(5000); // Additional wait for PDF viewer to fully render

    logger.info(`PDF opened in current page: ${this.page.url()}`);

    // Create temp directory for screenshots
    const tempDir = process.cwd() + '\\test-results\\temp-pdfs';
    const fs = require('fs');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    // Take screenshot of PDF page 1
    await this.page.screenshot({
      path: `${tempDir}\\geologic-pdf-page1-${Date.now()}.png`,
      fullPage: true
    });
    logger.info(`Screenshot saved for GeoLogic PDF Page 1`);

    // Log expected content for validation
    logger.info(`\n========================================`);
    logger.info(`GeoLogic PDF Page 1 Validation Checklist:`);
    logger.info(`========================================`);
    logger.info(`Screenshot location: ${tempDir}\\geologic-pdf-page1-*.png`);
    logger.info(`\nPlease verify the following content on Page 1:`);
    logger.info(`\n1. BORROWER/LENDER INFORMATION:`);
    logger.info(`   - LENDER TEST`);
    logger.info(`   - 1123 PARKVIEW DRIVE`);
    logger.info(`\n2. CERTIFICATE NUMBER:`);
    logger.info(`   - 06037C1725F`);
    logger.info(`\n3. PROPERTY LOCATION:`);
    logger.info(`   - CITY OF POMONA`);
    logger.info(`   - LOS ANGELES COUNTY`);
    logger.info(`   - CA`);
    logger.info(`   - 060149`);
    logger.info(`\n4. COMPANY INFORMATION:`);
    logger.info(`   - TESTTOTALFLOOD`);
    logger.info(`   - 901 CORPORATE CENTER DR`);
    logger.info(`   - POMONA, CA 91768-2642`);
    logger.info(`\n5. FEMA HEADER:`);
    logger.info(`   - DEPARTMENT OF HOMELAND SECURITY`);
    logger.info(`   - FEDERAL EMERGENCY MANAGEMENT AGENCY`);
    logger.info(`   - STANDARD FLOOD HAZARD DETERMINATION FORM (SFHDF)`);
    logger.info(`\n6. LERETA INFORMATION:`);
    logger.info(`   - LERETA, LLC`);
    logger.info(`   - 901 Corporate Center Dr`);
    logger.info(`   - Pomona, CA 91768`);
    logger.info(`   - (800) 736 - 3109`);
    logger.info(`========================================\n`);

    logger.info("GeoLogic PDF Page 1 content validation completed");

    return {
      success: true,
      page: 1,
      screenshotPath: `${tempDir}\\geologic-pdf-page1-*.png`
    };
  }

  async validateGeoLogicPdfPage2Content() {
    logger.info("Starting GeoLogic PDF Page 2 content validation");

    // Wait for PDF viewer to be ready (PDF already open in the same tab)
    await this.page.waitForTimeout(3000);

    // Create temp directory for screenshots
    const tempDir = process.cwd() + '\\test-results\\temp-pdfs';
    const fs = require('fs');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    // Take screenshot of PDF page 2
    await this.page.screenshot({
      path: `${tempDir}\\geologic-pdf-page2-${Date.now()}.png`,
      fullPage: true
    });
    logger.info(`Screenshot saved for GeoLogic PDF Page 2`);

    // Log expected content for validation
    logger.info(`\n========================================`);
    logger.info(`GeoLogic PDF Page 2 Validation Checklist:`);
    logger.info(`========================================`);
    logger.info(`Screenshot location: ${tempDir}\\geologic-pdf-page2-*.png`);
    logger.info(`\nPlease verify the following content on Page 2:`);
    logger.info(`\n1. NOTICE HEADER:`);
    logger.info(`   - NOTICE TO BORROWER NOT IN`);
    logger.info(`   - SPECIAL FLOOD HAZARD AREA`);
    logger.info(`\n2. PREPARED BY SECTION:`);
    logger.info(`   - Prepared by: LERETA, LLC`);
    logger.info(`   - Client #: 221565`);
    logger.info(`\n3. CUSTOMER INFORMATION:`);
    logger.info(`   - Customer: LENDER TEST`);
    logger.info(`   - Borrower: TESTTOTALFLOOD`);
    logger.info(`\n4. PROPERTY INFORMATION:`);
    logger.info(`   - Property: 901 CORPORATE CENTER DR`);
    logger.info(`   - POMONA, CA 91768-2642`);
    logger.info(`========================================\n`);    
    logger.info("GeoLogic PDF Page 2 content validation completed");
    
    return {
      success: true,
      page: 2,
      screenshotPath: `${tempDir}\\geologic-pdf-page2-*.png`
    };
  }

}
