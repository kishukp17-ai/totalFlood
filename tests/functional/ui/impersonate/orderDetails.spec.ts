import { Page } from "@playwright/test";
import homePage from "shared/ui/pages/floodVision/HomePage.actions.po";
import impersonatePage from "shared/ui/pages/impersonate/OrderDetails.actions.po";
import geoLogic from "shared/ui/pages/geoLogic/OrderCertificate.actions.po";
import { logger, TestScope } from "@lereta/test-automation-common";
import getTestData, { TestDataFeatures } from "shared/utils/testDataHandler";
import { leretaPlaywrightTest } from "@lereta/test-automation-framework";

const orderRequest = getTestData(TestDataFeatures.IMPERSONATE_SEARCH, "orderRequest");
leretaPlaywrightTest.use({
  runsOn: ["prod", "qa"],
  testScope: TestScope.API,
  owner: ["flood"],
  reportTo: [""],
  applicationUnderTest: "impersonate",
});

leretaPlaywrightTest.describe("suite", () => {
  let page: Page;
  let geoPage: geoLogic;
  let imPage: impersonatePage;
  logger.info("Test Execution is started in  - " + process.env.APP_ENVIRONMENT);

  leretaPlaywrightTest.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto(`${orderRequest.baseURL}`);
    const home = new homePage(page);
    await home.loginToTotalFlood(orderRequest.userName, orderRequest.password);
    logger.info(page.url());
    imPage = new impersonatePage(page);
    geoPage = new geoLogic(page);
    await page.waitForTimeout(3000);
    if (!(process.env.APP_ENVIRONMENT == "qa")) {
      await imPage.clickSystemMenu();
      await imPage.clickSystemMenuMain();
      await imPage.clickImpersonate();
      await imPage.enterImpersonateDetails(orderRequest.lenderID, orderRequest.floodLOB);
    }
  });

  leretaPlaywrightTest("1. Imp - Verify Submit Automatic Order Certificates for flood services", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickOrderCertificate();
    await geoPage.orderFormFill(
      orderRequest.lastName,
      orderRequest.house,
      orderRequest.street,
      orderRequest.city,
      orderRequest.zip1,
      orderRequest.zip2,
      orderRequest.serviceTypeCertifiLOL,
      orderRequest.loanTypePurchase
    );
    await geoPage.clickSubmitbtn();
    await geoPage.verifyPreviousPageDisplayed();
    await geoPage.verifyFloodCertificateHeaderDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("2. Imp - Verify View Or Print Certificates from Flood Services tab for Loan ID", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickViewOrPrinterCertificate();
    await geoPage.clickCheckBox("Loan_Number");
    await geoPage.enterSearchBox(orderRequest.loanID);
    await geoPage.clickSubmitSearchbtn();
    await geoPage.verifyviewOrPrintCertificateHeaderDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest("3. Imp - Verify View Or Print Certificates from Flood Services tab for Certificate Number", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickViewOrPrinterCertificate();
    await geoPage.clickCheckBox("Cert_No");
    await geoPage.enterSearchBox(orderRequest.certificateNo);
    await geoPage.clickSubmitSearchbtn();
    await geoPage.verifyviewOrPrintCertificateHeaderDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("4. Imp - Verify View Or Print Certificates from Flood Services tab for Zip Coder", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickViewOrPrinterCertificate();
    await geoPage.clickCheckBox("Zip");
    await geoPage.enterSearchBoxZip(orderRequest.zip1, orderRequest.zipOptional);
    await geoPage.clickSubmitSearchbtn();
    await geoPage.verifyviewOrPrintCertificateHeaderDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("5. Imp - Verify View Or Print Certificates from Flood Services tab for All Pending Orders", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickViewOrPrinterCertificate();
    await geoPage.clickCheckBoxOrders("AllPendingOrders");
    await geoPage.clickSubmitSearchForOrders();
    //await geoPage.VerifyviewOrPrintCertificateHeaderDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("6. Imp - Verify View Or Print Certificates from Flood Services tab for Last 5 days", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickViewOrPrinterCertificate();
    await geoPage.clickCheckBoxOrders("Last5");
    await geoPage.clickSubmitSearchForOrders();
    await geoPage.verifyviewOrPrintCertificateHeaderDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("7. Imp - Verify View Or Print Certificates from Flood Services tab for Last 10 days", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickViewOrPrinterCertificate();
    await geoPage.clickCheckBoxOrders("Last10");
    await geoPage.clickSubmitSearchForOrders();
    await geoPage.verifyviewOrPrintCertificateHeaderDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("8. Imp - Verify View Or Print Certificates from Flood Services tab for Last 30 days", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickViewOrPrinterCertificate();
    await geoPage.clickCheckBoxOrders("Last30");
    await geoPage.clickSubmitSearchForOrders();
    await geoPage.verifyviewOrPrintCertificateHeaderDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("9. Imp - Submit Email Customer Service Request", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await imPage.clickCustomerServiceRequestLoc();
    await geoPage.csrFormFill(orderRequest.csrName, orderRequest.csrCompany, orderRequest.csrPhone, orderRequest.csrFax, orderRequest.csrEmail, orderRequest.csrType);
    await geoPage.clickCSRSubmit();
    await geoPage.verifyCSRSuccessMessage();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("10. Imp - Verify User click on Flood POSITIVE Reports", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickReports();
    await geoPage.clickReportsGenerate(orderRequest.reportName, orderRequest.serviceType);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("11. Imp -Verify User click on Flood Volume Reports", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickReports();
    await geoPage.clickReportsGenerate(orderRequest.reportName2, orderRequest.serviceType);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("12. Imp - Verify User Transfer Cancellations ", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickTransferCancellations();
    await geoPage.clickTransferCancellationsFill(orderRequest.certificateNo, orderRequest.txtCertNoSeq);
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest("13. Imp - LoanType is Purchase - Verify Submit Automatic Order Certificates for flood services", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickOrderCertificate();
    await geoPage.orderFormFill(
      orderRequest.lastName,
      orderRequest.house,
      orderRequest.street,
      orderRequest.city,
      orderRequest.zip1,
      orderRequest.zip2,
      orderRequest.serviceTypeCertifiLOL,
      orderRequest.loanTypePurchase
    );
    await geoPage.clickSubmitbtn();
    await geoPage.verifyPreviousPageDisplayed();
    await geoPage.verifyFloodCertificateHeaderDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("14. Imp - LoanType is Refinance - Verify Submit Automatic Order Certificates for flood services", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickOrderCertificate();
    await geoPage.orderFormFill(
      orderRequest.lastName,
      orderRequest.house,
      orderRequest.street,
      orderRequest.city,
      orderRequest.zip1,
      orderRequest.zip2,
      orderRequest.serviceTypeCertifiLOL,
      orderRequest.loanTypeRefinance
    );
    await geoPage.clickSubmitbtn();
    await geoPage.verifyPreviousPageDisplayed();
    await geoPage.verifyFloodCertificateHeaderDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("15. Imp - LoanType is Second Mortgage - Verify Submit Automatic Order Certificates for flood services", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickOrderCertificate();
    await geoPage.orderFormFill(
      orderRequest.lastName,
      orderRequest.house,
      orderRequest.street,
      orderRequest.city,
      orderRequest.zip1,
      orderRequest.zip2,
      orderRequest.serviceTypeCertifiLOL,
      orderRequest.loanTypeSecondMortgage
    );
    await geoPage.clickSubmitbtn();
    await geoPage.verifyPreviousPageDisplayed();
    await geoPage.verifyFloodCertificateHeaderDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("16. Imp - LoanType is Concurrent Second - Verify Submit Automatic Order Certificates for flood services", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickOrderCertificate();
    await geoPage.orderFormFill(
      orderRequest.lastName,
      orderRequest.house,
      orderRequest.street,
      orderRequest.city,
      orderRequest.zip1,
      orderRequest.zip2,
      orderRequest.serviceTypeCertifiLOL,
      orderRequest.loanTypeConcurrentSecond
    );
    await geoPage.clickSubmitbtn();
    await geoPage.verifyPreviousPageDisplayed();
    await geoPage.verifyFloodCertificateHeaderDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("17. Imp - LoanType is HELOC - Verify Submit Automatic Order Certificates for flood services", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickOrderCertificate();
    await geoPage.orderFormFill(
      orderRequest.lastName,
      orderRequest.house,
      orderRequest.street,
      orderRequest.city,
      orderRequest.zip1,
      orderRequest.zip2,
      orderRequest.serviceTypeCertifiLOL,
      orderRequest.loanTypeHELOC
    );
    await geoPage.clickSubmitbtn();
    await geoPage.verifyPreviousPageDisplayed();
    await geoPage.verifyFloodCertificateHeaderDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest("18. Imp - LoanType is OTHER - Verify Submit Automatic Order Certificates for flood services", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickOrderCertificate();
    await geoPage.orderFormFill(
      orderRequest.lastName,
      orderRequest.house,
      orderRequest.street,
      orderRequest.city,
      orderRequest.zip1,
      orderRequest.zip2,
      orderRequest.serviceTypeCertifiLOL,
      orderRequest.loanTypeOTHER
    );
    await geoPage.clickSubmitbtn();
    await geoPage.verifyPreviousPageDisplayed();
    await geoPage.verifyFloodCertificateHeaderDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("19. Imp - Manual Incomplete - Verify Submit Automatic Order Certificates for flood services", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await geoPage.clickOrderCertificate();
    await geoPage.orderFormFill(
      orderRequest.lastName,
      "00000",
      "00000",
      orderRequest.city,
      "00000",
      orderRequest.zip2,
      orderRequest.serviceTypeCertifiLOL,
      orderRequest.loanTypeOTHER
    );
    await geoPage.clickSubmitbtn();
    await geoPage.verifyIncompleteStatus();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest.afterEach(async () => {
    if (page) {
      await page.close();
    }
    logger.close();
  });
});
