import { Page } from "@playwright/test";
import homePage from "shared/ui/pages/floodVision/HomePage.actions.po";
import FloodMars from "shared/ui/pages/floodMars/FloodMars.actions.po";
import getTestData, { TestDataFeatures } from "shared/utils/testDataHandler";
import { logger, TestScope } from "@lereta/test-automation-common";
import { leretaPlaywrightTest } from "@lereta/test-automation-framework";

const orderRequest = getTestData(TestDataFeatures.FLOODMARS_SEARCH, "orderRequest");

leretaPlaywrightTest.use({
  runsOn: ["prod", "qa"],
  testScope: TestScope.API,
  owner: ["flood"],
  reportTo: [""],
  applicationUnderTest: "floodMars",
});

leretaPlaywrightTest.describe("suite", () => {
  let page: Page;
  let floodMars: FloodMars;
  logger.info("Test Execution is started in  - " + process.env.APP_ENVIRONMENT);

  leretaPlaywrightTest.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto(`${orderRequest.baseURL}`);
    const home = new homePage(page);
    await home.loginToFloodMars(orderRequest.userName, orderRequest.password);
    logger.info(page.url());
    floodMars = new FloodMars(page);
  });

  leretaPlaywrightTest("1. FloodMars - Validate GeoOrder and Address verify", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);    
    logger.info(page.url());
    await floodMars.clickGeoOrder();
    await floodMars.fillGeoOrder(orderRequest.address, orderRequest.city, orderRequest.zipCpde);
    await floodMars.verifyGeoOrder();
  });
  leretaPlaywrightTest("2. FloodMars - Validate GeoOrder and Verify LatAndLng", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);    
    logger.info(page.url());
    await floodMars.clickGeoOrder();
    await floodMars.clickLatAndLngTab();
    await floodMars.fillLatLng(orderRequest.lat, orderRequest.lng);
    await floodMars.verifyOverlayIsDisplayed();
  });
  leretaPlaywrightTest("3. FloodMars - Click on Lerta Service and Click on Flood", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);    
    logger.info(page.url());
    await floodMars.clicklertaServices();
    await floodMars.clickFloodTab();
    await floodMars.clickLocationIcon();
    await floodMars.verifyFloodDetailsBasedOnLocationFlood();
  });
  leretaPlaywrightTest("4. FloodMars - Click on Lerta Service and Click on Assessor", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);    
    logger.info(page.url());
    await floodMars.clicklertaServices();
    await floodMars.clickAssessorTab();
    await floodMars.verifyNoHitIsDisplayed();
  });

  leretaPlaywrightTest("5. FloodMars - Click on Lerta Service and Click on Tax", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);    
    logger.info(page.url());
    await floodMars.clicklertaServices();
    await floodMars.clickfloodTaxTab();
    await floodMars.clickLocationIcon();
    await floodMars.verifyFloodDetailsBasedOnLocationTax();
  });

  leretaPlaywrightTest.afterEach(async () => {
    if (page) {
      await page.close();
    }
    logger.close();
  });
});
