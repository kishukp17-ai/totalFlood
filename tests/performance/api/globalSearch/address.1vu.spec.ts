import { defaultArtilleryConfig } from "tests/performance/defaultArtilleryConfig";
import { ArtilleryConfigBuilder, TestScope } from "@lereta/test-automation-common";
import { leretaArtilleryTest } from "@lereta/test-automation-framework";
import { searchForTerm } from "./globalSearch";

export const config = new ArtilleryConfigBuilder(defaultArtilleryConfig)
  .setPhases([{ duration: 1, arrivalRate: 1, maxVusers: 1 }])
  .withPlaywright({
    launchOptions: { headless: true },
  })
  .build();

leretaArtilleryTest.use({
  runsOn: ["QA", "PP"],
  applicationUnderTest: "globalSearch",
  owner: ["somebody@lereta.net"],
  reportTo: ["somebody2@lereta.net"],
  testScope: TestScope.API,
});

leretaArtilleryTest("PartialAddress", async ({ request, testInfo, logger }) => {
  const searchType = "partialAddress";
  await searchForTerm({ request, searchType, logger, testInfo });
}).setTimeout(200000);

// Next 3 lines are required for any test that uses the artillery-playwright test runner
export const before = leretaArtilleryTest.defineBeforeAll();
export const after = leretaArtilleryTest.defineAfterAll();
export const scenarios = leretaArtilleryTest.defineScenarios();