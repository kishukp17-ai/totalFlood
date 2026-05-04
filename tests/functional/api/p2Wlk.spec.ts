import { expect } from "@playwright/test";
import { leretaPlaywrightTest } from "@lereta/test-automation-framework";
import { ApplicationEnvironment, TestScope } from "@lereta/test-automation-common";
import WlkApi from "shared/api/controllers/Wlk.api";
import { p2WlkStatusQueryCertData } from "shared/api/templates/requests/p2WlkPayload.request";

leretaPlaywrightTest.describe("WLK Tests", () => {
  let floodCertificationIdentifier: string = "";

  const loginIdentifier = process.env.WLK_LOGINIDENTIFIER!;
  const loginPassword = process.env.Wlk_LOGINIPASSWORD!;
  leretaPlaywrightTest.use({
    runsOn: ["uat"],
    testScope: TestScope.API,
    owner: ["flood"],
    reportTo: [""],
    applicationUnderTest: "p2Wlk",
  });
  //TWLK P2 new cert creation
  leretaPlaywrightTest("Cert Creation P2 WLK", async ({ request }) => {
    let wlkApi = new WlkApi(request);
    const response = await wlkApi.createCert({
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
      "p2WlkActionResponses"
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

  //WLK Statusquery
    leretaPlaywrightTest("StatusQuery P2 WLK", async ({ request }) => {
      let wlkApi = new WlkApi(request);
      const expectedFloodDetermination = ApplicationEnvironment.getTestData(
        "statusQuery",
        "p2WlkActionResponses"
      ) as Record<string, string>;
  
      const certNumber = p2WlkStatusQueryCertData[ApplicationEnvironment.current].statusQueryCertId;
  
      const response = await wlkApi.createCert({
        loginIdentifier,
        loginPassword,
        certNum: certNumber,
        actionType: "StatusQuery",
        certType: "L",
      });
      
      expect(response).toBeTruthy();
      const actualFloodDetermination = response.actualFloodDetermination;
  
      expect(actualFloodDetermination).toEqual(expectedFloodDetermination);
    });
  

  //WLK UAT Cancellation test
  leretaPlaywrightTest("Cancellation P2 WLK", async ({ request }) => {
      let wlkApi = new WlkApi(request);
      const expectedCancellationStatus = ApplicationEnvironment.getTestData(
        "cancellation",
        "p2WlkActionResponses"
      ) as Record<string, string>;
  
     const responseNewCert = await wlkApi.createCert({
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
  
        const response = await wlkApi.certOperations({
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
