import { expect } from "@playwright/test";
import { ApplicationEnvironment, logger, TestScope } from "@lereta/test-automation-common";
import { leretaPlaywrightTest } from "@lereta/test-automation-framework";
import xml2js from "xml2js";
import WellsApi from "shared/api/controllers/Wells.api";
import { mfWellsStatusQueryCertData, embeddedDocument } from "shared/api/templates/requests/mfWllsPayload.requests";

leretaPlaywrightTest.describe("MF-WELLS Tests", { tag: "@mf-wells-api" }, () => {
  let floodCertificationIdentifier: string = "";
  const loginIdentifier = process.env.WELLS_LOGINIDENTIFIER!;
  const loginPassword = process.env.WELLS_LOGINPASSWORD!;
  // const loginIdentifier = process.env.WELLS_PROD_LOGINIDENTIFIER!;
  // const loginPassword = process.env.WELLS_PROD_LOGINPASSWORD!;
  //WELL Prod cert Creation Test
  leretaPlaywrightTest.use({
    runsOn: ["uat","prod"],
    testScope: TestScope.API,
    owner: ["flood"],
    reportTo: [""],
    applicationUnderTest: "mfWells",
  });
  leretaPlaywrightTest("Cert Creation MF WELLS", async ({ request }) => {
    let wellsApi = new WellsApi(request);
    const response = await wellsApi.createCert({
      loginIdentifier,
      loginPassword,
      certNum: null ,
      actionType: "Original",
      certType: "B",
    });
    
    const actualFloodDetermination = response.actualFloodDetermination;
    console.log(actualFloodDetermination);
    //Assert status code
    
    await expect(response.ok).toEqual(true);
    
    floodCertificationIdentifier = actualFloodDetermination["FloodCertificationIdentifier"];
 
    const expectedFloodDetermination = ApplicationEnvironment.getTestData(
      "original",
      "mfWellsActionResponses"
    ) as Record<string, string>; //Assert cert status
 
    expect(actualFloodDetermination["_LOAN_INFORMATION"]).toEqual(
      expectedFloodDetermination.loanInformation
    );

    expect(actualFloodDetermination["_BUILDING_INFORMATION"]).toEqual(
      expectedFloodDetermination.buildingInfo
    );

    expect(actualFloodDetermination["_INSURANCE_INFORMATION"]).toEqual(
      expectedFloodDetermination.insuranceInfo
    );

    expect(actualFloodDetermination["_COMMUNITY_INFORMATION"]).toEqual(
      expectedFloodDetermination.communityInfo
    );
  });


  leretaPlaywrightTest("StatusQuery MF WELLS", async ({ request }) => {
    let wellsApi = new WellsApi(request);
    const expectedFloodDetermination = ApplicationEnvironment.getTestData(
      "statusQuery",
      "mfWellsActionResponses"
    ) as Record<string, string>;

    const certNumber = mfWellsStatusQueryCertData[ApplicationEnvironment.current].statusQueryCertId;

    const response = await wellsApi.createCert({
      loginIdentifier,
      loginPassword,
      certNum: certNumber,
      actionType: "StatusQuery",
      certType: "B",
    });
    
    expect(response).toBeTruthy();
    const actualFloodDetermination = response.actualFloodDetermination;

    expect(actualFloodDetermination).toEqual(expectedFloodDetermination);
  });


leretaPlaywrightTest("Wells Request with Document Attached - Auto", async ({ request }) => {
    let wellsApi = new WellsApi(request);

    const response = await wellsApi.createCert({
      loginIdentifier,
      loginPassword,
      certNum: null,
      actionType: "Original",
      certType: "B",
      withDocument: true,
      embeddedDocument: embeddedDocument,
      streetAddress: "701 Oak Street,",
      city: "BROCKTON",
      state: "MA",
      postalCode: "02301",
    });
    
    const actualFloodDetermination = response.actualFloodDetermination;
    
    //Assert status code
    await expect(response.ok).toEqual(true);
    
    const floodCertificationIdentifier = actualFloodDetermination["FloodCertificationIdentifier"];
    expect(floodCertificationIdentifier).toBeTruthy();
    
    //Assert success status
    const responseBody = response.body.toString();
    
    const parsedResponse = await xml2js.parseStringPromise(responseBody, {
      explicitArray: false,
      mergeAttrs: true,
    });
    
    const status = parsedResponse.RESPONSE_GROUP.RESPONSE.STATUS;
    
    const expectedStatus = ApplicationEnvironment.getTestData(
      "autoWithDocument",
      "mfWellsActionResponses"
    ) as Record<string, string>;
    
    expect(status).toEqual(expectedStatus);
    
    //Assert embedded file is present with Base64 encoding
    const embeddedFile = parsedResponse.RESPONSE_GROUP.RESPONSE.RESPONSE_DATA.FLOOD_RESPONSE.EMBEDDED_FILE;
    expect(embeddedFile).toBeTruthy();
    expect(embeddedFile._EncodingType).toEqual("Base64");
    
  });

  leretaPlaywrightTest("Wells Request with Document Attached - Manual", async ({ request }) => {
    let wellsApi = new WellsApi(request);

    const response = await wellsApi.createCert({
      loginIdentifier,
      loginPassword,
      certNum: null,
      actionType: "Original",
      certType: "B",
      withDocument: true,
      embeddedDocument: embeddedDocument,
      streetAddress: "1125 Test st,",
      city: "FRANKLIN",
      state: "TN",
      postalCode: "37067",
    });
    
    const actualFloodDetermination = response.actualFloodDetermination;
    
    //Assert status code
    await expect(response.ok).toEqual(true);
    
    const floodCertificationIdentifier = actualFloodDetermination["FloodCertificationIdentifier"];
    expect(floodCertificationIdentifier).toBeTruthy();
    
    //Assert manual research status
    const responseBody = response.body.toString();
    const parsedResponse = await xml2js.parseStringPromise(responseBody, {
      explicitArray: false,
      mergeAttrs: true,
    });
    
    const status = parsedResponse.RESPONSE_GROUP.RESPONSE.STATUS;
    
    const expectedStatus = ApplicationEnvironment.getTestData(
      "manualWithDocument",
      "mfWellsActionResponses"
    ) as Record<string, string>;
    expect(status).toEqual(expectedStatus);
    
    //Assert embedded file is NOT present in manual response
    expect(responseBody).not.toContain('EMBEDDED_FILE');
    
  });


  leretaPlaywrightTest("Cancellation MF WELLS", async ({ request }) => {
    let wellsApi = new WellsApi(request);
    const expectedCancellationStatus = ApplicationEnvironment.getTestData(
      "cancellation",
      "mfWellsActionResponses"
    ) as Record<string, string>;

    const responseNewCert = await wellsApi.createCancellationCert({
      loginIdentifier,
      loginPassword,
      certNum: null ,
      actionType: "Original",
      certType: "B",
    });

    const actualFloodDeterminationNewCert = responseNewCert.actualFloodDetermination;

    //Assert status code
    await expect(responseNewCert.ok).toEqual(true);

    const certNumber = Number(actualFloodDeterminationNewCert["FloodCertificationIdentifier"]);

      const response = await wellsApi.certOperations({
        loginIdentifier,
        loginPassword,
        certNumber: certNumber,
        actionType: `Cancellation`,
        certType: "B",
      });
      expect(response.ok).toBeTruthy();

      const status =
      response.body.RESPONSE_GROUP.RESPONSE.STATUS

      //Assert change message to validate if change is successful or not
      expect(status).toEqual(expectedCancellationStatus);
    });
});
