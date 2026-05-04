import { expect } from "@playwright/test";
import { ApplicationEnvironment, TestScope } from "@lereta/test-automation-common";
import { leretaPlaywrightTest } from "@lereta/test-automation-framework";
import CtlApi from "shared/api/controllers/Ctl.api";
import { p2CtlStatusQueryCertData } from "shared/api/templates/requests/p2CtlPayload.requests";

leretaPlaywrightTest.describe("CTL P2 API Tests", () => {
  let floodCertificationIdentifier: string = "";
  const loginIdentifier = process.env.CTLP2_LOGINIDENTIFIER!;
  const loginPassword = process.env.CTLP2_LOGINPASSWORD!;
  leretaPlaywrightTest.use({
    runsOn: ["uat"],
    testScope: TestScope.API,
    owner: ["flood"],
    reportTo: [""],
    applicationUnderTest: "p2Ctl",
  });

  leretaPlaywrightTest("Cert Creation P2 CTL", async ({ request }) => {
    let ctlApi = new CtlApi(request);
    const response = await ctlApi.createCert({
      loginIdentifier,
      loginPassword,
      certNum: null,
      actionType: "Original",
      certType: "L",
    });
    const actualFloodDetermination = response.actualFloodDetermination;

    await expect(response.ok).toEqual(true);

    floodCertificationIdentifier = actualFloodDetermination["FloodCertificationIdentifier"];

    const expectedFloodDetermination = ApplicationEnvironment.getTestData(
      "original",
      "p2CtlActionResponses"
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


  leretaPlaywrightTest("StatusQuery P2 CTL", async ({ request }) => {
    const ctlApi = new CtlApi(request);

    const expectedFloodDetermination = ApplicationEnvironment.getTestData(
      "statusQuery",
      "p2CtlActionResponses"
    ) as Record<string, string>;

    const certNumber =
      p2CtlStatusQueryCertData[ApplicationEnvironment.current]
        .statusQueryCertId;

    const response = await ctlApi.createCert({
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


  leretaPlaywrightTest("Cancellation P2 CTL", async ({ request }) => {
    let ctlApi = new CtlApi(request);
    const expectedCancellationStatus = ApplicationEnvironment.getTestData(
      "cancellation",
      "p2CtlActionResponses"
    ) as Record<string, string>;

    const responseNewCert = await ctlApi.createCert({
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

    const response = await ctlApi.certOperations({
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
