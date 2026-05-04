import { ApplicationEnvironment, TestScope } from "@lereta/test-automation-common";
import { leretaPlaywrightTest } from "@lereta/test-automation-framework";
import { expect } from "@playwright/test";
import FamApi from "shared/api/controllers/Fam.api";

leretaPlaywrightTest.describe("FAM MF Tests", () => {
  let floodCertificationIdentifier: string = "";

  const loginIdentifier = process.env.FAMMF_LOGINIDENTIFIER!;
  const loginPassword = process.env.FAMMF_LOGINPASSWORD!;
  leretaPlaywrightTest.use({
    runsOn: ["uat"],
    testScope: TestScope.API,
    owner: ["flood"],
    reportTo: [""],
    applicationUnderTest: "mfFam",
  });
  //FAM MF Cert Creation Test
  leretaPlaywrightTest("Cert Creation MF FAM", async ({ request }) => {
    let famApi = new FamApi(request);
    const response = await famApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: "",
      actionType: "Original",
      certType: "L",
    });
    const parsedResponse = JSON.parse(response.body);

    console.log("FAM MF PARSED RESPONSE =>", parsedResponse);

    const floodDetermination =
      parsedResponse.RESPONSE_GROUP.RESPONSE.RESPONSE_DATA.FLOOD_RESPONSE.FLOOD_DETERMINATION;
    floodCertificationIdentifier = floodDetermination["@FloodCertificationIdentifier"];

    console.log("FAM MF Flood Determination =>", floodDetermination);

    const floodDeternimationObj = ApplicationEnvironment.getTestData("original", "mfFamActionResponses") as Record<string, string>;

    //Assert flood zone determination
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


  //Test for Statusquery action type
  leretaPlaywrightTest("StatusQuery MF FAM", async ({ request }) => {
    const statusQueryCertId = ApplicationEnvironment.getTestData(
      "statusQueryCertId",
      "mfFamCertIDs"
    ) as string;
    let famApi = new FamApi(request);
    const response = await famApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: statusQueryCertId,
      actionType: "StatusQuery",
      certType: "L",
    });
    console.log("Statusquery FAM MF cert =>", statusQueryCertId);
    const parsedResponse = JSON.parse(response.body);
    const responseFloodDeternimation =
      parsedResponse?.RESPONSE_GROUP?.RESPONSE?.RESPONSE_DATA?.FLOOD_RESPONSE?.FLOOD_DETERMINATION;
    expect(response.ok).toBeTruthy();
    const floodDeternimationObj = ApplicationEnvironment.getTestData("statusQuery", "mfFamActionResponses");
    //Assert success message to validate if statusquery is successful or not
    expect(responseFloodDeternimation).toEqual(floodDeternimationObj);
  });

  //Test for cancellation action type
  leretaPlaywrightTest("Cancellation MF FAM", async ({ request }) => {
    let famApi = new FamApi(request);
    const response = await famApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: "",
      actionType: "Original",
      certType: "L",
    });
    const parsedResponse = JSON.parse(response.body);

    console.log("FAM MF PARSED RESPONSE =>", parsedResponse);

    const floodDetermination =
      parsedResponse.RESPONSE_GROUP.RESPONSE.RESPONSE_DATA.FLOOD_RESPONSE.FLOOD_DETERMINATION;
    const floodCancellationCert = floodDetermination["@FloodCertificationIdentifier"];

    const responseCancellatin = await famApi.createCert({
      loginIdentifier,
      loginPassword,
      certNumber: floodCancellationCert,
      actionType: "Cancellation",
      certType: "L",
    });
    const parsedCancellationResponse = JSON.parse(response.body);
    const cancellationStatus = parsedResponse?.RESPONSE_GROUP?.RESPONSE?.STATUS;
    expect(response.ok).toBeTruthy();
    const cancellationSuccessObj = ApplicationEnvironment.getTestData("cancellation", "mfFamActionResponses");
    //Assert cancellation message to validate if cancellation is successful or not
    expect(cancellationStatus).toEqual(cancellationSuccessObj);
  });

});
