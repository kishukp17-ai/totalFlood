import { defaultArtilleryConfig } from "tests/performance/defaultArtilleryConfig";
import { ArtilleryConfigBuilder, TestScope } from "@lereta/test-automation-common";
import { leretaArtilleryTest } from "@lereta/test-automation-framework";

export const config = new ArtilleryConfigBuilder(defaultArtilleryConfig)
  .setPhases([{ duration: 1, arrivalRate: 1, maxVusers: 1 }])
  .withPlaywright({
    launchOptions: { headless: true },
  })
  .build();

leretaArtilleryTest.use({
  runsOn: ["DEV", "QA", "PP"],
  applicationUnderTest: "globalSearch",
  owner: [""],
  reportTo: [""],
  testScope: TestScope.UI,
});

leretaArtilleryTest("PartialAddress", async ({ page, testInfo, logger }) => {
  const searchType = "partialAddress";
  const _ = { searchType, page, logger, testInfo }
  // await globalSearch({ searchType, page, logger, testInfo }); This is an example
}).setTimeout(200000);

// Next 3 lines are required for any test that uses the artillery-playwright test runner
export const before = leretaArtilleryTest.defineBeforeAll();
export const after = leretaArtilleryTest.defineAfterAll();
export const scenarios = leretaArtilleryTest.defineScenarios();
