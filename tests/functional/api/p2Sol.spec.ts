import { ApplicationEnvironment, logger, TestScope } from "@lereta/test-automation-common";
import { leretaPlaywrightTest } from "@lereta/test-automation-framework";
import { expect } from "@playwright/test";
import SolApi from "shared/api/controllers/Sol.api";
import { embeddedDocument } from "shared/api/templates/requests/embeddedDocument.requests";

leretaPlaywrightTest.describe(`SOL ${ApplicationEnvironment.current} Tests`, { tag: "@p2-sol-api" }, () => {
  let floodCertificationIdentifier: string = "";
  let floodCertificateForCancellation: string = "";

  const loginIdentifier = process.env.SOL_LOGINIDENTIFIER!;
  const loginPassword = process.env.SOL_LOGINPASSWORD!;

  leretaPlaywrightTest.use({
    runsOn: ["uat", "prod"],
    testScope: TestScope.API,
    owner: ["flood"],
    reportTo: [""],
    applicationUnderTest: "p2Sol",
  });

  //Test case for new cert creation
  leretaPlaywrightTest("Cert Creation P2 SOL", async ({ request }) => {
    let solApi = new SolApi(request);
    const response = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: "",
      actionType: "Original",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedResponse = JSON.parse(response.body);

    const floodDetermination =
      parsedResponse.RESPONSE_GROUP.RESPONSE.RESPONSE_DATA.FLOOD_RESPONSE.FLOOD_DETERMINATION;
    floodCertificationIdentifier = floodDetermination["@FloodCertificationIdentifier"];

    const floodDeternimationObj = ApplicationEnvironment.getTestData("original", "solActionResponses") as Record<string,string>;

    //Assert flood zone determination
    expect(floodDetermination["@FloodPartialIndicator"]).toEqual(
      floodDeternimationObj.floodPartialIndicator
    );
    expect(floodDetermination["@SpecialFloodHazardAreaIndicator"]).toEqual(
      floodDeternimationObj.specialFloodHazardAreaIndicator
    );
    expect(floodDetermination["@_LifeOfLoanIndicator"]).toEqual(
      floodDeternimationObj.lifeOfLoanIndicator
    );
    expect(floodDetermination["_LOAN_INFORMATION"]).toEqual(floodDeternimationObj.loanInformation);
    expect(floodDetermination["_BUILDING_INFORMATION"]).toEqual(floodDeternimationObj.buildingInfo);
    expect(floodDetermination["_INSURANCE_INFORMATION"]).toEqual(
      floodDeternimationObj.insuranceInfo
    );
    expect(floodDetermination["_COMMUNITY_INFORMATION"]).toEqual(
      floodDeternimationObj.communityInfo
    );
    //Assert cert status
    expect(parsedResponse.RESPONSE_GROUP.RESPONSE.STATUS).toEqual(floodDeternimationObj.status);
    //Assert status code
    expect(response.ok).toBeTruthy();
  });

  //Test case for dispute action type which uses the cert from original action type
  leretaPlaywrightTest("SOL Dispute Action Type", async ({ request }) => {
    let solApi = new SolApi(request);
    const response = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: floodCertificationIdentifier,
      actionType: "Dispute",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedResponse = JSON.parse(response.body);
    const disputeStatus = parsedResponse?.RESPONSE_GROUP?.RESPONSE?.STATUS;
    expect(response.ok).toBeTruthy();
    const disputeSuccessObj = ApplicationEnvironment.getTestData("dispute", "solActionResponses");
    //Assert dispute message to validate if dispute is successful or not
    expect(disputeStatus).toEqual(disputeSuccessObj);
  });

  //Test case for change action type
  leretaPlaywrightTest("Change Action Type P2 SOL", async ({ request }) => {
    let solApi = new SolApi(request);
    const response = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: floodCertificationIdentifier,
      actionType: "Change",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedResponse = JSON.parse(response.body);
    const changeStatus = parsedResponse?.RESPONSE_GROUP?.RESPONSE?.STATUS;
    expect(response.ok).toBeTruthy();
    const changeSuccessObj = ApplicationEnvironment.getTestData("change", "solActionResponses");
    //Assert dispute message to validate if dispute is successful or not
    expect(changeStatus).toEqual(changeSuccessObj);
  });


  //Test for ReIssue Action Action type
  leretaPlaywrightTest("SOL ReIssue Action Type", async ({ request }) => {
    let solApi = new SolApi(request);
    // const parsedResponse = JSON.parse(await response.text());
    const response = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: floodCertificationIdentifier,
      actionType: "ReIssue",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedResponse = JSON.parse(response.body);
    const reissueStatus = parsedResponse?.RESPONSE_GROUP?.RESPONSE?.STATUS;
    expect(response.ok).toBeTruthy();
    const reissueSuccessObj = ApplicationEnvironment.getTestData("reissue", "solActionResponses");
    //Assert reissue message to validate if reissue is successful or not
    expect(reissueStatus).toEqual(reissueSuccessObj);
  });


  //Test for Statusquery action type
  leretaPlaywrightTest("StatusQuery P2 SOL", async ({ request }) => {
    const statusQueryCertId = ApplicationEnvironment.getTestData(
      "statusQueryCertId",
      "solCertIds"
    ) as string;
    let solApi = new SolApi(request);
    const response = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: statusQueryCertId,
      actionType: "StatusQuery",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedResponse = JSON.parse(response.body);
    const responseFloodDeternimation =
      parsedResponse?.RESPONSE_GROUP?.RESPONSE?.RESPONSE_DATA?.FLOOD_RESPONSE?.FLOOD_DETERMINATION;

    expect(response.ok).toBeTruthy();
    const floodDeternimationObj = ApplicationEnvironment.getTestData("statusQuery", "solActionResponses");
    //Assert success message to validate if statusquery is successful or not
    expect(responseFloodDeternimation).toEqual(floodDeternimationObj);
  });

   //SOL P2 Upgrade Action Type Test Case
  leretaPlaywrightTest("SOL Upgrade Action Type", async ({ request }) => {
    let floodCertificationIdentifierForUpgrade: string = "";
    let solApi = new SolApi(request);
    const createResponse = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: "",
      actionType: "Original",
      certType: "B",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedCreateResponse = JSON.parse(createResponse.body);

    const floodDetermination =
      parsedCreateResponse.RESPONSE_GROUP.RESPONSE.RESPONSE_DATA.FLOOD_RESPONSE.FLOOD_DETERMINATION;
    //logger.info(floodDetermination)
    floodCertificationIdentifierForUpgrade = floodDetermination["@FloodCertificationIdentifier"];

    floodCertificateForCancellation = floodCertificationIdentifierForUpgrade;

    const upgradeResponse = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: floodCertificationIdentifierForUpgrade,
      actionType: "Upgrade",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedUpgradeResponse = JSON.parse(upgradeResponse.body);

    const upgradeStatus = parsedUpgradeResponse?.RESPONSE_GROUP?.RESPONSE?.STATUS;

    // expect(parsedCreateResponse.ok).toBeTruthy();

    const upgradeSuccessObj = ApplicationEnvironment.getTestData("upgrade", "solActionResponses");
    // //Assert dispute message to validate if dispute is successful or not
    expect(upgradeStatus).toEqual(upgradeSuccessObj);

  });


  //Test for cancellation action type
  leretaPlaywrightTest("SOL Cancellation Action Type", async ({ request }) => {
    logger.info("Certificate Id for Cancellation:", floodCertificationIdentifier);
    let solApi = new SolApi(request);
    const response = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: floodCertificateForCancellation,
      actionType: "Cancellation",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedResponse = JSON.parse(response.body);
    const cancellationStatus = parsedResponse?.RESPONSE_GROUP?.RESPONSE?.STATUS;
    expect(response.ok).toBeTruthy();
    const cancellationSuccessObj = ApplicationEnvironment.getTestData("cancellation", "solActionResponses");
    //Assert cancellation message to validate if cancellation is successful or not
    expect(cancellationStatus).toEqual(cancellationSuccessObj);
  });


  //Test case for creating an incomplete cert
  leretaPlaywrightTest("Incomplete Cert Creation P2 SOL", async ({ request }) => {
    let solApi = new SolApi(request);
    const response = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: "",
      actionType: "Original",
      certType: "L",
      streetAddress: "POIUY E MCEWEN DR",
    });
    const parsedResponse = JSON.parse(response.body);

    const floodDetermination =
      parsedResponse.RESPONSE_GROUP.RESPONSE.RESPONSE_DATA.FLOOD_RESPONSE.FLOOD_DETERMINATION;
    floodCertificationIdentifier = floodDetermination["@FloodCertificationIdentifier"];

    console.log("SOL Flood Determination =>", floodDetermination);

    const status = ApplicationEnvironment.getTestData("originalIncomplete", "solActionResponses") as Record<string,string>;

    //Assert cert status
    expect(parsedResponse.RESPONSE_GROUP.RESPONSE.STATUS).toEqual(status);
    //Assert status code
    expect(response.ok).toBeTruthy();
  });


  //Test for Statusquery action type
  leretaPlaywrightTest("StatusQuery for Cancelled Cert P2 SOL", async ({ request }) => {
    const statusQueryCertId = ApplicationEnvironment.getTestData(
      "statusQueryCancelledCertId",
      "solCertIds"
    ) as string;
    let solApi = new SolApi(request);
    const response = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: statusQueryCertId,
      actionType: "StatusQuery",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedResponse = JSON.parse(response.body);
    const statusqueryCanceleldStatus = parsedResponse?.RESPONSE_GROUP?.RESPONSE?.STATUS;
    expect(response.ok).toBeTruthy();
    const statusqueryCancelledObj = ApplicationEnvironment.getTestData("statusqueryCancelled", "solActionResponses");
    //Assert dispute message to validate if dispute is successful or not
    expect(statusqueryCancelledObj).toEqual(statusqueryCanceleldStatus);
  });


  //Test for Statusquery action type
  leretaPlaywrightTest("StatusQuery for Incomplete Cert P2 SOL", async ({ request }) => {
    const statusQueryCertId = ApplicationEnvironment.getTestData(
      "statusQueryManualCertId",
      "solCertIds"
    ) as string;
    let solApi = new SolApi(request);
    const response = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: statusQueryCertId,
      actionType: "StatusQuery",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedResponse = JSON.parse(response.body);
    const statusqueryCanceleldStatus = parsedResponse?.RESPONSE_GROUP?.RESPONSE?.STATUS;
    expect(response.ok).toBeTruthy();
    const statusqueryCancelledObj = ApplicationEnvironment.getTestData("statusqueryManual", "solActionResponses");
    //Assert dispute message to validate if dispute is successful or not
    expect(statusqueryCancelledObj).toEqual(statusqueryCanceleldStatus);
  });

  //Test for SOL Request with Document Attached - Auto
  leretaPlaywrightTest("SOL Request with Document Attached - Auto", async ({ request }) => {
    let solApi = new SolApi(request);
    const response = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: "",
      actionType: "Original",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
      withDocument: true,
      embeddedDocument: embeddedDocument,
      city: "FRANKLIN",
      state: "TN",
      postalCode: "37067",
    });

    const parsedResponse = JSON.parse(response.body);
    const floodDetermination =
      parsedResponse.RESPONSE_GROUP.RESPONSE.RESPONSE_DATA.FLOOD_RESPONSE.FLOOD_DETERMINATION;
    const floodCertificationIdentifier = floodDetermination["@FloodCertificationIdentifier"];

    //Assert status code
    expect(response.ok).toBeTruthy();
    expect(floodCertificationIdentifier).toBeTruthy();

    //Assert success status
    const status = parsedResponse.RESPONSE_GROUP.RESPONSE.STATUS;
    const expectedStatus = ApplicationEnvironment.getTestData(
      "autoWithDocument",
      "solActionResponses"
    ) as Record<string, string>;

    expect(status).toEqual(expectedStatus);

    //Assert embedded file is present with Base64 encoding
    const embeddedFile = parsedResponse.RESPONSE_GROUP.RESPONSE.RESPONSE_DATA.FLOOD_RESPONSE.EMBEDDED_FILE;
    expect(embeddedFile).toBeTruthy();
    expect(embeddedFile["@_EncodingType"]).toEqual("Base64");
  });

  //Test for SOL Request with Document Attached - Manual
  leretaPlaywrightTest("SOL Request with Document Attached - Manual", async ({ request }) => {
    let solApi = new SolApi(request);
    const response = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: "",
      actionType: "Original",
      certType: "L",
      streetAddress: "1125 Test st",
      withDocument: true,
      embeddedDocument: embeddedDocument,
      city: "FRANKLIN",
      state: "TN",
      postalCode: "37067",
    });

    const parsedResponse = JSON.parse(response.body);
    const floodDetermination =
      parsedResponse.RESPONSE_GROUP.RESPONSE.RESPONSE_DATA.FLOOD_RESPONSE.FLOOD_DETERMINATION;
    const floodCertificationIdentifier = floodDetermination["@FloodCertificationIdentifier"];

    //Assert status code
    expect(response.ok).toBeTruthy();
    expect(floodCertificationIdentifier).toBeTruthy();

    //Assert manual research status
    const status = parsedResponse.RESPONSE_GROUP.RESPONSE.STATUS;
    const expectedStatus = ApplicationEnvironment.getTestData(
      "manualWithDocument",
      "solActionResponses"
    ) as Record<string, string>;
    expect(status).toEqual(expectedStatus);

    //Assert embedded file is NOT present in manual response
    expect(response.body).not.toContain('EMBEDDED_FILE');
  });

  //Test case for cert creation with invalid zip
  leretaPlaywrightTest("Cert Creation - Invalid Zip P2 SOL", async ({ request }) => {
    let solApi = new SolApi(request);
    const response = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: "",
      actionType: "Original",
      certType: "L",
      streetAddress: "137 Teaticket Hwy",
      withDocument: true,
      city: "East Falmouth",
      state: "MA",
      postalCode: "78451",
    });
    const parsedResponse = JSON.parse(response.body);

    const floodDetermination =
      parsedResponse.RESPONSE_GROUP.RESPONSE.RESPONSE_DATA.FLOOD_RESPONSE.FLOOD_DETERMINATION;
    floodCertificationIdentifier = floodDetermination["@FloodCertificationIdentifier"];

    const invalidZipCertStatusObj = ApplicationEnvironment.getTestData("certCreationInvalidZip", "solActionResponses") as Record<string,string>;

    //Assert cert status
    expect(parsedResponse.RESPONSE_GROUP.RESPONSE.STATUS).toEqual(invalidZipCertStatusObj);
    //Assert status code
    expect(response.ok).toBeTruthy();
  });

  //Test for ReIssue Action Action type
  leretaPlaywrightTest("SOL ReIssue Action Type - Basic Cert", async ({ request }) => {
    let solApi = new SolApi(request);
    const reissueBasicCertId = ApplicationEnvironment.getTestData(
      "reissueBasicCert",
      "solCertIds"
    ) as string;
    // const parsedResponse = JSON.parse(await response.text());
    const response = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: reissueBasicCertId,
      actionType: "ReIssue",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedResponse = JSON.parse(response.body);
    const reissueStatus = parsedResponse?.RESPONSE_GROUP?.RESPONSE?.STATUS;
    expect(response.ok).toBeTruthy();
    const reissueSuccessObj = ApplicationEnvironment.getTestData("reissueBasicCert", "solActionResponses");
    //Assert reissue message to validate if reissue is successful or not
    expect(reissueStatus).toEqual(reissueSuccessObj);
  });

  leretaPlaywrightTest("SOL Upgrade LOL Cert", async ({ request }) => {

    let solApi = new SolApi(request);

    //floodCertificateForCancellation = floodCertificationIdentifierForUpgrade;
    const lolUpgradeCert = ApplicationEnvironment.getTestData(
      "upgradeLolCert",
      "solCertIds"
    ) as string;
    const upgradeResponse = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: lolUpgradeCert,
      actionType: "Upgrade",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedUpgradeResponse = JSON.parse(upgradeResponse.body);

    const upgradeStatus = parsedUpgradeResponse?.RESPONSE_GROUP?.RESPONSE?.STATUS;
    console.log ("Upgrade response from API =>", upgradeStatus);

    // expect(parsedCreateResponse.ok).toBeTruthy();

    const upgradeLolCertObj = ApplicationEnvironment.getTestData("upgradeLolCertStatus", "solActionResponses");
    // //Assert dispute message to validate if dispute is successful or not
    expect(upgradeStatus).toEqual(upgradeLolCertObj);

  });

  //Test case for new cert creation
  leretaPlaywrightTest("Dispute already disputed cert - SOL", async ({ request }) => {
    let solApi = new SolApi(request);
    const response = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: "",
      actionType: "Original",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedResponse = JSON.parse(response.body);

    const floodDetermination =
      parsedResponse.RESPONSE_GROUP.RESPONSE.RESPONSE_DATA.FLOOD_RESPONSE.FLOOD_DETERMINATION;
    let floodDisputeCertificationIdentifier = floodDetermination["@FloodCertificationIdentifier"];
    console.log("Flood determination =>", floodDetermination);
    console.log("Flood certnumber =>", floodDisputeCertificationIdentifier);

    //Now disputing the cert which is created above

    const disputeResponse = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: floodDisputeCertificationIdentifier,
      actionType: "Dispute",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedDisputeResponse = JSON.parse(disputeResponse.body);
    const disputeStatus = parsedDisputeResponse?.RESPONSE_GROUP?.RESPONSE?.STATUS;
    expect(response.ok).toBeTruthy();
    const disputeSuccessObj = ApplicationEnvironment.getTestData("dispute", "solActionResponses");
    //Assert dispute message to validate if dispute is successful or not
    expect(disputeStatus).toEqual(disputeSuccessObj);

    //Now trying to dispute the cert again. This must not dispute the cert
    const disputedResponse = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: floodDisputeCertificationIdentifier,
      actionType: "Dispute",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedDisputedResponse = JSON.parse(disputedResponse.body);
    const disputedStatus = parsedDisputedResponse?.RESPONSE_GROUP?.RESPONSE?.STATUS;

    expect(response.ok).toBeTruthy();
    const disputedSuccessObj = ApplicationEnvironment.getTestData("disputedCertStatus", "solActionResponses");
    //Assert dispute message to validate if dispute is successful or not
    expect(disputedStatus).toEqual(disputedSuccessObj);

    //Now cancelling the cert so that this cert does not sit in dispute queue on FV
       const responseCancellation = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: floodDisputeCertificationIdentifier,
      actionType: "Cancellation",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });

    const parsedCancellationResponse = JSON.parse(responseCancellation.body);
    const cancellationStatus = parsedCancellationResponse?.RESPONSE_GROUP?.RESPONSE?.STATUS;
    expect(response.ok).toBeTruthy();
    const cancellationSuccessObj = ApplicationEnvironment.getTestData("cancellation", "solActionResponses");
    //Assert cancellation message to validate if cancellation is successful or not
    expect(cancellationStatus).toEqual(cancellationSuccessObj);

  });

  //Test for cancellation action type
  leretaPlaywrightTest("SOL Cancellation - Already Cancelled Cert", async ({ request }) => {
    logger.info("Certificate Id for Cancellation:", floodCertificationIdentifier);
    let solApi = new SolApi(request);

    const cancelledCertId = ApplicationEnvironment.getTestData(
      "cancelledCert",
      "solCertIds"
    ) as string;
    const response = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: cancelledCertId,
      actionType: "Cancellation",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedResponse = JSON.parse(response.body);
    const cancellationStatus = parsedResponse?.RESPONSE_GROUP?.RESPONSE?.STATUS;
    expect(response.ok).toBeTruthy();
    const cancellationSuccessObj = ApplicationEnvironment.getTestData("cancellation", "solActionResponses");
    //Assert cancellation message to validate if cancellation is successful or not
    expect(cancellationStatus).toEqual(cancellationSuccessObj);
  });

  //Execute change action type for cancelled cert
  leretaPlaywrightTest("SOL Change - Cancelled Cert", async ({ request }) => {
    const cancelledChangeCert = ApplicationEnvironment.getTestData(
      "changeCancelledCert",
      "solCertIds"
    ) as string;
    let solApi = new SolApi(request);
    const response = await solApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: cancelledChangeCert,
      actionType: "Change",
      certType: "L",
      streetAddress: "2225 E MCEWEN DR",
    });
    const parsedResponse = JSON.parse(response.body);
    const changeStatus = parsedResponse?.RESPONSE_GROUP?.RESPONSE?.STATUS;
    expect(response.ok).toBeTruthy();
    const changeSuccessObj = ApplicationEnvironment.getTestData("changeCancelledCert", "solActionResponses");
    //Assert reissue message to validate if reissue is successful or not
    expect(changeStatus).toEqual(changeSuccessObj);
  });
});
