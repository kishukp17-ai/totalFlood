import { Page } from "@playwright/test";
import loginPage from "shared/ui/pages/totalFlood/LoginPage.actions.po";
import orderPage from "shared/ui/pages/totalFlood/OrderPage.actions.po";
import { generateRandomNumberInRange } from "shared/utils/randomGenerator";
import { logger, TestScope } from "@lereta/test-automation-common";
import getTestData, { TestDataFeatures } from "shared/utils/testDataHandler";
import { leretaPlaywrightTest } from "@lereta/test-automation-framework";

const orderTestData = getTestData(TestDataFeatures.TOTALFLOOD_SEARCH, "orderRequest");
leretaPlaywrightTest.use({
  runsOn: ["prod", "qa"],
  testScope: TestScope.API,
  owner: ["flood"],
  reportTo: [""],
  applicationUnderTest: "totalFlood",
});
leretaPlaywrightTest.describe("suite", () => {
  let page: Page;
  let order: orderPage;
  logger.info("Test Execution is started in  - " + process.env.APP_ENVIRONMENT);
  leretaPlaywrightTest.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    const login = new loginPage(page);
    await page.goto(`${orderTestData.baseURL}`);
    await login.loginToTotalFlood(orderTestData.userName, orderTestData.password);
    logger.info(page.url());
    order = new orderPage(page);
  });
  leretaPlaywrightTest("1. TotalFlood - Total Flood Order Create for Basic @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkBasicRadioBtnChecked();
    await order.clickOnNextStepBtn();
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      orderTestData.Address,
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    await order.clickOnNextStepBtn();
    await order.clkOrderNowBtn();
    await order.verifyOrderStatus();
    await order.orderTypeTxt("Basic");
    await order.floodStatusTxt();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("2. TotalFlood - Total Flood Order Create for LOL", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkLOLRadioBtnChecked();
    await order.clickOnNextStepBtn();
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      orderTestData.Address,
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    await order.clickOnNextStepBtn();
    await order.clkOrderNowBtn();
    await order.verifyOrderStatus();
    await order.orderTypeTxt("LOL");
    await order.floodStatusTxt();
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest("3. TotalFlood - Add Additional Loan no for LOL  order ", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkLOLRadioBtnChecked();
    await order.clickOnNextStepBtn();
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      orderTestData.Address,
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = "Additional_Loan_no" + txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.clickOnNextStepBtn();
    await order.clkOrderNowBtn();
    await order.verifyOrderStatus();
    await order.verifyAdditionalLoanNoDisplayed(additionalLoanNo);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("4. TotalFlood - Add Additional Loan no for Basic  order ", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkBasicRadioBtnChecked();
    await order.clickOnNextStepBtn();
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      orderTestData.Address,
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = "Additional_Loan_no" + txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.clickOnNextStepBtn();
    await order.clkOrderNowBtn();
    await order.verifyOrderStatus();
    await order.verifyAdditionalLoanNoDisplayed(additionalLoanNo);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("5. TotalFlood - Loan Type is New Purchase for Basic  order ", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkBasicRadioBtnChecked();
    await order.clickOnNextStepBtn();
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      orderTestData.Address,
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = "Additional_Loan_no" + txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.selectDrpDownLoanType(orderTestData.TypeNewPurchase);
    await order.clickOnNextStepBtn();
    await order.clkOrderNowBtn();
    await order.verifyOrderStatus();
    await order.verifyAdditionalLoanNoDisplayed(additionalLoanNo);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("6. TotalFlood - Loan Type is Home Equity for Basic  order ", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkBasicRadioBtnChecked();
    await order.clickOnNextStepBtn();
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      orderTestData.Address,
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = "Additional_Loan_no" + txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.selectDrpDownLoanType(orderTestData.TypeHomeEquity);
    await order.clickOnNextStepBtn();
    await order.clkOrderNowBtn();
    await order.verifyOrderStatus();
    await order.verifyAdditionalLoanNoDisplayed(additionalLoanNo);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("7. TotalFlood - Loan Type is Refinance for Basic  order @RegressionSuite ", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkBasicRadioBtnChecked();
    await order.clickOnNextStepBtn();
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      orderTestData.Address,
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = "Additional_Loan_no" + txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.selectDrpDownLoanType(orderTestData.TypeRefinance);
    await order.clickOnNextStepBtn();
    await order.clkOrderNowBtn();
    await order.verifyOrderStatus();
    await order.verifyAdditionalLoanNoDisplayed(additionalLoanNo);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("8. TotalFlood - Loan Type is 2nd Mortgage for Basic  order ", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkBasicRadioBtnChecked();
    await order.clickOnNextStepBtn();
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      orderTestData.Address,
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = "Additional_Loan_no" + txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.selectDrpDownLoanType(orderTestData.Type2ndMortgage);
    await order.clickOnNextStepBtn();
    await order.clkOrderNowBtn();
    await order.verifyOrderStatus();
    await order.verifyAdditionalLoanNoDisplayed(additionalLoanNo);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("9. TotalFlood - Loan Type is Other for Basic  order @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkBasicRadioBtnChecked();
    await order.clickOnNextStepBtn();
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      orderTestData.Address,
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = "Additional_Loan_no" + txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.selectDrpDownLoanType(orderTestData.TypeOther);
    await order.clickOnNextStepBtn();
    await order.clkOrderNowBtn();
    await order.verifyOrderStatus();
    await order.verifyAdditionalLoanNoDisplayed(additionalLoanNo);
  });
  leretaPlaywrightTest("10. TotalFlood - Total Flood Order Create for Basic and upload valid Word document file", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkLOLRadioBtnChecked();
    await order.clickOnNextStepBtn();
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      "0000",
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    await order.clickOnNextStepBtn();
    await order.clickOnInValidAddressConfirmation();
    await order.clkOrderNowBtn();
    const path = "./shared/assets/test-file/payee/upload-file.docx";
    await order.clickOnUploadLegaDocument(path);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("11. TotalFlood - Total Flood Order Create for Basic and upload Invalid Excel file", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkLOLRadioBtnChecked();
    await order.clickOnNextStepBtn();
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      "0000",
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    await order.clickOnNextStepBtn();
    await order.clickOnInValidAddressConfirmation();
    await order.clkOrderNowBtn();
    const path = "./shared/assets/test-file/payee/upload-file.xlsx";
    await order.clickOnExcelFileUploadLegaDocument(path);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("12. TotalFlood - Total Flood Order Create for Basic and upload valid pdf file", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkLOLRadioBtnChecked();
    await order.clickOnNextStepBtn();
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      "0000",
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    await order.clickOnNextStepBtn();
    await order.clickOnInValidAddressConfirmation();
    await order.clkOrderNowBtn();
    const path = "./shared/assets/test-file/payee/test_pdf.pdf";
    await order.clickOnUploadLegaDocument(path);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("13. TotalFlood - Add Commit no for LOL  order  @RegressionSuite ", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkLOLRadioBtnChecked();
    await order.clickOnNextStepBtn();
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      orderTestData.Address,
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = "Additional_Loan_no" + txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.entercommitNo("Commit_no" + txt);
    await order.selectDrpDownLoanType(orderTestData.TypeRefinance);
    await order.clickOnNextStepBtn();
    await order.clkOrderNowBtn();
    await order.verifyOrderStatus();
    await order.verifyAdditionalLoanNoDisplayed(additionalLoanNo);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("14. TotalFlood - Add  Add Commit no for Basic  order @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkBasicRadioBtnChecked();
    await order.clickOnNextStepBtn();
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      orderTestData.Address,
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = "Additional_Loan_no" + txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.entercommitNo("Commit_no" + txt);
    await order.selectDrpDownLoanType(orderTestData.TypeRefinance);
    await order.clickOnNextStepBtn();
    await order.clkOrderNowBtn();
    await order.verifyOrderStatus();
    await order.verifyAdditionalLoanNoDisplayed(additionalLoanNo);
    logger.info("STATUS: " + testInfo.status);
  });
   leretaPlaywrightTest("15. TotalFlood - Add  Add Commit no for Basic  order and validate PDF @RegressionSuite  ", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkBasicRadioBtnChecked();
    await order.clickOnNextStepBtn();
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      orderTestData.Address,
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = "Additional_Loan_no" + txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.entercommitNo("Commit_no" + txt);
    await order.selectDrpDownLoanType(orderTestData.TypeRefinance);
    await order.clickOnNextStepBtn();
    await order.clkOrderNowBtn();
    await order.verifyOrderStatus();
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest("16. TotalFlood - Validate PDF Page 1 Details @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkBasicRadioBtnChecked();
    await order.clickOnNextStepBtn();
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      orderTestData.Address,
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = "Additional_Loan_no" + txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.entercommitNo("Commit_no" + txt);
    await order.selectDrpDownLoanType(orderTestData.TypeRefinance);
    await order.clickOnNextStepBtn();
    await order.clkOrderNowBtn();
    await order.verifyOrderStatus();
    
    // Click on certificate number link
    await order.clickCertificateNumber();
    
    // Click on View/Print Certificate PDF (opens in same tab)
    await order.clickViewPrintCertificatePdf();
    
    // Validate PDF Page 1
    const validationResult = await order.validatePdfPage1({
      companyName: "LERETA, LLC",
      companyAddress: "901 Corporate Center Dr, Pomona, CA 91768",
      serviceType: "Basic Request"
    });
    
    logger.info(`PDF Page 1 Validation Result: ${JSON.stringify(validationResult)}`);
    logger.info("✓ PDF Page 1 validated successfully!");
    
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest("17. TotalFlood - Validate PDF Page 2 Details @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkBasicRadioBtnChecked();
    await order.clickOnNextStepBtn();
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      orderTestData.Address,
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = "Additional_Loan_no" + txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.entercommitNo("Commit_no" + txt);
    await order.selectDrpDownLoanType(orderTestData.TypeRefinance);
    await order.clickOnNextStepBtn();
    await order.clkOrderNowBtn();
    await order.verifyOrderStatus();
    
    // Click on certificate number link
    await order.clickCertificateNumber();
    
    // Click on View/Print Certificate PDF (opens in same tab)
    await order.clickViewPrintCertificatePdf();
    
    // Validate PDF Page 2
    const validationResult = await order.validatePdfPage2({
      customerName: "FISERV- TEST",
      propertyAddress: "901 CORPORATE CENTER DR",
      propertyCity: "POMONA",
      propertyState: "CA",
      propertyZip: "91768-2642"
    });
    
    logger.info(`PDF Page 2 Validation Result: ${JSON.stringify(validationResult)}`);
    logger.info("✓ PDF Page 2 validated successfully!");
    
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest("18. TotalFlood - Validate PDF Page 3 Details @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkBasicRadioBtnChecked();
    await order.clickOnNextStepBtn();
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      orderTestData.Address,
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = "Additional_Loan_no" + txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.entercommitNo("Commit_no" + txt);
    await order.selectDrpDownLoanType(orderTestData.TypeRefinance);
    await order.clickOnNextStepBtn();
    await order.clkOrderNowBtn();
    await order.verifyOrderStatus();
    
    // Click on certificate number link
    await order.clickCertificateNumber();
    
    // Click on View/Print Certificate PDF (opens in same tab)
    await order.clickViewPrintCertificatePdf();
    
    // Validate PDF Page 3
    const validationResult = await order.validatePdfPage3({
      companyName: "LERETA, LLC",
      companyAddress: "901 Corporate Center Dr, Pomona, CA 91768",
      customerName: "FISERV-TEST",
      customerCity: "COVINA",
      customerState: "CA",
      customerZip: "91724",
      serviceType: "Basic Request"
    });
    
    logger.info(`PDF Page 3 Validation Result: ${JSON.stringify(validationResult)}`);
    logger.info("✓ PDF Page 3 validated successfully!");
    
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest("19. TotalFlood - Validate PDF Page 4 Details @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.chkBasicRadioBtnChecked();
    await order.clickOnNextStepBtn();
    await order.orderFormFill(
      orderTestData.lastName,
      orderTestData.firstName,
      orderTestData.email,
      orderTestData.Address,
      orderTestData.City,
      orderTestData.Zip,
      orderTestData.State,
      orderTestData.Country,
      orderTestData.client
    );
    const txt = "_" + generateRandomNumberInRange(100, 0);
    const additionalLoanNo = "Additional_Loan_no" + txt;
    await order.enterAdditionaLoanNo(orderTestData.LoanNo, additionalLoanNo);
    await order.entercommitNo("Commit_no" + txt);
    await order.selectDrpDownLoanType(orderTestData.TypeRefinance);
    await order.clickOnNextStepBtn();
    await order.clkOrderNowBtn();
    await order.verifyOrderStatus();
    
    // Click on certificate number link
    await order.clickCertificateNumber();
    
    // Click on View/Print Certificate PDF (opens in same tab)
    await order.clickViewPrintCertificatePdf();
    
    // Validate PDF Page 4
    const validationResult = await order.validatePdfPage4({
      customerName: "FISERV- TEST",
      propertyAddress: "901 CORPORATE CENTER DR",
      propertyCity: "POMONA",
      propertyState: "CA",
      propertyZip: "91768-2642"
    });
    
    logger.info(`PDF Page 4 Validation Result: ${JSON.stringify(validationResult)}`);
    logger.info("✓ PDF Page 4 validated successfully!");
    
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest.afterEach(async () => {
    if (page) {
      await page.close();
    }
    logger.close();
  });
});
