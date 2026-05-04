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

  leretaPlaywrightTest.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    const login = new loginPage(page);
    await page.goto(`${orderTestData.baseURL}`);
    await login.loginToTotalFlood(orderTestData.userName, orderTestData.password);
    logger.info(page.url());
    order = new orderPage(page);
  });
  leretaPlaywrightTest("1. TotalFloodSearch - Place Order and Search with Certificate NO", async ({}, testInfo) => {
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
    await order.advcancedSearchForCertificateNO();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("2. TotalFloodSearch - Place Order and Search with Reference NO", async ({}, testInfo) => {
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
    await order.advcancedSearchForReferenceNO();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("3. TotalFloodSearch - Place Order and Search with Loan NO ", async ({}, testInfo) => {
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
    await order.advcancedSearchForLoanNO(orderTestData.LoanNo);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("4. TotalFloodSearch - Search All from Today @RegressionSuite", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.clickSearchOnMainPage();
    await order.clickAllFromTodaySearch();
    await order.validateOrderTableIsDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("5. TotalFloodSearch - Search All from Yesterday @RegressionSuite", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.clickSearchOnMainPage();
    await order.clickAllFromYesterdaySearch();
    await order.validateOrderTableIsDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("6. TotalFloodSearch - Search All from This week @RegressionSuite", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.clickSearchOnMainPage();
    await order.clickAllFromThisWeekSearch();
    await order.validateOrderTableIsDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("7. TotalFloodSearch - Search All from Last week @RegressionSuite", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.clickSearchOnMainPage();
    await order.clickAllFromLastWeekSearch();
    await order.validateOrderTableIsDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("8. TotalFloodSearch - Search All from This Month @RegressionSuite", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.clickSearchOnMainPage();
    await order.clickAllFromThisMonthSearch();
    await order.validateOrderTableIsDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("9. TotalFloodSearch - Search All from This Month  @RegressionSuite", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.clickSearchOnMainPage();
    await order.clickAllFromLastMonthSearch();
    await order.validateOrderTableIsDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("10. TotalFloodSearch - Advanced Search with multiple filters @RegressionSuite", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.clickSearchOnMainPage();
    await order.clickAdvancedSearch();
    await order.enterAllFieldsIntheInputs(orderTestData.reqName,orderTestData.State,orderTestData.client);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest.afterEach(async () => {
    if (page) {
      await page.close();
    }
    logger.close();
  });
});
