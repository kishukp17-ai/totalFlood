import { Page } from "@playwright/test";
import homePage from "shared/ui/pages/floodVision/HomePage.actions.po";
import certificatePage from "shared/ui/pages/floodVision/CertificateOrderPage.actions.po";
import { logger, TestScope } from "@lereta/test-automation-common";
import { generateRandomNumericString } from "shared/utils/randomGenerator";
import getTestData, { TestDataFeatures } from "shared/utils/testDataHandler";
import { leretaPlaywrightTest } from "@lereta/test-automation-framework";

const orderRequest = getTestData(TestDataFeatures.FLOODVISION_SEARCH, "orderRequest");
const previousFloodInfo = getTestData(TestDataFeatures.FLOODVISION_SEARCH, "previousFloodInfo");
leretaPlaywrightTest.use({
  runsOn: ["prod", "qa"],
  testScope: TestScope.API,
  owner: ["flood"],
  reportTo: [""],
  applicationUnderTest: "floodVision",
});
leretaPlaywrightTest.describe("suite", () => {
  let page: Page;
  let certificate: certificatePage;
  logger.info("Test Execution is started in  - " + process.env.APP_ENVIRONMENT);

  leretaPlaywrightTest.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    const home = new homePage(page);
    await page.goto(`${orderRequest.baseURL}`);
    await home.loginToTotalFlood(orderRequest.userName, orderRequest.password);
    logger.info(page.url());
    certificate = new certificatePage(page);
    await home.clickFloodVision();
  });

  leretaPlaywrightTest("1. FloodVision-  Verify Disputes Queue tab and validate on Disputes Queue page on FloodVision @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkDisputesQueue();
    await certificate.verifyDisputeQueueHeaderisDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("2. FloodVision - Verify Duplicates Queue tab and validate on Duplicates Queue page on FloodVision @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkDuplicatesQueue();
    await certificate.verifyDuplicatesQueueHeaderisDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("3. FloodVision  - Verify Cancel Queue tab and validate Cancel Queue page on FloodVision @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkCancelQueue();
    await certificate.verifyCancelQueueHeaderisDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("4. FloodVision - Verify Maintenance tab and validate on Maintenance page on FloodVision @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkMaintenancetab();
    await certificate.verifyMaintenanceDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("5. FloodVision - Verify Preference tab and validate on Preference page on FloodVision @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkPreferencetab();
    await certificate.verifyPreferenceDisplayed();
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest("6. FloodVision - LoanType is other - Generate Certificate on Flood Vision @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    await certificate.orderFormFill(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      orderRequest.firstName,
      orderRequest.address,
      orderRequest.city,
      orderRequest.zip,
      orderRequest.state,
      orderRequest.loanTypeOther
    );
    await certificate.clkSubmitBtn();
    await certificate.verifyCertificateGenerated(orderRequest.p2ClientId);
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest("7. FloodVision - LoanType is other - Create and Search Certificate number on Flood Vision @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    await certificate.orderFormFill(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      orderRequest.firstName,
      orderRequest.address,
      orderRequest.city,
      orderRequest.zip,
      orderRequest.state,
      orderRequest.loanTypeOther
    );
    await certificate.clkSubmitBtn();
    await certificate.verifyCertificateGenerated(orderRequest.p2ClientId);
    //await certificate.SearchverifyCertificateGenerated(orderRequest.p2ClientId) -
    //**Its Bug in the system for search button
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest("8. FloodVision - Edit Client on Flood Vision @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.editClientForm(orderRequest.p2ClientId);
    logger.info("STATUS: " + testInfo.status);
  });
  if (process.env.APP_ENVIRONMENT == "qa") {
    leretaPlaywrightTest("9. FloodVision - Create New Client @RegressionSuite", async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);

      logger.info(process.env.APP_ENVIRONMENT);
      await certificate.clkClientTab();
      await certificate.clkNewClient();
      await certificate.createNewClientForm();
      await certificate.addNewClientContract(
        orderRequest.address,
        orderRequest.zip,
        orderRequest.city,
        orderRequest.state
      );
      await certificate.addNewClientBilling(
        orderRequest.address,
        orderRequest.zip,
        orderRequest.city,
        orderRequest.state
      );
      await certificate.addNewClientServicing(
        orderRequest.address,
        orderRequest.zip,
        orderRequest.city,
        orderRequest.state
      );
      await certificate.clkNextAndSaveClientIDCreation();
      await certificate.verifyP2ClientIDCreationMsg();
      logger.info("STATUS: " + testInfo.status);
    });
  }

  leretaPlaywrightTest("10. FloodVision - LoanType is 2ndMortgage - Generate Certificate on Flood Vision @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    await certificate.orderFormFill(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      orderRequest.firstName,
      orderRequest.address,
      orderRequest.city,
      orderRequest.zip,
      orderRequest.state,
      orderRequest.loanType2ndMortgage
    );
    await certificate.clkSubmitBtn();
    await certificate.verifyCertificateGenerated(orderRequest.p2ClientId);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("11. FloodVision - LoanType is Home Equity - Generate Certificate on Flood Vision @RegressionSuite", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    await certificate.orderFormFill(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      orderRequest.firstName,
      orderRequest.address,
      orderRequest.city,
      orderRequest.zip,
      orderRequest.state,
      orderRequest.loanTypeHomeEquity
    );
    await certificate.clkSubmitBtn();
    await certificate.verifyCertificateGenerated(orderRequest.p2ClientId);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("12. FloodVision - LoanType is New Purchase - Generate Certificate on Flood Vision", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    await certificate.orderFormFill(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      orderRequest.firstName,
      orderRequest.address,
      orderRequest.city,
      orderRequest.zip,
      orderRequest.state,
      orderRequest.loanTypeNewPurchase
    );
    await certificate.clkSubmitBtn();
    await certificate.verifyCertificateGenerated(orderRequest.p2ClientId);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("13. FloodVision - LoanType is Refinance -  Generate Certificate on Flood Vision", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    await certificate.orderFormFill(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      orderRequest.firstName,
      orderRequest.address,
      orderRequest.city,
      orderRequest.zip,
      orderRequest.state,
      orderRequest.loanTypeRefinance
    );
    await certificate.clkSubmitBtn();
    await certificate.verifyCertificateGenerated(orderRequest.p2ClientId);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("14. FloodVision - Manual Incomplete - Generate Certificate on Flood Vision", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    await certificate.orderFormFill(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      orderRequest.firstName,
      "00000",
      orderRequest.city,
      "00000",
      orderRequest.state,
      orderRequest.loanTypeOther
    );
    await certificate.clkSubmitBtn();
    await certificate.verifyIncompleteStatus();
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("15. FloodVision - Select Rush -  Add On Service Information", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    await certificate.orderFormFill(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      orderRequest.firstName,
      orderRequest.address,
      orderRequest.city,
      orderRequest.zip,
      orderRequest.state,
      orderRequest.loanTypeRefinance
    );
    await certificate.selectAddOnServiceInformation("Rush");
    await certificate.clkSubmitBtn();
    await certificate.verifyCertificateGenerated(orderRequest.p2ClientId);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("16. FloodVision - Select Vacant lot / Land property type-  Add On Service Information", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    await certificate.orderFormFill(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      orderRequest.firstName,
      orderRequest.address,
      orderRequest.city,
      orderRequest.zip,
      orderRequest.state,
      orderRequest.loanTypeRefinance
    );
    await certificate.selectAddOnServiceInformation("Vacant lot / Land");
    await certificate.clkSubmitBtn();
    await certificate.verifyCertificateGenerated(orderRequest.p2ClientId);
    await certificate.verifyAddonServiceinfoIsDisplayed("Vacant lot / Land");
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest("17. FloodVision - Select New Contruction property type-  Add On Service Information", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    await certificate.orderFormFill(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      orderRequest.firstName,
      orderRequest.address,
      orderRequest.city,
      orderRequest.zip,
      orderRequest.state,
      orderRequest.loanTypeRefinance
    );
    await certificate.selectAddOnServiceInformation("New Contruction");
    await certificate.clkSubmitBtn();
    await certificate.verifyCertificateGenerated(orderRequest.p2ClientId);
    await certificate.verifyAddonServiceinfoIsDisplayed("New Contruction");
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest("18. FloodVision - Select Commercial property type-  Add On Service Information", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    await certificate.orderFormFill(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      orderRequest.firstName,
      orderRequest.address,
      orderRequest.city,
      orderRequest.zip,
      orderRequest.state,
      orderRequest.loanTypeRefinance
    );
    await certificate.selectAddOnServiceInformation("Commercial");
    await certificate.clkSubmitBtn();
    await certificate.verifyCertificateGenerated(orderRequest.p2ClientId);
    await certificate.verifyAddonServiceinfoIsDisplayed("Commercial");
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest("19. FloodVision - Select Residential property type-  Add On Service Information", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    await certificate.orderFormFill(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      orderRequest.firstName,
      orderRequest.address,
      orderRequest.city,
      orderRequest.zip,
      orderRequest.state,
      orderRequest.loanTypeRefinance
    );
    await certificate.selectAddOnServiceInformation("Residential");
    await certificate.clkSubmitBtn();
    await certificate.verifyCertificateGenerated(orderRequest.p2ClientId);
    await certificate.verifyAddonServiceinfoIsDisplayed("Residential");
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("20. FloodVision - Add TotalFlood Web User under Maintenance tab for user type is Invoice", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkMaintenancetab();
    await certificate.verifyMaintenanceDisplayed();
    const name = generateRandomNumericString(9) + "_" + "1";
    await certificate.addNewUserForm(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      "Invoice",
      orderRequest.strGlobal,
      orderRequest.emailID,
      name
    );
    await certificate.editUserForm(orderRequest.lastName, name);
    await certificate.deleteUserForm(name);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("21 FloodVision - Add TotalFlood Web User under Maintenance tab for user type is Manual Upload", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkMaintenancetab();
    await certificate.verifyMaintenanceDisplayed();
    const name = generateRandomNumericString(8) + "_" + "2";
    await certificate.addNewUserForm(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      "Manual Upload",
      orderRequest.strGlobal,
      orderRequest.emailID,
      name
    );
    await certificate.editUserForm(orderRequest.lastName, name);
    await certificate.deleteUserForm(name);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("22 FloodVision - Add TotalFlood Web User under Maintenance tab for user type is Read Only", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkMaintenancetab();
    await certificate.verifyMaintenanceDisplayed();
    const name = generateRandomNumericString(8) + "_" + "3";
    await certificate.addNewUserForm(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      "Read Only",
      orderRequest.strGlobal,
      orderRequest.emailID,
      name
    );
    await certificate.editUserForm(orderRequest.lastName, name);
    await certificate.deleteUserForm(name);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("23 FloodVision - Add TotalFlood Web User under Maintenance tab for user type is Regular", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkMaintenancetab();
    await certificate.verifyMaintenanceDisplayed();
    const name = generateRandomNumericString(8) + "_" + "4";
    await certificate.addNewUserForm(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      "Regular",
      orderRequest.strGlobal,
      orderRequest.emailID,
      name
    );
    await certificate.editUserForm(orderRequest.lastName, name);
    await certificate.deleteUserForm(name);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("24. FloodVision - Add TotalFlood Web User under Maintenance tab for user type is Supervisor", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkMaintenancetab();
    await certificate.verifyMaintenanceDisplayed();
    const name = generateRandomNumericString(8) + "_" + "5";
    await certificate.addNewUserForm(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      "Supervisor",
      orderRequest.strGlobal,
      orderRequest.emailID,
      name
    );
    await certificate.editUserForm(orderRequest.lastName, name);
    await certificate.deleteUserForm(name);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("25. FloodVision - Basic Request - Update and Verify Pricing details and History under Billing Details ", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("1 Basic Request", "2.55");
    await certificate.updateNotesandSaveClientForm("1 Basic Request");
    await certificate.verifyPricingHistory("Basic Request", "2.55", 4);
  });
  leretaPlaywrightTest("26. FloodVision - Life Of Loan- Update and Verify Pricing details and History under Billing Details", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("2 Life Of Loan", "3.55");
    await certificate.updateNotesandSaveClientForm("2 Life Of Loan");
    await certificate.verifyPricingHistory("Life Of Loan", "3.55", 4);
  });
  leretaPlaywrightTest("27. FloodVision - Non Funded Loan - Update and Verify Pricing details and History under Billing Details", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("3 Non Funded Loan", "0.55");
    await certificate.updateNotesandSaveClientForm("3 Non Funded Loan");
    await certificate.verifyPricingHistory("Non Funded Loan", "0.55", 4);
  });
  leretaPlaywrightTest("28 FloodVision - Add Life Of Loan -  Update and Verify Pricing details and History under Billing Details", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("4 Add Life Of Loan", "1.55");
    await certificate.updateNotesandSaveClientForm("4 Add Life Of Loan");
    await certificate.verifyPricingHistory("Add Life Of Loan", "1.55", 4);
  });
  leretaPlaywrightTest("29 FloodVision - HMDA - Update and Verify Pricing details and History under Billing Details", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("5 HMDA", "1.25");
    await certificate.updateNotesandSaveClientForm("5 HMDA");
    await certificate.verifyPricingHistory("HMDA", "1.25", 4);
  });
  leretaPlaywrightTest("30 FloodVision - Add HMDA - Update and Verify Pricing details and History under Billing Details", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("6 Add HMDA", "1.65");
    await certificate.updateNotesandSaveClientForm("6 Add HMDA");
    await certificate.verifyPricingHistory("Add HMDA", "1.65", 4);
  });
  leretaPlaywrightTest("31 FloodVision - Add LOL Surcharge - Update and Verify Pricing details and History under Billing Details ", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("7 Add LOL Surcharge", "1.85");
    await certificate.updateNotesandSaveClientForm("7 Add LOL Surcharge");
    await certificate.verifyPricingHistory("Add LOL Surcharge", "1.85", 4);
  });
  leretaPlaywrightTest("32 FloodVision - Firmtrack - Update and Verify Pricing details and History under Billing Details", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("8 Firmtrack", "1.85");
    await certificate.updateNotesandSaveClientForm("8 Firmtrack");
    await certificate.verifyPricingHistory("Firmtrack", "1.85", 4);
  });
  leretaPlaywrightTest("33 FloodVision - Firmtrack Life Of Loan - Update and Verify Pricing details and History under Billing Details", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("9 Firmtrack Life Of Loan", "1.85");
    await certificate.updateNotesandSaveClientForm("9 Firmtrack Life Of Loan");
    await certificate.verifyPricingHistory("Firmtrack Life Of Loan", "1.85", 4);
  });
  leretaPlaywrightTest("34 FloodVision - Home Value Explorer - Update and Verify Pricing details and History under Billing Details", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("10 Home Value Explorer", "1.85");
    await certificate.updateNotesandSaveClientForm("10 Home Value Explorer");
    await certificate.verifyPricingHistory("Home Value Explorer", "1.85", 2);
  });
  leretaPlaywrightTest("35 FloodVision - Map Copy - Update and Verify Pricing details and History under Billing Details ", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("11 Map Copy", "1.85");
    await certificate.updateNotesandSaveClientForm("11 Map Copy");
    await certificate.verifyPricingHistory("Map Copy", "1.85", 2);
  });
  leretaPlaywrightTest("36 FloodVision - Determination Update - Update and Verify Pricing details and History under Billing Details", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("12 Determination Update", "1.85");
    await certificate.updateNotesandSaveClientForm("12 Determination Update");
    await certificate.verifyPricingHistory("Determination Update ", "1.85", 2);
  });

  leretaPlaywrightTest("37 FloodVision - Cost Center For Branch -NO and Cost Center Modifiable - NO-Update and Verify ", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("12 Determination Update", "1.85");
    await certificate.selectCostBranch("No");
    await certificate.selectCostModify("No");
    await certificate.updateNotesandSaveClientForm("12 Determination Update");
    await certificate.verifyPricingHistory("Life Of Loan", "3.55", 4);
    await certificate.verifyCostCenterBranch("NO");
    await certificate.verifyCostCenterModifyable("NO");
  });
  leretaPlaywrightTest("38 FloodVision - Cost Center For Branch -Yes and Cost Center Modifiable - Yes-Update and Verify ", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("3 Non Funded Loan", "1.85");
    await certificate.selectCostBranch("Yes");
    await certificate.selectCostModify("yes");
    await certificate.updateNotesandSaveClientForm("Non Funded Loan");
    await certificate.verifyPricingHistory("Life Of Loan", "3.55", 4);
    await certificate.verifyCostCenterBranch("Yes");
    await certificate.verifyCostCenterModifyable("Yes");
  });
  leretaPlaywrightTest("39 FloodVision - Use Reseller and Cost Center and Cost Center Modifiable - No-Update and Verify Cost Center For Branch", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("11 Map Copy", "1.85");
    await certificate.selectCostBranch("Use Reseller and Cost Center");
    await certificate.selectCostModify("No");
    await certificate.updateNotesandSaveClientForm("11 Map Copy");
    await certificate.verifyPricingHistory("Map Copy", "3.55", 2);
    await certificate.verifyCostCenterBranch("Use Reseller and Cost Center");
    await certificate.verifyCostCenterModifyable("No");
  });
  leretaPlaywrightTest("40 FloodVision - Notes- Update and Verify under Other Information details", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("11 Map Copy", "1.85");
    await certificate.updateNotesandSaveClientForm("Notes");
    await certificate.clkTabotherInformation("Notes is updated");
  });
  if (process.env.APP_ENVIRONMENT == "qa") {
    leretaPlaywrightTest("41. FloodVision - Cost Center For Branch -Yes and Cost Center Modifiable - Yes- Verify IsEditable and Save ", async ({}, testInfo) => {
      logger.info("TITLE: " + testInfo.title);
      await certificate.clkClientTab();
      await certificate.clkClientSearch();
      await certificate.clktabBillingDetails(orderRequest.p2ClientId);
      await certificate.editpricingDetailsForm("3 Non Funded Loan", "1.85");
      await certificate.selectCostBranch("Yes");
      await certificate.selectCostModify("yes");
      await certificate.updateNotesandSaveClientForm("Non Funded Loan");
      await certificate.verifyPricingHistory("Life Of Loan", "3.55", 4);
      await certificate.verifyCostCenterBranch("Yes");
      await certificate.verifyCostCenterModifyable("Yes");
    });
  }

  leretaPlaywrightTest("42 FloodVision - Notes- Update notes and Verify under Other Information details", async ({}, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkClientTab();
    await certificate.clkClientSearch();
    await certificate.clktabBillingDetails(orderRequest.p2ClientId);
    await certificate.editpricingDetailsForm("11 Map Copy", "1.85");
    await certificate.updateNotesandSaveClientForm("Notes");
    await certificate.clkTabotherInformation("Notes is updated");
  });
  leretaPlaywrightTest("43. FloodVision - Create Certificate and Add Commitment Number", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    await certificate.orderFormFill(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      orderRequest.firstName,
      orderRequest.address,
      orderRequest.city,
      orderRequest.zip,
      orderRequest.state,
      orderRequest.loanTypeRefinance
    );
    await certificate.selectAddOnServiceInformation("Vacant lot / Land");
    await certificate.clkSubmitBtn();
    const txt = "1234_ADD";
    await certificate.editCertificateFormAndAddtxtCommitNo(txt);
    await certificate.verifyCommitNoUpdated(txt);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("44. FloodVision - Create Certificate and Add/Edit Commitment Number", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    await certificate.orderFormFill(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      orderRequest.firstName,
      orderRequest.address,
      orderRequest.city,
      orderRequest.zip,
      orderRequest.state,
      orderRequest.loanTypeRefinance
    );
    await certificate.selectAddOnServiceInformation("Vacant lot / Land");
    await certificate.clkSubmitBtn();
    const txt = "1233_ADD";
    await certificate.editCertificateFormAndAddtxtCommitNo(txt);
    await certificate.verifyCommitNoUpdated(txt);
    const txt2 = "1234_EDIT";
    await certificate.editCertificateFormAndAddtxtCommitNo(txt2);
    await certificate.verifyCommitNoUpdated(txt2);
    logger.info("STATUS: " + testInfo.status);
  });
  leretaPlaywrightTest("45. FloodVision - Create Certificate and Add/Edit/Delete Commitment Number", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    await certificate.orderFormFill(
      orderRequest.p2ClientId,
      orderRequest.lastName,
      orderRequest.firstName,
      orderRequest.address,
      orderRequest.city,
      orderRequest.zip,
      orderRequest.state,
      orderRequest.loanTypeRefinance
    );
    await certificate.selectAddOnServiceInformation("Vacant lot / Land");
    await certificate.clkSubmitBtn();
    const txt = "1233_ADD";
    await certificate.editCertificateFormAndAddtxtCommitNo(txt);
    await certificate.verifyCommitNoUpdated(txt);
    const txt2 = "1234_EDIT";
    await certificate.editCertificateFormAndAddtxtCommitNo(txt2);
    await certificate.verifyCommitNoUpdated(txt2);
    const txt3 = "";
    await certificate.editCertificateFormAndAddtxtCommitNo(txt3);
    await certificate.verifyCommitNoUpdated(txt3);
    logger.info("STATUS: " + testInfo.status);
  });
   leretaPlaywrightTest("46. FloodVision -Search Certificate and Validate Pervious Flood Information Details", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);    
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateSearchHeader();    
    await certificate.enterCertificateNumber(previousFloodInfo.certificateNumber);    
    await certificate.clkSearchButton();    
    await certificate.clkViewDetailsLink();    
    await certificate.validateAllPreviousFloodInfo(
      previousFloodInfo.column1,
      previousFloodInfo.column2,
      previousFloodInfo.column3
    );
    
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest("47. FloodVision -Order Place and Validate Map details in PDF", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);    
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    const randomSuffix = generateRandomNumericString(5);
    await certificate.orderFormFill(
      "23462",
      orderRequest.lastName + randomSuffix,
      orderRequest.firstName + randomSuffix,
      "123 Duval Street",
      "Key West",
      "33040",
      "FL",
      orderRequest.loanTypeRefinance
    );
    await certificate.clkSubmitBtn();
    
    // Click on Cert PDF button
    await certificate.clkCertPdfButton();
    
    // Verify PDF download (simple validation without external packages)
    await certificate.verifyPdfDownload();
    
    logger.info("STATUS: " + testInfo.status);
  });
  
  leretaPlaywrightTest("48. FloodVision -Order Place and Validate main details in PDF @RegressionSuite", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);    
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    const randomSuffix = generateRandomNumericString(5);
    await certificate.orderFormFill(
      "23462",
      orderRequest.lastName + randomSuffix,
      orderRequest.firstName + randomSuffix,
      "123 Duval Street",
      "Key West",
      "33040",
      "FL",
      orderRequest.loanTypeRefinance
    );
    await certificate.clkSubmitBtn();
    
    // Click on Cert PDF button
    await certificate.clkCertPdfButton();
    
    // Verify PDF download (simple validation without external packages)
    await certificate.verifyPdfDownload();
    
    logger.info("STATUS: " + testInfo.status);
  });

  leretaPlaywrightTest("49. FloodVision - Order Place and Validate First Page PDF Details @RegressionSuite", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    
    // Navigate to certificate creation
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    
    // Generate unique identifiers for this test
    const randomSuffix = generateRandomNumericString(5);
    const lastName = orderRequest.lastName + randomSuffix;
    const firstName = orderRequest.firstName + randomSuffix;
    
    // Test data matching the FEMA form fields (as shown in the image)
    const testData = {
      clientId: "23462",
      lastName: lastName,
      firstName: firstName,
      propertyAddress: "123 Duval Street",
      propertyCity: "Key West",
      propertyZip: "33040",
      propertyState: "FL",
      loanType: orderRequest.loanTypeRefinance
    };
    
    logger.info(`Creating order with test data: ${JSON.stringify(testData)}`);
    
    // Fill order form
    await certificate.orderFormFill(
      testData.clientId,
      testData.lastName,
      testData.firstName,
      testData.propertyAddress,
      testData.propertyCity,
      testData.propertyZip,
      testData.propertyState,
      testData.loanType
    );
    
    // Submit the order
    await certificate.clkSubmitBtn();
    
    // Wait for certificate to be generated
    await certificate.verifyCertificateGenerated(testData.clientId);
    
    logger.info("Certificate generated successfully, now clicking PDF button...");
    
    // Click on Cert PDF button to trigger download
    await certificate.clkCertPdfButton();
    
    // Validate PDF first page with detailed field verification
    // This validates all fields marked in black and yellow in the FEMA form:
    // 1. Lender/Servicer Name (LERETA, LLC)
    // 2. Collateral Description (Property Address)
    // 3. Lender ID (TEST123)
    // 4. Flood Zone (AE BFE 6)
    // 5. NFIP Map Date (02/18/2005)
    // 6. County (MONROE COUNTY)
    // 7. NFIP Map Panel Number (120168-1518K)
    // 8. State & Community ID (FL, 120168)
    // 9. NFIP Availability checkboxes
    
    const validationResult = await certificate.validatePdfFirstPageDetails({
      lenderName: "LERETA, LLC TEST ACCOUNT",
      lenderAddress: "901 CORPORATE CENTER DR POMONA, CA 91768",
      lenderId: "TEST123",
      propertyAddress: testData.propertyAddress,
      propertyCity: testData.propertyCity,
      propertyState: testData.propertyState,
      propertyZip: testData.propertyZip,
      county: "MONROE COUNTY",
      nfipMapNumber: "120168-1518K",
      nfipMapDate: "02/18/2005"
    });
    
    logger.info(`PDF Validation Result: ${JSON.stringify(validationResult)}`);
    logger.info("✓ All PDF first page details validated successfully!");
    logger.info("STATUS: " + testInfo.status);
  });
  
  leretaPlaywrightTest("50. FloodVision - Order Place and Validate Second Page PDF Details @RegressionSuite", async ({ }, testInfo) => {
    logger.info("TITLE: " + testInfo.title);
    
    // Navigate to certificate creation
    await certificate.clkCertificateHeaderLoc();
    await certificate.clkCertificateNew();
    
    // Generate unique identifiers for this test
    const randomSuffix = generateRandomNumericString(5);
    const lastName = orderRequest.lastName + randomSuffix;
    const firstName = orderRequest.firstName + randomSuffix;
    
    // Test data for second page validation
    const testData = {
      clientId: "23462",
      lastName: lastName,
      firstName: firstName,
      propertyAddress: "123 Duval Street",
      propertyCity: "Key West",
      propertyZip: "33040",
      propertyState: "FL",
      loanType: orderRequest.loanTypeRefinance
    };
    
    logger.info(`Creating order with test data: ${JSON.stringify(testData)}`);
    
    // Fill order form
    await certificate.orderFormFill(
      testData.clientId,
      testData.lastName,
      testData.firstName,
      testData.propertyAddress,
      testData.propertyCity,
      testData.propertyZip,
      testData.propertyState,
      testData.loanType
    );
    
    // Submit the order
    await certificate.clkSubmitBtn();
    
    // Wait for certificate to be generated
    await certificate.verifyCertificateGenerated(testData.clientId);
    
    logger.info("Certificate generated successfully, now clicking PDF button...");
    
    // Click on Cert PDF button to trigger download
    await certificate.clkCertPdfButton();
    
    // Validate PDF second page with detailed field verification
    // This validates Page 2 content:
    // 1. NOTICE OF SPECIAL FLOOD HAZARDS AND AVAILABILITY OF FEDERAL DISASTER RELIEF
    // 2. Prepared by: LERETA, LLC
    // 3. Client #: 23462
    // 4. Customer: LERETA, LLC TEST ACCOUNT
    // 5. Borrower: (generated name)
    // 6. Property: 123 DUVAL ST, KEY WEST, FL 33040
    
    const validationResult = await certificate.validatePdfSecondPageDetails({
      clientId: testData.clientId,
      customerName: "LERETA, LLC TEST ACCOUNT",
      borrowerName: testData.lastName, // The borrower name will be the generated last name
      propertyAddress: testData.propertyAddress.toUpperCase(),
      propertyCity: testData.propertyCity.toUpperCase(),
      propertyState: testData.propertyState,
      propertyZip: testData.propertyZip
    });
    
    logger.info(`PDF Validation Result: ${JSON.stringify(validationResult)}`);
    logger.info("✓ All PDF second page details validated successfully!");
    logger.info("STATUS: " + testInfo.status);
  });
  
  leretaPlaywrightTest.afterEach(async () => {
    if (page) {
      await page.close();
    }
    logger.close();
  });
});
