import { logger, PlaywrightTestInfo } from "@lereta/test-automation-common";
import { leretaPlaywrightTest } from "@lereta/test-automation-framework";
import FloodLogin from "shared/actions/login";

type AuthTestFixture = {
  // homePage: HomePage;
  testInfo: PlaywrightTestInfo;
};

export const leretaAuthenticatedTest = leretaPlaywrightTest.extend<AuthTestFixture>({
  storageState: async ({ testInfo }, use) => {
    let login = new FloodLogin();
    let storageState = await login.withStorageState();
    await use(storageState);
    testInfo.addTestData("userLogin", process.env.BULLET_LOGIN_USER);
    logger.info(
      `Successfully logged in '${login.baseUrl}' with user '${process.env.BULLET_LOGIN_USER}'`
    );
  },
  // homePage: async ({ page }, use) => {
  // let homePage = new HomePage(page);
  // await homePage.goto();
  //   await page.waitForLoadState("load");
  //   await use(homePage);
  // },
});

export { expect } from "@playwright/test";
