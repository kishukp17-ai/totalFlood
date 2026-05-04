import { APIRequestContext, expect } from "@playwright/test";
import { ArtilleryTestInfo, PlaywrightTestInfo } from "@lereta/test-automation-common";
import winston from "winston";
import FamUatApi from "shared/api/controllers/Fam.api";
export async function searchForTerm(args: {
  searchType: string;
  request: APIRequestContext;
  logger: winston.Logger;
  testInfo: ArtilleryTestInfo | PlaywrightTestInfo;
}) {
  const { testInfo, searchType, request, logger } = args;
  const searchTerm = "tosearch";
  testInfo instanceof ArtilleryTestInfo && testInfo.addTestData("searchTerm", searchTerm);
  testInfo instanceof PlaywrightTestInfo && testInfo.addTestData("searchTerm", searchTerm);

  const globalSearchApi = new FamUatApi(request);
  //const requestBody = globalSearchApi.famUat(searchTerm); // this is an example
  const requestBody = globalSearchApi.createCert({
    loginIdentifier:"",
    loginPassword:"",
    certNumber:searchTerm,
    actionType: "Original",
    certType:"L",
  });

  const response =
    testInfo instanceof ArtilleryTestInfo
      ? await testInfo.addEventDuration(requestBody)
      : await requestBody;
  logger.info(`Response status: ${response.status}`);
  expect(response.ok).toBeTruthy();
  const responseBody = await response.responseBody;
  if (searchType === "noResult") {
    expect(responseBody).toHaveLength(0);
    return;
  }

  expect(
    responseBody.length,
    `The search didn't haver results. "searchTerm":${searchTerm}}`
  ).toBeGreaterThanOrEqual(1);
}
