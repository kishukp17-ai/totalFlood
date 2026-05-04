import { expect, Page } from "@playwright/test";
import loginPage from "shared/ui/pages/totalFlood/LoginPage.actions.po";
import HelpPageActions from "shared/ui/pages/totalFlood/HelpPage.actions.po";
import HelpPageElements from "shared/ui/pages/totalFlood/HelpPage.elements.po";
import { logger, TestScope } from "@lereta/test-automation-common";
import getTestData, { TestDataFeatures } from "shared/utils/testDataHandler";
import { leretaPlaywrightTest } from "@lereta/test-automation-framework";

const orderTestData = getTestData(
  TestDataFeatures.TOTALFLOOD_SEARCH,
  "orderRequest"
);

const emailFloodTestData = getTestData(
  TestDataFeatures.TOTALFLOOD_SEARCH,
  "emailCustomerService"
);

leretaPlaywrightTest.use({
  runsOn: ["prod", "qa"],
  testScope: TestScope.UI,
  owner: ["flood"],
  reportTo: [""],
  applicationUnderTest: "totalFlood",
});

leretaPlaywrightTest.describe("TotalFlood - Email Customer Service Form", () => {
  let page: Page;
  let emailCustomerService: HelpPageActions;
  let helpPageElements: HelpPageElements;
  let browser: any;

  leretaPlaywrightTest.beforeAll(async ({ browser: testBrowser }) => {
    browser = testBrowser;
    page = await browser.newPage();

    const login = new loginPage(page);
    await page.goto(`${orderTestData.baseURL}`);
    await login.loginToTotalFlood(orderTestData.userName, orderTestData.password);
    logger.info("Logged in successfully: " + page.url());

    // Navigate to Help page
    await page.goto(`${orderTestData.baseURL}HelpPage.jsp`);

    emailCustomerService = new HelpPageActions(page);
    helpPageElements = new HelpPageElements(page);
  });

  leretaPlaywrightTest.afterAll(async () => {
    if (page) {
      await page.close();
    }
  });

  leretaPlaywrightTest("1. Verify Email Flood Customer Service form functionality @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);

    // Verify page loads successfully
    await emailCustomerService.verifyHelpPageVisible();
    await expect(helpPageElements.lbl_pageTitle).toBeVisible();

    // Fill all form fields
    const testData = {
      emailAddress: emailFloodTestData.emailAddress ?? "june.four@example.com",
      lastName: emailFloodTestData.lastName ?? "JuneFour",
      firstName: emailFloodTestData.firstName ?? "June",
      companyName: emailFloodTestData.companyName ?? "FISERV - TEST",
      workPhone: emailFloodTestData.workPhone ?? "3125551234",
      extension: emailFloodTestData.extension ?? "123",
      loanId: emailFloodTestData.loanId ?? "LF123456",
      certificateNumber: emailFloodTestData.certificateNumber ?? "CERT001",
      seq: emailFloodTestData.sequence ?? "0001",
      requestType: emailFloodTestData.requestType ?? "Flood Policy",
      subject: emailFloodTestData.subject ?? "Flood policy inquiry",
      comments: emailFloodTestData.comments ?? "Please review this customer service request.",
      attachmentPath: emailFloodTestData.attachmentPath ?? "tests/fixtures/sample.pdf",
    };

    await emailCustomerService.fillHelpForm(testData);

    // Verify filled values from Loan ID onward
    await expect(helpPageElements.txt_loanId).toHaveValue(testData.loanId);
    await expect(helpPageElements.txt_certificateNumber).toHaveValue(testData.certificateNumber);
    await expect(helpPageElements.txt_seq).toHaveValue(testData.seq);
    await expect(helpPageElements.ddl_typeOfRequest).toHaveValue(testData.requestType);
    await expect(helpPageElements.txt_subject).toHaveValue(testData.subject);
    await expect(helpPageElements.txt_comments).toHaveValue(testData.comments);

    // Click send button
    await expect(helpPageElements.btn_send).toBeEnabled();
    await emailCustomerService.clickSend();

    // Verify success message
    await expect(page.locator("text=Thank you")).toBeVisible();

    logger.info("STATUS: " + testInfo.status);
  });
});