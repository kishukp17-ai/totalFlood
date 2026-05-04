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

  leretaPlaywrightTest("1. TotalFlood - Cancel LOL Certificate", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await order.clickSearchOnMainPage();
    await order.clickAdvancedSearch();
    await order.enterReferenceNumber(orderTestData.ReferenceNoSearchLOL);
    await order.clickSubmitButton();
    await order.clickReferenceNumber(orderTestData.ReferenceNoSearchLOL);
    await order.verifyCancelLolCertificateIsPresent();
    logger.info("STATUS: " + testInfo.status);
  });
});
