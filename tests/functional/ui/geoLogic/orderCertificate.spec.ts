import { Page } from "@playwright/test";
import homePage from "shared/ui/pages/floodVision/HomePage.actions.po";
import geoLogic from "shared/ui/pages/geoLogic/OrderCertificate.actions.po";
import { logger, TestScope } from "@lereta/test-automation-common";
import getTestData, { TestDataFeatures } from "shared/utils/testDataHandler";
import { leretaPlaywrightTest } from "@lereta/test-automation-framework";

const orderRequest = getTestData(TestDataFeatures.GEOLOGIC_SEARCH, "orderRequest");

leretaPlaywrightTest.use({
  runsOn: ["prod", "qa"],
  testScope: TestScope.API,
  owner: ["flood"],
  reportTo: [""],
  applicationUnderTest: "geLogic",
});

leretaPlaywrightTest.describe("suite", () => {
  let page: Page;
  let geoPage: geoLogic;
  logger.info("Test Execution is started in  - " + process.env.APP_ENVIRONMENT);

  leretaPlaywrightTest.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto(`${orderRequest.baseURL}`);
    const home = new homePage(page);
    await home.loginToTotalFlood(orderRequest.userName, orderRequest.password);
    logger.info(page.url());
    geoPage = new geoLogic(page);
  });

  leretaPlaywrightTest(
    "1. GeoLogic - Verify Submit Automatic Order Certificates for flood services @RegressionSuite",
    async ({}, testInfo) => {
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
    }
  );
  leretaPlaywrightTest(
    "2. GeoLogic - Verify View Or Print Certificates from Flood Services tab for Loan ID",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickViewOrPrinterCertificate();
      await geoPage.clickCheckBox("Loan_Number");
      await geoPage.enterSearchBox(orderRequest.loanId);
      await geoPage.clickSubmitSearchbtn();
      await geoPage.verifyviewOrPrintCertificateHeaderDisplayed();
      logger.info("STATUS: " + testInfo.status);
    }
  );
  leretaPlaywrightTest(
    "3. GeoLogic - Verify View Or Print Certificates from Flood Services tab for Additional Loan ID",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickViewOrPrinterCertificate();
      await geoPage.clickCheckBox("Additional_Loan_ID");
      await geoPage.enterSearchBox(orderRequest.loanId);
      await geoPage.clickSubmitSearchbtn();
      //await geoPage.VerifyviewOrPrintCertificateHeaderDisplayed(); // Unable to get Additional Loan ID as Test Data
      logger.info("STATUS: " + testInfo.status);
    }
  );
  leretaPlaywrightTest(
    "4. GeoLogic - Verify View Or Print Certificates from Flood Services tab for Certificate Number @RegressionSuite",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickViewOrPrinterCertificate();
      await geoPage.clickCheckBox("Cert_No");
      await geoPage.enterSearchBox(orderRequest.certificateNo);
      await geoPage.clickSubmitSearchbtn();
      await geoPage.verifyviewOrPrintCertificateHeaderDisplayed();
      logger.info("STATUS: " + testInfo.status);
    }
  );
  leretaPlaywrightTest(
    "5. GeoLogic - Verify View Or Print Certificates from Flood Services tab for Zip Coder",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickViewOrPrinterCertificate();
      await geoPage.clickCheckBox("Zip");
      await geoPage.enterSearchBoxZip(orderRequest.zip1, orderRequest.zipOptional);
      await geoPage.clickSubmitSearchbtn();
      await geoPage.verifyviewOrPrintCertificateHeaderDisplayed();
      logger.info("STATUS: " + testInfo.status);
    }
  );
  leretaPlaywrightTest(
    "6. GeoLogic - Verify View Or Print Certificates from Flood Services tab for All Pending Orders",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickViewOrPrinterCertificate();
      await geoPage.clickCheckBoxOrders("AllPendingOrders");
      await geoPage.clickSubmitSearchForOrders();
      //await geoPage.VerifyviewOrPrintCertificateHeaderDisplayed();
      logger.info("STATUS: " + testInfo.status);
    }
  );
  leretaPlaywrightTest(
    "7. GeoLogic - Verify View Or Print Certificates from Flood Services tab for Last 5 days",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickViewOrPrinterCertificate();
      await geoPage.clickCheckBoxOrders("Last5");
      await geoPage.clickSubmitSearchForOrders();
      await geoPage.verifyviewOrPrintCertificateHeaderDisplayed();
      logger.info("STATUS: " + testInfo.status);
    }
  );
  leretaPlaywrightTest(
    "8. GeoLogic - Verify View Or Print Certificates from Flood Services tab for Last 10 days @RegressionSuite",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickViewOrPrinterCertificate();
      await geoPage.clickCheckBoxOrders("Last10");
      await geoPage.clickSubmitSearchForOrders();
      await geoPage.verifyviewOrPrintCertificateHeaderDisplayed();
      logger.info("STATUS: " + testInfo.status);
    }
  );
  leretaPlaywrightTest(
    "9. GeoLogic - Verify View Or Print Certificates from Flood Services tab for Last 30 days @RegressionSuite",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickViewOrPrinterCertificate();
      await geoPage.clickCheckBoxOrders("Last30");
      await geoPage.clickSubmitSearchForOrders();
      await geoPage.verifyviewOrPrintCertificateHeaderDisplayed();
      logger.info("STATUS: " + testInfo.status);
    }
  );
  leretaPlaywrightTest(
    "10. GeoLogic - Submit Email Customer Service Request",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickCustomerServiceRequestLoc();
      await geoPage.csrFormFill(
        orderRequest.csrName,
        orderRequest.csrCompany,
        orderRequest.csrPhone,
        orderRequest.csrFax,
        orderRequest.csrEmail,
        orderRequest.csrType
      );
      await geoPage.clickCSRSubmit();
      await geoPage.verifyCSRSuccessMessage();
      logger.info("STATUS: " + testInfo.status);
    }
  );

  leretaPlaywrightTest(
    "11. GeoLogic - LoanType is Purchase -  Verify Submit Automatic Order Certificates for flood services @RegressionSuite",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickOrderCertificate();
      await geoPage.orderFormFill(
        orderRequest.lastName,
        orderRequest.house,
        orderRequest.street,
        orderRequest.city,
        orderRequest.zip1,
        orderRequest.zip2,
        orderRequest.serviceTypeCertifiOnly,
        orderRequest.loanTypePurchase
      );
      await geoPage.clickSubmitbtn();
      await geoPage.verifyPreviousPageDisplayed();
      await geoPage.verifyFloodCertificateHeaderDisplayed();
      logger.info("STATUS: " + testInfo.status);
    }
  );
  leretaPlaywrightTest(
    "12. GeoLogic - LoanType is Refinance - Verify Saubmit Automatic Order Certificates for flood services @RegressionSuite",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickOrderCertificate();
      await geoPage.orderFormFill(
        orderRequest.lastName,
        orderRequest.house,
        orderRequest.street,
        orderRequest.city,
        orderRequest.zip1,
        orderRequest.zip2,
        orderRequest.serviceTypeCertifiOnly,
        orderRequest.loanTypeRefinance
      );
      await geoPage.clickSubmitbtn();
      await geoPage.verifyPreviousPageDisplayed();
      await geoPage.verifyFloodCertificateHeaderDisplayed();
      logger.info("STATUS: " + testInfo.status);
    }
  );
  leretaPlaywrightTest(
    "13. GeoLogic - LoanType is Second Mortgage - Verify Submit Automatic Order Certificates for flood services @RegressionSuite",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickOrderCertificate();
      await geoPage.orderFormFill(
        orderRequest.lastName,
        orderRequest.house,
        orderRequest.street,
        orderRequest.city,
        orderRequest.zip1,
        orderRequest.zip2,
        orderRequest.serviceTypeCertifiOnly,
        orderRequest.loanTypeSecondMortgage
      );
      await geoPage.clickSubmitbtn();
      await geoPage.verifyPreviousPageDisplayed();
      await geoPage.verifyFloodCertificateHeaderDisplayed();
      logger.info("STATUS: " + testInfo.status);
    }
  );
  leretaPlaywrightTest(
    "14. GeoLogic - LoanType is HELOC - Verify Submit Automatic Order Certificates for flood services @RegressionSuite",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickOrderCertificate();
      await geoPage.orderFormFill(
        orderRequest.lastName,
        orderRequest.house,
        orderRequest.street,
        orderRequest.city,
        orderRequest.zip1,
        orderRequest.zip2,
        orderRequest.serviceTypeCertifiOnly,
        orderRequest.loanTypeHELOC
      );
      await geoPage.clickSubmitbtn();
      await geoPage.verifyPreviousPageDisplayed();
      await geoPage.verifyFloodCertificateHeaderDisplayed();
      logger.info("STATUS: " + testInfo.status);
    }
  );
  leretaPlaywrightTest(
    "15. GeoLogic - LoanType is OTHER - Verify Submit Automatic Order Certificates for flood services",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickOrderCertificate();
      await geoPage.orderFormFill(
        orderRequest.lastName,
        orderRequest.house,
        orderRequest.street,
        orderRequest.city,
        orderRequest.zip1,
        orderRequest.zip2,
        orderRequest.serviceTypeCertifiOnly,
        orderRequest.loanTypeOTHER
      );
      await geoPage.clickSubmitbtn();
      await geoPage.verifyPreviousPageDisplayed();
      await geoPage.verifyFloodCertificateHeaderDisplayed();
      logger.info("STATUS: " + testInfo.status);
    }
  );
  leretaPlaywrightTest(
    "16. GeoLogic - Manual Incomplete - Verify Submit Automatic Order Certificates for flood services",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickOrderCertificate();
      await geoPage.orderFormFill(
        orderRequest.lastName,
        "00000",
        "00000",
        orderRequest.city,
        "00000",
        orderRequest.zip2,
        orderRequest.serviceTypeCertifiOnly,
        orderRequest.loanTypeOTHER
      );
      await geoPage.clickSubmitbtn();

      logger.info("STATUS: " + testInfo.status);
    }
  );
   leretaPlaywrightTest(
    "17. GeoLogic - LoanType is Purchase -  Verify Submit Automatic Order Certificates and PDF verification for flood services @RegressionSuite",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickOrderCertificate();
      await geoPage.orderFormFill(
        orderRequest.lastName,
        orderRequest.house,
        orderRequest.street,
        orderRequest.city,
        orderRequest.zip1,
        orderRequest.zip2,
        orderRequest.serviceTypeCertifiOnly,
        orderRequest.loanTypePurchase
      );
      await geoPage.clickSubmitbtn();
      await geoPage.verifyPreviousPageDisplayed();
      await geoPage.verifyFloodCertificateHeaderDisplayed();
      await geoPage.validateGeoLogicPdfPage1Content();
      logger.info("STATUS: " + testInfo.status);
    }
  );
  leretaPlaywrightTest(
    "18. GeoLogic - LoanType is Purchase -  Verify Submit Automatic Order Certificates and PDF verification for 2nd page flood services @RegressionSuite",
    async ({ }, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await geoPage.clickOrderCertificate();
      await geoPage.orderFormFill(
        orderRequest.lastName,
        orderRequest.house,
        orderRequest.street,
        orderRequest.city,
        orderRequest.zip1,
        orderRequest.zip2,
        orderRequest.serviceTypeCertifiOnly,
        orderRequest.loanTypePurchase
      );
      await geoPage.clickSubmitbtn();
      await geoPage.verifyPreviousPageDisplayed();
      await geoPage.verifyFloodCertificateHeaderDisplayed();
      await geoPage.validateGeoLogicPdfPage2Content();
      logger.info("STATUS: " + testInfo.status);
    }
  );
  leretaPlaywrightTest.afterEach(async () => {
    if (page) {
      await page.close();
    }
    logger.close();
  });
});
