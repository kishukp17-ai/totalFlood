import { Page } from "@playwright/test";
import loginPage from "shared/ui/pages/totalFlood/LoginPage.actions.po";
import orderPage from "shared/ui/pages/totalFlood/OrderPage.actions.po";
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

  leretaPlaywrightTest("1. TotalFlood - Certificate No Search @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.clickSearchOnMainPage();
    await order.clickAdvancedSearch();
    await order.enterAdvcancedSearchForCertificateNo(orderTestData.certificateNO)
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("2. TotalFlood - Certificate No and Seq No Search @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.clickSearchOnMainPage();
    await order.clickAdvancedSearch();
    await order.enterAdvcancedSearchForCertificateNoandSeqNo(orderTestData.certificateNO,orderTestData.seqNO)
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("3. TotalFlood - Cancelled Status Certificate No and Seq No Search @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.clickSearchOnMainPage();
    await order.clickAdvancedSearch();
    await order.enterAdvcancedSearchForCertificateNoandSeqNo(orderTestData.certificateNO,orderTestData.canceledSeqNO)
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("4. TotalFlood - Search With Lower case for Loan ID", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.clickSearchOnMainPage();
    await order.clickAdvancedSearch();
    await order.advcancedSearchForLoanNO(orderTestData.searchLowerCaseLoan);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("5. TotalFlood - Search with Lower case for Additional ID", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.clickSearchOnMainPage();
    await order.clickAdvancedSearch();
    await order.advcancedSearchForAdditionalNO(orderTestData.searchLowerCaseAdditional);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("6. TotalFlood - Search with Customer Reference", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.clickSearchOnMainPage();
    await order.clickAdvancedSearch();
    await order.advcancedSearchForCustomerReference(orderTestData.searchLowerCaseCustomerReference);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("7. TotalFlood - Validate Contact Information @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.clickHelpMenu();
    await order.validateContactInformation();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("8. TotalFlood - Validate  Email Flood Customer Service @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.clickHelpMenu();
    await order.sendEmailCustomerInformation(orderTestData.email,orderTestData.lastName,orderTestData.firstName,orderTestData.companyName);
    logger.info("STATUS: " + testInfo.status);
  });
});
