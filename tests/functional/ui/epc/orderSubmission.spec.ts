import { Page } from "@playwright/test";
import loginPage from "shared/ui/pages/epc/Login.actions.po";
import EpcCreateLoan from "shared/ui/pages/epc/CreateLoan.actions.po";
import { logger, TestScope } from "@lereta/test-automation-common";
import getTestData, { TestDataFeatures } from "shared/utils/testDataHandler";
import { leretaPlaywrightTest } from "@lereta/test-automation-framework";

const orderRequest = getTestData(TestDataFeatures.EPC_SEARCH, "orderRequest");

leretaPlaywrightTest.use({
  runsOn: ["prod", "qa"],
  testScope: TestScope.API,
  owner: ["flood"],
  reportTo: [""],
  applicationUnderTest: "orderSubmission",
});
leretaPlaywrightTest.describe("suite", () => {
  let page: Page;
  let login: loginPage;
  let loanTemplate: EpcCreateLoan;
  logger.info(`Saved session storage from ${process.env.APP_ENVIRONMENT} in`);
  logger.info("Test Execution is started in  - " + process.env.APP_ENVIRONMENT);

  leretaPlaywrightTest.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    login = new loginPage(page);
    loanTemplate = new EpcCreateLoan(page);
    await page.goto(`${orderRequest.baseURL}`);
    leretaPlaywrightTest.slow();
  });
  leretaPlaywrightTest(
    "1.Single - EPC-Prod-P2-Create Order Details and Submission-",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await login.loginToEPCPortal(
        orderRequest.instanceID,
        orderRequest.leretaP2userName,
        orderRequest.leretaP2password
      );
      logger.info(page.url());
      page.on("console", (msg) => {
        if (msg.type() === "error") logger.info(`Error text: "${msg.text()}"`);
      });
      await loanTemplate.createLoanAndApplyTemplate();
      await loanTemplate.fillBorrowerInfo(
        orderRequest.firstName,
        orderRequest.middleName,
        orderRequest.lastName
      );
      await loanTemplate.fillPropertyInfo(
        orderRequest.address,
        orderRequest.city,
        orderRequest.state,
        orderRequest.zip
      );
      await loanTemplate.addOrderServices();
      await loanTemplate.selectFloodService();
      await loanTemplate.submitOrder("Single");
      logger.info("STATUS: " + testInfo.status);
    }
  );

  leretaPlaywrightTest(
    "2.Single - EPC-Prod-MF-Create Order Details and Submission-",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await login.loginToEPCPortal(
        orderRequest.instanceID,
        orderRequest.leretaMFuserName,
        orderRequest.leretaMFpassword
      );
      logger.info(page.url());
      page.on("console", (msg) => {
        if (msg.type() === "error") logger.info(`Error text: "${msg.text()}"`);
      });
      await loanTemplate.createLoanAndApplyTemplate();
      await loanTemplate.fillBorrowerInfo(
        orderRequest.firstName,
        orderRequest.middleName,
        orderRequest.lastName
      );
      await loanTemplate.fillPropertyInfo(
        orderRequest.address,
        orderRequest.city,
        orderRequest.state,
        orderRequest.zip
      );
      await loanTemplate.addOrderServices();
      await loanTemplate.selectFloodService();
      await loanTemplate.submitOrder("Single");
      logger.info("STATUS: " + testInfo.status);
    }
  );

  leretaPlaywrightTest(
    "3.Single - EPC-UAT-P2-Create Order Details and Submission-",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await login.loginToEPCPortal(
        orderRequest.instanceID,
        orderRequest.qaFloodP2userName,
        orderRequest.qaFloodP2password
      );
      logger.info(page.url());
      page.on("console", (msg) => {
        if (msg.type() === "error") logger.info(`Error text: "${msg.text()}"`);
      });
      await loanTemplate.createLoanAndApplyTemplate();
      await loanTemplate.fillBorrowerInfo(
        orderRequest.firstName,
        orderRequest.middleName,
        orderRequest.lastName
      );
      await loanTemplate.fillPropertyInfo(
        orderRequest.address,
        orderRequest.city,
        orderRequest.state,
        orderRequest.zip
      );
      await loanTemplate.addOrderServices();
      await loanTemplate.selectQAFloodProduct();
      await loanTemplate.submitOrder("Single");
      logger.info("STATUS: " + testInfo.status);
    }
  );

  leretaPlaywrightTest(
    "4.Single - EPC-UAT-MF-Create Order Details and Submission-",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await login.loginToEPCPortal(
        orderRequest.instanceID,
        orderRequest.qaFloodMFuserName,
        orderRequest.qaFloodMFpassword
      );
      logger.info(page.url());
      page.on("console", (msg) => {
        if (msg.type() === "error") logger.info(`Error text: "${msg.text()}"`);
      });
      await loanTemplate.createLoanAndApplyTemplate();
      await loanTemplate.fillBorrowerInfo(
        orderRequest.firstName,
        orderRequest.middleName,
        orderRequest.lastName
      );
      await loanTemplate.fillPropertyInfo(
        orderRequest.address,
        orderRequest.city,
        orderRequest.state,
        orderRequest.zip
      );
      await loanTemplate.addOrderServices();
      await loanTemplate.selectQAFloodProduct();
      await loanTemplate.submitOrder("Single");
      logger.info("STATUS: " + testInfo.status);
    }
  );
  leretaPlaywrightTest(
    "5.LoL - EPC-Prod-P2-Create Order Details and Submission-",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await login.loginToEPCPortal(
        orderRequest.instanceID,
        orderRequest.leretaP2userName,
        orderRequest.leretaP2password
      );
      logger.info(page.url());
      page.on("console", (msg) => {
        if (msg.type() === "error") logger.info(`Error text: "${msg.text()}"`);
      });
      await loanTemplate.createLoanAndApplyTemplate();
      await loanTemplate.fillBorrowerInfo(
        orderRequest.firstName,
        orderRequest.middleName,
        orderRequest.lastName
      );
      await loanTemplate.fillPropertyInfo(
        orderRequest.address,
        orderRequest.city,
        orderRequest.state,
        orderRequest.zip
      );
      await loanTemplate.addOrderServices();
      await loanTemplate.selectFloodService();
      await loanTemplate.submitOrder("LifeofLoan");
      logger.info("STATUS: " + testInfo.status);
    }
  );

  leretaPlaywrightTest(
    "6.LoL - EPC-Prod-MF-Create Order Details and Submission-",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await login.loginToEPCPortal(
        orderRequest.instanceID,
        orderRequest.leretaMFuserName,
        orderRequest.leretaMFpassword
      );
      logger.info(page.url());
      page.on("console", (msg) => {
        if (msg.type() === "error") logger.info(`Error text: "${msg.text()}"`);
      });
      await loanTemplate.createLoanAndApplyTemplate();
      await loanTemplate.fillBorrowerInfo(
        orderRequest.firstName,
        orderRequest.middleName,
        orderRequest.lastName
      );
      await loanTemplate.fillPropertyInfo(
        orderRequest.address,
        orderRequest.city,
        orderRequest.state,
        orderRequest.zip
      );
      await loanTemplate.addOrderServices();
      await loanTemplate.selectFloodService();
      await loanTemplate.submitOrder("LifeofLoan");
      logger.info("STATUS: " + testInfo.status);
    }
  );

  leretaPlaywrightTest(
    "7.LoL - EPC-UAT-P2-Create Order Details and Submission-",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await login.loginToEPCPortal(
        orderRequest.instanceID,
        orderRequest.qaFloodP2userName,
        orderRequest.qaFloodP2password
      );
      logger.info(page.url());
      page.on("console", (msg) => {
        if (msg.type() === "error") logger.info(`Error text: "${msg.text()}"`);
      });
      await loanTemplate.createLoanAndApplyTemplate();
      await loanTemplate.fillBorrowerInfo(
        orderRequest.firstName,
        orderRequest.middleName,
        orderRequest.lastName
      );
      await loanTemplate.fillPropertyInfo(
        orderRequest.address,
        orderRequest.city,
        orderRequest.state,
        orderRequest.zip
      );
      await loanTemplate.addOrderServices();
      await loanTemplate.selectQAFloodProduct();
      await loanTemplate.submitOrder("LifeofLoan");
      logger.info("STATUS: " + testInfo.status);
    }
  );

  leretaPlaywrightTest(
    "8.LoL -  EPC-UAT-MF-Create Order Details and Submission-",
    async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await login.loginToEPCPortal(
        orderRequest.instanceID,
        orderRequest.qaFloodMFuserName,
        orderRequest.qaFloodMFpassword
      );
      logger.info(page.url());
      page.on("console", (msg) => {
        if (msg.type() === "error") logger.info(`Error text: "${msg.text()}"`);
      });
      await loanTemplate.createLoanAndApplyTemplate();
      await loanTemplate.fillBorrowerInfo(
        orderRequest.firstName,
        orderRequest.middleName,
        orderRequest.lastName
      );
      await loanTemplate.fillPropertyInfo(
        orderRequest.address,
        orderRequest.city,
        orderRequest.state,
        orderRequest.zip
      );
      await loanTemplate.addOrderServices();
      await loanTemplate.selectQAFloodProduct();
      await loanTemplate.submitOrder("LifeofLoan");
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
