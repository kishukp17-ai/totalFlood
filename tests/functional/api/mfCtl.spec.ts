import { expect } from "@playwright/test";
import CtlApi from "shared/api/controllers/Ctl.api";
import { leretaPlaywrightTest } from "@lereta/test-automation-framework";
import { ApplicationEnvironment, TestScope } from "@lereta/test-automation-common";
import { mfCtlStatusQueryCertData } from "shared/api/templates/requests/mfCtlPayload.requests";

leretaPlaywrightTest.describe("MF-CTL Tests", () => {
  let floodCertificationIdentifier: string = "";

  const loginIdentifier = process.env.CTLMF_LOGINIDENTIFIER!;
  const loginPassword = process.env.CTLMF_LOGINPASSWORD!;
  leretaPlaywrightTest.use({
    runsOn: ["uat"],
    testScope: TestScope.API,
    owner: ["flood"],
    reportTo: [""],
    applicationUnderTest: "mfCtl",
  });

  //MF CTL Cert creation test
  leretaPlaywrightTest("Cert Creation MF CTL", async ({ request }) => {
    let ctlApi = new CtlApi(request);
    const response = await ctlApi.createMfCtlCert({
      loginIdentifier,
      loginPassword,
      certNum: null,
      actionType: "Original",
      certType: "L",
    });
    const actualFloodDetermination = response.actualFloodDetermination;

    console.log("MF CTL flood determination =>", actualFloodDetermination);

    await expect(response.ok).toEqual(true);

    floodCertificationIdentifier = actualFloodDetermination["FloodCertificationIdentifier"];

    const expectedFloodDetermination = ApplicationEnvironment.getTestData(
      "original",
      "mfCtlActionResponses"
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

  //MF CTL Status query test
  leretaPlaywrightTest("StatusQuery MF CTL", async ({ request }) => {
    const ctlApi = new CtlApi(request);

    const expectedFloodDetermination = ApplicationEnvironment.getTestData(
      "statusQuery",
      "mfCtlActionResponses"
    ) as Record<string, string>;

    const certNumber =
      mfCtlStatusQueryCertData[ApplicationEnvironment.current]
        .statusQueryCertId;

    const response = await ctlApi.createMfCtlCert({
      loginIdentifier,
      loginPassword,
      certNum: certNumber,
      actionType: "StatusQuery",
      certType: "L",
    });

    expect(response).toBeTruthy();

    const actualFloodDetermination = response.actualFloodDetermination;


    console.log("Flood determination from statusquery test =>", actualFloodDetermination);

    expect(actualFloodDetermination).toEqual(expectedFloodDetermination);
  });

  // //MF CTL ReIssue test
  // leretaPlaywrightTest("ReIssue MF CTL", async ({ request }) => {
  //   let ctlApi = new CtlApi(request);
  //   const response = await ctlApi.createCert({
  //     loginIdentifier,
  //     loginPassword,
  //     certNumber: "",
  //     actionType: "ReIssue",
  //   });
  //   const actualfloodDetermination =
  //     response.body?.RESPONSE_GROUP?.RESPONSE?.RESPONSE_DATA?.FLOOD_RESPONSE?.FLOOD_DETERMINATION;
  //   const expectedFloodDetermination = ApplicationEnvironment.getTestData(
  //     "reissue",
  //     "mfCtlActionResponses"
  //   ) as Record<string, string>;

  //   expect(response.ok).toBeTruthy();

  //   //Assert reissue message to validate if reissue is successful or not
  //   expect(actualfloodDetermination).toEqual(expectedFloodDetermination);
  // });

  // //MF CTL Upgrade test
  // leretaPlaywrightTest("Upgrade MF CTL", async ({ request }) => {
  //   let ctlApi = new CtlApi(request);
  //   const response = await ctlApi.createCert({
  //     loginIdentifier,
  //     loginPassword,
  //     certNumber: "",
  //     actionType: "Upgrade",
  //   });
  //   const expectedFloodDeterminationStatus = ApplicationEnvironment.getTestData(
  //     "reissue",
  //     "mfCtlActionResponses"
  //   ) as Record<string, string>;
  //   const actualFloodDeterminationStatus = response.body?.RESPONSE_GROUP?.RESPONSE?.STATUS;
  //   expect(response.ok).toBeTruthy();
  //   expect(expectedFloodDeterminationStatus).toEqual(actualFloodDeterminationStatus);
  // });

  //MF CTL Cancellation test
  leretaPlaywrightTest("Cancellation MF CTL", async ({ request }) => {
    let ctlApi = new CtlApi(request);
    const expectedCancellationStatus = ApplicationEnvironment.getTestData(
      "cancellation",
      "mfCtlActionResponses"
    ) as Record<string, string>;

    const responseNewCert = await ctlApi.createMfCtlCert({
      loginIdentifier,
      loginPassword,
      certNum: null,
      actionType: "Original",
      certType: "L",
    });

    const actualFloodDeterminationNewCert = responseNewCert.actualFloodDetermination;

    //Assert status code
    await expect(responseNewCert.ok).toEqual(true);

    const certNumber = Number(actualFloodDeterminationNewCert["FloodCertificationIdentifier"]);

    const response = await ctlApi.certOperationsMfCtl({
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
