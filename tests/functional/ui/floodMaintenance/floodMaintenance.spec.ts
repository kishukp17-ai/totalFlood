import { Page } from "@playwright/test";
import homePage from "shared/ui/pages/floodVision/HomePage.actions.po";
import FMLogic from "shared/ui/pages/floodMaintenance/FloodMaintenance.actions.po";
import getTestData, { TestDataFeatures } from "shared/utils/testDataHandler";
import { logger, TestScope } from "@lereta/test-automation-common";
import { leretaPlaywrightTest } from "@lereta/test-automation-framework";

const orderRequest = getTestData(TestDataFeatures.FLOODMAINTENANCE_SEARCH, "orderRequest");

leretaPlaywrightTest.use({
  runsOn: ["prod"],
  testScope: TestScope.API,
  owner: ["flood"],
  reportTo: [""],
  applicationUnderTest: "floodMaintenance",
});
leretaPlaywrightTest.describe("suite", () => {
  let page: Page;
  let fmPage: FMLogic;
  logger.info("Test Execution is started in  - " + process.env.APP_ENVIRONMENT);

  leretaPlaywrightTest.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto(`${orderRequest.baseURL}`);
    const home = new homePage(page);
    await home.loginToFloodMaintenance(orderRequest.userName, orderRequest.password);
    logger.info(page.url());
    fmPage = new FMLogic(page);
  });

  leretaPlaywrightTest("1. FloodMaintenance - Add/Edit/Delete Revision Cycle", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await fmPage.clickRevisionCycle();
    await fmPage.addRevisionCycle("Automation");
    await fmPage.editRevisionCycle("Automation");
    await fmPage.deleteRevisionCycle();
  });

  leretaPlaywrightTest("2. FloodMaintenance - Add/Edit/Delete Community Revision", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await fmPage.clickCommunityPanel();
    await fmPage.selectCommunityPanel(orderRequest.communityPanel);
    await fmPage.addCommunityRevision("Automation");
    await fmPage.deleteCommuniyRevision();
  });
  leretaPlaywrightTest("3. FloodMaintenance - Add/Edit/Delete Panel", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await fmPage.clickCommunityPanel();
    await fmPage.selectCommunityPanel(orderRequest.communityPanel);
    await fmPage.addCommunityPanel("Automation");
    await fmPage.editCommunityPanel("Automation");
    await fmPage.deleteCommuniyPanel();
  });
  leretaPlaywrightTest.afterEach(async () => {
    if (page) {
      await page.close();
    }
    logger.close();
  });
});
