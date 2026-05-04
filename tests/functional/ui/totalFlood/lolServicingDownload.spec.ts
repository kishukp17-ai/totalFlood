import { Page, expect } from "@playwright/test";
import loginPage from "shared/ui/pages/totalFlood/LoginPage.actions.po";
import lolServicingDownloadPage from "shared/ui/pages/totalFlood/LolServicingDownloadPage.actions.po";
import { logger, TestScope } from "@lereta/test-automation-common";
import getTestData, { TestDataFeatures } from "shared/utils/testDataHandler";
import { leretaPlaywrightTest } from "@lereta/test-automation-framework";
import * as fs from "fs";

const orderTestData = getTestData(TestDataFeatures.TOTALFLOOD_SEARCH, "orderRequest");
const totalFloodUserName = orderTestData.lolServicingUserName ?? orderTestData.userName;
const totalFloodPassword = orderTestData.lolServicingPassword ?? orderTestData.password;

leretaPlaywrightTest.use({
  runsOn: [ "qa"],
  testScope: TestScope.API,
  owner: ["flood"],
  reportTo: [""],
  applicationUnderTest: "totalFlood",
});

leretaPlaywrightTest.describe("LOL Servicing user", () => {
  let page: Page;
  let lolServicing: lolServicingDownloadPage;

  leretaPlaywrightTest.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    const login = new loginPage(page);
    await page.goto(`${orderTestData.baseURL}`);
    await login.loginToTotalFlood(totalFloodUserName, totalFloodPassword);
    logger.info(page.url());
    lolServicing = new lolServicingDownloadPage(page);
  });

  leretaPlaywrightTest("Validate user can Download the files from totalflood using LOLServicing usertype", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);

    const headerValues = await lolServicing.getLolRevisionsHeaderValues();
    expect(headerValues.isVisible).toBeTruthy();
    expect(headerValues.title).toBe("LOL Revisions");
    expect(headerValues.fromToText).toMatch(/From\s*:\s*\d{2}\/\d{2}\/\d{4}\s*To\s*:\s*\d{2}\/\d{2}\/\d{4}/);
    expect(headerValues.clientCodeText).toMatch(/Client code:\s*212979/);

    const resultsTableValues = await lolServicing.getLolRevisionsResultsTableValues();
    expect(resultsTableValues.isVisible).toBeTruthy();
    expect(resultsTableValues.headers).toEqual([
      "New",
      "Date",
      "Client Code",
      "Cust Name",
      "Download Report",
      "Summary and Certificates",
      "Total Volume",
      "Downloaded (Yes/No)",
      "Initial Download By",
      "First Downloaded On",
    ]);
    expect(resultsTableValues.rowCount).toBeGreaterThan(0);

    const firstRowDownloadLinks = await lolServicing.getLolRevisionsFirstRowDownloadLinkTexts();
    expect(firstRowDownloadLinks.downloadReportText).toMatch(/\.xlsx$/i);
    expect(firstRowDownloadLinks.summaryAndCertificatesText).toMatch(/\.zip$/i);

    const downloadDir = `${process.cwd()}\\test-results\\downloads\\lol-servicing`;
    const downloadedItems = await lolServicing.downloadLolRevisionsFirstRowItems(downloadDir);

    expect(downloadedItems.downloadReport.fileName).toMatch(/\.xlsx$/i);
    expect(downloadedItems.summaryAndCertificates.fileName).toMatch(/\.zip$/i);
    expect(fs.existsSync(downloadedItems.downloadReport.filePath)).toBeTruthy();
    expect(fs.existsSync(downloadedItems.summaryAndCertificates.filePath)).toBeTruthy();

    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest.afterEach(async () => {
    if (page) {
      await page.close();
    }
    logger.close();
  });
});

leretaPlaywrightTest.describe("Non LOL Servicing user", () => {
  let page: Page;
  let lolServicing: lolServicingDownloadPage;

  leretaPlaywrightTest.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    const login = new loginPage(page);
    await page.goto(`${orderTestData.baseURL}`);
    await login.loginToTotalFlood(orderTestData.userName, orderTestData.password);
    logger.info(page.url());
    lolServicing = new lolServicingDownloadPage(page);
  });

  leretaPlaywrightTest("Validate user can not see the LOL Revision options when user type is not LOL Servicing", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);

    const lolMenuVisible = await lolServicing.isLolRevisionsMenuVisible();
    expect(lolMenuVisible).toBeFalsy();

    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest.afterEach(async () => {
    if (page) {
      await page.close();
    }
    logger.close();
  });
});
