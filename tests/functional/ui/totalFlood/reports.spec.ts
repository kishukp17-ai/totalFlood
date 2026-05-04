import { Page, expect } from "@playwright/test";
import loginPage from "shared/ui/pages/totalFlood/LoginPage.actions.po";
import ReportsPage from "shared/ui/pages/totalFlood/ReportsPage.actions.po";
import ReportsPageEle from "shared/ui/pages/totalFlood/ReportsPage.elements.po";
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
  let report: ReportsPage;
  let reportEle: ReportsPageEle;

  leretaPlaywrightTest.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    const login = new loginPage(page);
    await page.goto(`${orderTestData.baseURL}`);
    await login.loginToTotalFlood(orderTestData.userName, orderTestData.password);
    logger.info(page.url());
    report = new ReportsPage(page);
    reportEle = new ReportsPageEle(page);
  });

  leretaPlaywrightTest("1. TotalFloodReport - Verify Volume Reports @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await report.verifyVolumeReports();
    const actualMsg = "Volume Report";
    await expect(reportEle.txt_volumereports).toContainText(actualMsg.trim());
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("2. TotalFloodReport - Verify Flood Status Report @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await report.verifyFloodStatusReports();
    const actualMsg = "Flood Status Report";
    await expect(reportEle.txt_floodStatusReports).toContainText(actualMsg.trim());
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("3. TotalFloodReport - Verify Automation Report @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await report.verifyAutomationReports();
    const actualMsg = "Automation Report";
    await expect(reportEle.txt_automationReports).toContainText(actualMsg.trim());
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("4. TotalFloodReport - Verify Flood Positive Report @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await report.verifyFloodPositiveReports();
    const actualMsg = "Flood Positive Report";
    await expect(reportEle.txt_floodPositiveReports).toContainText(actualMsg.trim());
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("5. TotalFloodReport - Verify Turnaround Report @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await report.verifyTurnaroundReports();
    const actualMsg = "Turnaround Report";
    await expect(reportEle.txt_turnaroundReports).toContainText(actualMsg.trim());
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("6. TotalFloodReport - Verify Activity Report @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await report.verifyActivityReports();
    const actualMsg = "Activity Report";
    await expect(reportEle.txt_activityReports).toContainText(actualMsg.trim());
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("7. TotalFloodReport - Verify Life Of Loan Revision Report @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await report.verifyLifeOfLoanRevisionReports();
    const actualMsg = "Life Of Loan Revision Report";
    await expect(reportEle.txt_lifeRevisionReport).toContainText(actualMsg.trim());
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("8. TotalFloodReport - Verify Volume Report with Multilevel and Transefered Policy is checked", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await report.verifyVolumeReports();
    const actualMsg = "Volume Report";
    await expect(reportEle.txt_volumereports).toContainText(actualMsg.trim());
    await report.enterDateFieldToGenerateReport();
    if (!(process.env.APP_ENVIRONMENT == "qa")) {
      await report.verifyCheckboxisSelected("Volume Report");
    }
    await report.clickReportBtnOnToGenerateReport();
    await expect(reportEle.txt_volumereports).toContainText(actualMsg.trim());
    await expect(reportEle.txt_TotalRecords).toBeTruthy()
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("9. TotalFloodReport - Verify Flood Status Report with Multilevel is checked", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await report.verifyFloodStatusReports();
    const actualMsg = "Flood Status Report";
    await expect(reportEle.txt_floodStatusReports).toContainText(actualMsg.trim());
    await report.enterDateFieldToGenerateReport();
    if (!(process.env.APP_ENVIRONMENT == "qa")) {
      await report.verifyCheckboxisSelected("Flood Status Report");
    }
    await report.clickReportBtnOnToGenerateReport();
    await expect(reportEle.txt_floodStatusReports).toContainText(actualMsg.trim());
    const txt = await reportEle.txt_floodStatusReports.textContent();
    logger.info("Report Name - " + txt);
    await expect(txt?.trim()).toBe(actualMsg?.trim());
    await expect(reportEle.txt_TotalRecords).toBeTruthy()
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("10. TotalFloodReport - Verify Automation Report with Multilevel is checked", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await report.verifyAutomationReports();
    const actualMsg = "Automation Report";
    await expect(reportEle.txt_automationReports).toContainText(actualMsg.trim());
    await report.enterDateFieldToGenerateReport();
    if (!(process.env.APP_ENVIRONMENT == "qa")) {
      await report.verifyCheckboxisSelected("Automation Report");
    }
    await report.clickReportBtnOnToGenerateReport();
    await expect(reportEle.txt_automationReports).toContainText(actualMsg.trim());
    await expect(reportEle.txt_TotalRecords).toBeTruthy()
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("11. TotalFloodReport - Verify Flood Positive Report with Multilevel and Transefered Policy is checked", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await report.verifyFloodPositiveReports();
    const actualMsg = "Flood Positive Report";
    await expect(reportEle.txt_floodPositiveReports).toContainText(actualMsg?.trim());
    await report.enterDateFieldToGenerateReport();
    if (!(process.env.APP_ENVIRONMENT == "qa")) {
      await report.verifyCheckboxisSelected("Flood Positive Report");
    }
    await report.clickReportBtnOnToGenerateReport();
    await expect(reportEle.txt_floodPositiveReports).toContainText(actualMsg?.trim());
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("12. TotalFloodReport - Verify Turnaround Report with Multilevel is checked", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await report.verifyTurnaroundReports();
    const actualMsg = "Turnaround Report";
    await expect(reportEle.txt_turnaroundReports).toContainText(actualMsg?.trim());
    await report.enterDateFieldToGenerateReport();
    if (!(process.env.APP_ENVIRONMENT == "qa")) {
      await report.verifyCheckboxisSelected("Turnaround Report");
    }
    await report.clickReportBtnOnToGenerateReport();
    await expect(reportEle.txt_turnaroundReports).toContainText(actualMsg?.trim());
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("13. TotalFloodReport - Verify Activity Report with Multilevel and Transefered Policy is checked @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await report.verifyActivityReports();
    const actualMsg = "Activity Report";
    await expect(reportEle.txt_activityReports).toContainText(actualMsg?.trim());
    await report.enterDateFieldToGenerateReport();
    if (!(process.env.APP_ENVIRONMENT == "qa")) {
      await report.verifyCheckboxisSelected("Activity Report");
    }
    await report.clickReportBtnOnToGenerateReport();
    await expect(reportEle.txt_activityReports).toContainText(actualMsg?.trim());
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("14. TotalFloodReport - Verify Life Of Loan Revision Report with Multilevel checked", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await report.verifyLifeOfLoanRevisionReports();
    const actualMsg = "Life Of Loan Revision Report";
    await expect(reportEle.txt_lifeRevisionReport).toContainText(actualMsg?.trim());
    await report.enterDateFieldToGenerateReport();
    if (!(process.env.APP_ENVIRONMENT == "prod")) {
      await report.verifyCheckboxisSelected("Life Of Loan Revision Report");
    }
    await report.clickReportBtnOnToGenerateReport();
    await page.waitForTimeout(6000); //FIXME
    await expect(reportEle.txt_lifeRevisionReport).toContainText(actualMsg?.trim());
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("15. TotalFloodReport - Verify Flood Positive Report with Basic Cert Type", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await report.verifyFloodPositiveReports();
    const actualMsg = "Flood Positive Report";
    await expect(reportEle.txt_floodPositiveReports).toContainText(actualMsg?.trim());
    await report.enterDateFieldToGenerateReport();
    await report.selectCertType("Basic");
    if (!(process.env.APP_ENVIRONMENT == "prod")) {
      await report.verifyCheckboxisSelected("Flood Positive Report");
    }
    await report.clickReportBtnOnToGenerateReport();
    await page.waitForTimeout(6000); //FIXME
    await expect(reportEle.txt_floodPositiveReports).toContainText(actualMsg?.trim());
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("16. TotalFloodReport - Verify Flood Positive Report with LOL Cert Type", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await report.verifyFloodPositiveReports();
    const actualMsg = "Flood Positive Report";
    await expect(reportEle.txt_floodPositiveReports).toContainText(actualMsg.trim());
    await report.enterDateFieldToGenerateReport();
    await report.selectCertType("LOL");
    if (!(process.env.APP_ENVIRONMENT == "qa")) {
      await report.verifyCheckboxisSelected("Flood Positive Report");
    }
    await report.clickReportBtnOnToGenerateReport();
    await expect(reportEle.txt_floodPositiveReports).toContainText(actualMsg.trim());
    await expect(reportEle.txt_CertTypeLol).toBeVisible();
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest.afterEach(async () => {
    if (page) {
      await page.close();
    }
    logger.close();
  });
});
