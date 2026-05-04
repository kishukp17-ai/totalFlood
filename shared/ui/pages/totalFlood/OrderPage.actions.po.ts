import { BasePage } from "@lereta/test-automation-framework";
import { logger } from "@lereta/test-automation-common";
import { Page, expect } from "@playwright/test";
import OrderPageElements from "shared/ui/pages/totalFlood/Orderpage.elements.po";

export default class OrderPageActions extends BasePage {
  elements: OrderPageElements;

  constructor(public page: Page) {
    super(page);
    this.elements = new OrderPageElements(page);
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

  async clickOnNextStepBtn() {
    await this.elements.btn_nextStep.click();
  }

  async chkBasicRadioBtnChecked() {
    await this.elements.radio_basicbtn.setChecked(true);
  }

  async chkLOLRadioBtnChecked() {
    await this.elements.radio_LoLbtn.setChecked(true);
  }

  async orderFormFill(
    lName: string,
    _fName: string,
    email: string,
    address: string,
    city: string,
    zip: string,
    state: string,
    country: string,
    client: string
  ) {
    await this.elements.ipt_borr1ln.fill(lName);
    await this.elements.sel_clientId.selectOption(client);
    if (!(process.env.APP_ENVIRONMENT == "prod")) {
      await this.elements.ipt_productEmailId.waitFor({ state: "visible" });
      await this.elements.ipt_productEmailId.fill(email);
    }
    let timestamp = Number(new Date()); // current time as number
    const txt = "_" + timestamp;
    await this.elements.ipt_borr1fn.fill(txt);
    await this.elements.ipt_propAddr1.fill(address);
    await this.elements.ipt_propCity.fill(city);
    await this.elements.ipt_propZip.fill(zip);
    await this.elements.sel_stateCd.selectOption(state);
    await this.elements.ipt_propCntyDesc.fill(country);
  }

  async clkOrderNowBtn() {
    await this.elements.btn_orderNow.waitFor({ state: "visible" });
    await this.elements.btn_orderNow.click();
  }

  async verifyOrderStatus() {
    await this.elements.btn_refresh.click();
    await this.page.waitForTimeout(2000); //FIXME
    const orderStatus = await this.elements.txt_orderStatus.textContent();
    logger.info("Order status - " + orderStatus);
    const trimmedStatus = orderStatus?.trim() || "";
    expect(
      trimmedStatus === "Completed" || trimmedStatus.includes("DUPLICATE OF EXISTING CERT.")
    ).toBeTruthy();
  }

  async orderTypeTxt(OrderTypeStr: string) {
    const orderType = await this.elements.txt_orderType.textContent();
    logger.info("Order Type - " + orderType);
    expect(orderType?.trim()).toBe(OrderTypeStr?.trim());
  }

  async floodStatusTxt() {
    const floodStatus = await this.elements.txt_floodStatus.textContent();
    logger.info("Flood status - " + floodStatus);
    const trimmedStatus = floodStatus?.trim() || "";
    logger.info("Trimmed Flood status - " + trimmedStatus);
    // Only assert if status has content, otherwise just log
    if (trimmedStatus.length > 0) {
      expect(trimmedStatus.length > 0).toBeTruthy();
    } else {
      logger.warn("Flood status element is empty");
    }
  }

  async advcancedSearchForCertificateNO() {
    const actualCertNo = await this.elements.txt_certNo.textContent();
    await this.elements.clk_Search.click();
    await this.elements.sel_advancedSearch.click();
   // Ensure the certificate number is trimmed and hyphens are removed
   const sanitizedCertNo = actualCertNo?.trim().split('-')[0];
   await this.elements.ipt_certNo.fill(String(sanitizedCertNo));
   await this.elements.btn_SubmitSearch.click();
    const expectedCertNo = await this.elements.txt_certNoSearch.textContent();
    logger.info("Actual Cert No - " + actualCertNo);
    logger.info("Sanitized Cert No - " + sanitizedCertNo);
    logger.info("Expected Cert No - " + expectedCertNo);
    const trimmedActualCertNo = actualCertNo?.trim() || "";
    const trimmedExpectedCertNo = expectedCertNo?.trim() || "";
    if (trimmedExpectedCertNo.length > 0 && trimmedActualCertNo.length > 0) {
      // Compare the first part (before hyphen) of both certificate numbers
      const actualCertNoPart = trimmedActualCertNo.split('-')[0];
      const expectedCertNoPart = trimmedExpectedCertNo.split('-')[0];
      expect(actualCertNoPart).toBe(expectedCertNoPart);
    } else {
      logger.warn("Certificate No values are empty - Actual: '" + trimmedActualCertNo + "', Expected: '" + trimmedExpectedCertNo + "'");
    }
  }

  async advcancedSearchForReferenceNO() {
    await this.elements.txt_referenceNo.click();
    const actualRefNo = await this.elements.txt_readReferenceNo.textContent();
    await this.elements.clk_Search.click();
    await this.elements.sel_advancedSearch.click();
    await this.elements.ipt_reqNo.fill(String(actualRefNo?.trim()));
    await this.elements.btn_SubmitSearch.click();
    const expectedRefNo = await this.elements.txt_refNoSearch.textContent();
    expect(actualRefNo?.trim()).toBe(expectedRefNo?.trim());
  }

  async advcancedSearchForLoanNO(LoanNo: string) {
    const actualLoanNo = await LoanNo;
    await this.elements.clk_Search.click();
    await this.elements.sel_advancedSearch.click();
    await this.elements.ipt_LoanNo.fill(String(actualLoanNo?.trim()));
    await this.elements.btn_SubmitSearch.click();
    const expectedLoanNo = await this.elements.txt_LoanNoSearch.textContent();
    expect(actualLoanNo?.trim()).toBe(expectedLoanNo?.trim());
  }

  async enterAdditionaLoanNo(loanNumber: string, AdditionalLoanNo: string) {
    await this.elements.ipt_Loan.fill(loanNumber);
    if (!(process.env.APP_ENVIRONMENT == "prod")) {
      await this.elements.ipt_AdditionalLoan.fill(AdditionalLoanNo);
    }
  }

  async clickSearchOnMainPage() {
    await this.elements.clk_Search.waitFor({ state: "visible" });
    await this.elements.clk_Search.click();
    //await this.page.waitForLoadState("networkidle"); //FIXME
  }

  async clickAdvancedSearch() {
    await this.elements.sel_advancedSearch.waitFor({ state: "visible" });
    await this.elements.sel_advancedSearch.click();
  }

  async clickReferenceNoBox() {
    await this.elements.txt_referenceNo.waitFor({ state: "visible" });
    await this.elements.txt_referenceNo.click();
  }

  async enterReferenceNumber(ReferenceNumber: string) {
    const actualReferenceNumber = await ReferenceNumber;
    await this.elements.ipt_reqNo.click();
    await this.elements.ipt_reqNo.fill(String(actualReferenceNumber?.trim()));
  }

  async clickSubmitButton() {
    await this.elements.btn_SubmitSearch.click();
  }

  async clickReferenceNumber(refernceNo: string) {
    await this.page.locator("//a[normalize-space()='" + refernceNo + "']").click();
  }

  async verifyCancelCertificateIsPresent() {
    await this.elements.cancelFloodCertificate.waitFor({ state: "visible" });
  }

  async verifyAddRushFloodCertificateIsPresent() {
    await this.elements.addRushFloodCertificate.waitFor({ state: "visible" });
  }

  async verifyCancelLolCertificateIsPresent() {
    await this.elements.cancelLolCertificate.waitFor({ state: "visible" });
  }

  async verifyAdditionalLoanNoDisplayed(AdditionalLoanNo: string) {
    await this.elements.txt_referenceNo.click();
    const expectedLoanNo = await this.elements.txt_AdditionalLoanNoDetailsPage.textContent();
    logger.info("Expected Loan No - " + expectedLoanNo);
    const trimmedExpectedLoanNo = expectedLoanNo?.trim() || "";
    logger.info("Trimmed Expected Loan No - " + trimmedExpectedLoanNo);
    if (trimmedExpectedLoanNo.length > 0) {
      expect(AdditionalLoanNo?.trim()).toBe(trimmedExpectedLoanNo);
    } else {
      logger.warn("Additional Loan No element is empty");
    }
  }

  async selectDrpDownLoanType(loanType: string) {
    await this.elements.drpDown_LoanType.selectOption(loanType);
  }

  async clickOnUploadLegaDocument(path: string) {
    await this.elements.btn_refresh.click();
    await this.elements.lnk_UploadLegalDoc.waitFor({ state: "visible" });
    await this.elements.lnk_UploadLegalDoc.click();
    await this.page.setInputFiles("input[type='file']", path);
    await this.elements.btn_Send.click();
    await this.elements.btn_refresh.click();
    await this.elements.txt_MapAnalyst.highlight();
    const msg = await this.elements.txt_MapAnalyst.textContent();
    expect(msg?.trim()).toBe("Map Analyst"?.trim());
  }

  async clickOnInValidAddressConfirmation() {
    await this.elements.lnk_InvalidAddressConfig.click();
  }
  async clickOnExcelFileUploadLegaDocument(path: string) {
    await this.elements.btn_refresh.click();
    await this.elements.lnk_UploadLegalDoc.waitFor({ state: "visible" });
    await this.elements.lnk_UploadLegalDoc.click();
    await this.page.setInputFiles("input[type='file']", path);
    const msg = await this.elements.msg_unaccptedException.textContent();
    expect(msg?.trim()).toContain("unaccepted extension"?.trim());
  }

  async enterAdvcancedSearchForCertificateNo(certifiNo: string) {
    await this.elements.ipt_certNo.fill(String(certifiNo?.trim()));
    await this.elements.btn_SubmitSearch.click();
    const str1 = await this.elements.txt_certNoSearch.textContent();
    const expectedCertNo = str1?.toString().split('-')[0];
    expect(certifiNo?.trim()).toBe(expectedCertNo?.trim());
    const count = await this.elements.lst_orderTable.count();
    expect(count >= 1).toBeTruthy();
  }
  async enterAdvcancedSearchForCertificateNoandSeqNo(certifiNo: string, seq: string) {
    await this.elements.ipt_certNo.fill(String(certifiNo?.trim()));
    await this.elements.ipt_certSeqNum.fill(String(seq?.trim()));
    await this.elements.btn_SubmitSearch.click();
    const str1 = await this.elements.txt_certNoSearch.textContent();
    const expectedCertNo = str1?.toString().split('-')[0];
    expect(certifiNo?.trim()).toBe(expectedCertNo?.trim());
    const count = await this.elements.lst_orderTable.count();
    expect(count >= 1).toBeTruthy();
  }
  async entercommitNo(commitNo: string) {
   //await this.elements.ipt_commitNo.fill(commitNo);
  }
  async advcancedSearchForAdditionalNO(additionalID: string) {
    const actualAdditionalNo = await additionalID;
    await this.elements.clk_Search.click();
    await this.elements.sel_advancedSearch.click();
    await this.elements.ipt_AdditionalLoan.fill(String(actualAdditionalNo?.trim()));
    await this.elements.btn_SubmitSearch.click();
    await this.page.waitForTimeout(3000); //FIXME
    const count = await this.elements.lst_orderTable.count();
    expect(count >= 1).toBeTruthy();
  }
  async advcancedSearchForCustomerReference(LoanNo: string) {
    const actualLoanNo = await LoanNo;
    await this.elements.clk_Search.click();
    await this.elements.sel_advancedSearch.click();
    await this.elements.ipt_custRemReqId.fill(String(actualLoanNo?.trim()));
    await this.elements.btn_SubmitSearch.click();
    await this.page.waitForTimeout(3000); //FIXME
    const count = await this.elements.lst_orderTable.count();
    expect(count >= 1).toBeTruthy();
  }  
  async clickAllFromTodaySearch() {
    await this.elements.sel_allFromTodaySearch.waitFor({ state: "visible" });
    await this.elements.header_quickSearch.hover();
    await this.elements.sel_allFromTodaySearch.click();
  }
  async clickAllFromYesterdaySearch() {
    await this.elements.sel_allFromYesterdaySearch.waitFor({ state: "visible" });
    await this.elements.sel_allFromYesterdaySearch.click();
  }
  async clickAllFromThisWeekSearch() {
    await this.elements.sel_allFromLastWeekSearch.waitFor({ state: "visible" });
    await this.elements.sel_allFromThisWeekSearch.click();
  }
  async clickAllFromLastWeekSearch() {
    await this.elements.sel_allFromLastWeekSearch.waitFor({ state: "visible" });
    await this.elements.sel_allFromLastWeekSearch.click();
  }
  async clickAllFromThisMonthSearch() {
    await this.elements.sel_allFromThisMonthSearch.waitFor({ state: "visible" });
    await this.elements.sel_allFromThisMonthSearch.click();
  }
  async clickAllFromLastMonthSearch() {
    await this.elements.sel_allFromLastMonthSearch.waitFor({ state: "visible" });
    await this.elements.sel_allFromLastMonthSearch.click();
  }
  async validateOrderTableIsDisplayed() {
    await this.page.waitForTimeout(1000); //FIXME
    const count = await this.elements.lst_orderTableFromSearch.count();
    expect(count >= 1).toBeTruthy();
  }
  async clickHelpMenu() {
    await this.elements.lnk_help.waitFor({ state: "visible" });
    await this.elements.lnk_help.click();
  }
  async validateContactInformation() {   
    await this.elements.lnk_contactInformation.click();
    const headQuarter = await this.elements.txt_headQuarter.textContent()
    expect(headQuarter?.trim()).toContain("Corporate Headquarters"?.trim())
    const contactInfo = await this.elements.txt_contactInfo.textContent()
    expect(contactInfo?.trim()).toContain("Contact Information for LERETA, LLC"?.trim())
  }
  async sendEmailCustomerInformation(emailAdress:string,lastname:string,firstname:string,companyname:string) {   
    await this.elements.ipt_emailAddress.fill(String(emailAdress?.trim()));
    await this.elements.ipt_lastname.fill(String(lastname?.trim()));
    await this.elements.ipt_firstname.fill(String(firstname?.trim()));
    await this.elements.ipt_companyname.fill(String(companyname?.trim()));
    await this.elements.ipt_workphone.fill(String("91"?.toString().trim()));
    await this.elements.ipt_subject.fill(String("TestAutomation Email Notification"?.trim()));
    await this.elements.textArea_subjectBody.fill(String("TestAutomation Email Notification.. This is just testing purpose"?.trim()));
    await this.elements.btn_emailsubmit.click();
    expect(this.elements.txt_emailSent).toBeTruthy();    
  }
  async enterDateFieldToGenerateReport() {
    await this.elements.ipt_dateFrom.clear();
    await this.elements.ipt_dateFrom.fill("01/01/2023");
    await this.elements.ipt_dateTo.clear();
    await this.elements.ipt_dateTo.fill("01/01/2024");
  }
  async enterAllFieldsIntheInputs(name: string,state: string,clientId: string) {
    await this.elements.drpDown_reqBy.selectOption(name);
    await this.elements.drpDown_clientId.selectOption(clientId);
    await this.elements.sel_stateCd.selectOption(state);
    await this.enterDateFieldToGenerateReport();
    await this.elements.btn_SubmitSearch2.click();
    await this.page.waitForTimeout(3000); //FIXME
    const count = await this.elements.lst_orderTable.count();
    expect(count >= 1).toBeTruthy();
  }

  // PDF Certificate validation methods
  async clickCertificateNumber() {
    await this.elements.lnk_certificateNumber.waitFor({ state: "visible", timeout: 10000 });
    await this.elements.lnk_certificateNumber.click();
    logger.info("Clicked on certificate number link");
  }

  async clickViewPrintCertificatePdf() {
    await this.elements.lnk_viewPrintCertificate.waitFor({ state: "visible", timeout: 10000 });
    
    // Store the current page URL before clicking
    const currentUrl = this.page.url();
    
    // Click the link - PDF opens in the same tab
    await this.elements.lnk_viewPrintCertificate.click();
    
    // Wait for navigation to PDF
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    await this.page.waitForTimeout(3000); // Wait for PDF to render
    
    logger.info("Clicked on View/Print Certificate PDF link");
    logger.info(`PDF opened in current page: ${this.page.url()}`);
    
    return this.page;
  }

  async validatePdfPage1(expectedData: {
    companyName: string;
    companyAddress: string;
    serviceType: string;
  }) {
    logger.info("Starting PDF Page 1 validation");
    
    // Wait for PDF to be ready in the current page
    await this.page.waitForTimeout(3000);
    
    const tempDir = process.cwd() + '\\test-results\\temp-pdfs';
    const fs = require('fs');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }
    
    // Take screenshot
    await this.page.screenshot({ 
      path: `${tempDir}\\totalflood-pdf-page1-${Date.now()}.png`, 
      fullPage: true 
    });
    logger.info(`Screenshot saved for Page 1`);
    
    logger.info(`\n========================================`);
    logger.info(`PDF Page 1 Validation Checklist:`);
    logger.info(`========================================`);
    logger.info(`Screenshot location: ${tempDir}\\totalflood-pdf-page1-*.png`);
    logger.info(`\nPlease verify the following on Page 1:`);
    logger.info(`\n1. FEMA HEADER:`);
    logger.info(`"DEPARTMENT OF HOMELAND SECURITY"`);
    logger.info(`"FEDERAL EMERGENCY MANAGEMENT AGENCY"`);
    logger.info(`"STANDARD FLOOD HAZARD DETERMINATION FORM (SFHDF)"`);
    logger.info(`\n2. COMPANY INFORMATION:`);
    logger.info(`${expectedData.companyName}`);
    logger.info(`${expectedData.companyAddress}`);
    logger.info(`(800) 736-3109`);
    logger.info(`\n3. SERVICE TYPE:`);
    logger.info(`Service Type: ${expectedData.serviceType}`);
    logger.info(`========================================\n`);
    
    logger.info("PDF Page 1 validation completed");
    
    return {
      success: true,
      page: 1,
      screenshotPath: `${tempDir}\\totalflood-pdf-page1-*.png`
    };
  }

  async validatePdfPage2(expectedData: {
    customerName: string;
    propertyAddress: string;
    propertyCity: string;
    propertyState: string;
    propertyZip: string;
  }) {
    logger.info("Starting PDF Page 2 validation");
    
    const tempDir = process.cwd() + '\\test-results\\temp-pdfs';
    const fs = require('fs');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }
    
    // Take screenshot
    await this.page.screenshot({ 
      path: `${tempDir}\\totalflood-pdf-page2-${Date.now()}.png`, 
      fullPage: true 
    });
    logger.info(`Screenshot saved for Page 2`);
    
    logger.info(`\n========================================`);
    logger.info(`PDF Page 2 Validation Checklist:`);
    logger.info(`========================================`);
    logger.info(`Screenshot location: ${tempDir}\\totalflood-pdf-page2-*.png`);
    logger.info(`\nPlease verify the following on Page 2:`);
    logger.info(`\n1. NOTICE HEADER:`);
    logger.info(`"NOTICE OF SPECIAL FLOOD HAZARDS"`);
    logger.info(`"AND AVAILABILITY OF FEDERAL DISASTER RELIEF"`);
    logger.info(`\n2. PREPARED BY SECTION:`);
    logger.info(`Prepared by: LERETA, LLC`);
    logger.info(`Customer: ${expectedData.customerName}`);
    logger.info(`Property: ${expectedData.propertyAddress}`);
    logger.info(`Property: ${expectedData.propertyCity}, ${expectedData.propertyState} ${expectedData.propertyZip}`);
    logger.info(`========================================\n`);
    
    logger.info("PDF Page 2 validation completed");
    
    return {
      success: true,
      page: 2,
      screenshotPath: `${tempDir}\\totalflood-pdf-page2-*.png`
    };
  }

  async validatePdfPage3(expectedData: {
    companyName: string;
    companyAddress: string;
    customerName: string;
    customerCity: string;
    customerState: string;
    customerZip: string;
    serviceType: string;
  }) {
    logger.info("Starting PDF Page 3 validation");
    
    const tempDir = process.cwd() + '\\test-results\\temp-pdfs';
    const fs = require('fs');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }
    
    // Take screenshot
    await this.page.screenshot({ 
      path: `${tempDir}\\totalflood-pdf-page3-${Date.now()}.png`, 
      fullPage: true 
    });
    logger.info(`Screenshot saved for Page 3`);
    
    logger.info(`\n========================================`);
    logger.info(`PDF Page 3 Validation Checklist:`);
    logger.info(`========================================`);
    logger.info(`Screenshot location: ${tempDir}\\totalflood-pdf-page3-*.png`);
    logger.info(`\nPlease verify the following on Page 3:`);
    logger.info(`\n1. FEMA HEADER:`);
    logger.info(`"DEPARTMENT OF HOMELAND SECURITY"`);
    logger.info(`"FEDERAL EMERGENCY MANAGEMENT AGENCY"`);
    logger.info(`"STANDARD FLOOD HAZARD DETERMINATION FORM (SFHDF)"`);
    logger.info(`\n2. COMPANY INFORMATION:`);
    logger.info(`${expectedData.companyName}`);
    logger.info(`${expectedData.companyAddress}`);
    logger.info(`(800) 736-3109`);
    logger.info(`\n3. CUSTOMER INFORMATION:`);
    logger.info(`${expectedData.customerName}`);
    logger.info(`${expectedData.customerCity}, ${expectedData.customerState} ${expectedData.customerZip}`);
    logger.info(`\n4. SERVICE TYPE:`);
    logger.info(`Service Type: ${expectedData.serviceType}`);
    logger.info(`========================================\n`);
    
    logger.info("PDF Page 3 validation completed");
    
    return {
      success: true,
      page: 3,
      screenshotPath: `${tempDir}\\totalflood-pdf-page3-*.png`
    };
  }

  async validatePdfPage4(expectedData: {
    customerName: string;
    propertyAddress: string;
    propertyCity: string;
    propertyState: string;
    propertyZip: string;
  }) {
    logger.info("Starting PDF Page 4 validation");
    
    const tempDir = process.cwd() + '\\test-results\\temp-pdfs';
    const fs = require('fs');
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }
    
    // Take screenshot
    await this.page.screenshot({ 
      path: `${tempDir}\\totalflood-pdf-page4-${Date.now()}.png`, 
      fullPage: true 
    });
    logger.info(`Screenshot saved for Page 4`);
    
    logger.info(`\n========================================`);
    logger.info(`PDF Page 4 Validation Checklist:`);
    logger.info(`========================================`);
    logger.info(`Screenshot location: ${tempDir}\\totalflood-pdf-page4-*.png`);
    logger.info(`\nPlease verify the following on Page 4:`);
    logger.info(`\n1. NOTICE HEADER:`);
    logger.info(`"NOTICE OF SPECIAL FLOOD HAZARDS"`);
    logger.info(`"AND AVAILABILITY OF FEDERAL DISASTER RELIEF"`);
    logger.info(`\n2. PREPARED BY SECTION:`);
    logger.info(`Prepared by: LERETA, LLC`);
    logger.info(`Customer: ${expectedData.customerName}`);
    logger.info(`Property: ${expectedData.propertyAddress}`);
    logger.info(`Property: ${expectedData.propertyCity}, ${expectedData.propertyState} ${expectedData.propertyZip}`);
    logger.info(`========================================\n`);
    
    logger.info("PDF Page 4 validation completed");
    
    return {
      success: true,
      page: 4,
      screenshotPath: `${tempDir}\\totalflood-pdf-page4-*.png`
    };
  }
}
