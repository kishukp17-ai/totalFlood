import { Page, chromium } from "@playwright/test";
import * as path from "path";
import * as fs from "fs-extra";
import { ApplicationEnvironment } from "@lereta/test-automation-common";

export default class FloodLogin {
  isSandBox: boolean = false;

  sessionLimitExpirationInMinutes: number = 60;

  readonly baseUrl: string;

  private _path: string;

  private _fileName: string;

  private _page?: Page;

  private isHeadless: boolean;

  /**
   * Contains methods to login into bullet in multiple ways. If a page is not passed , it's going to create a new headless browser session.
   */
  constructor(page?: Page, options?: { path?: string; fileName?: string; isHeadless?: boolean }) {
    this._page = page;
    this.baseUrl = ApplicationEnvironment.getDomain("internalApp");
    this._path = options?.path ?? ".//";
    this.fileName = options?.fileName ?? "session.json";
    this.isHeadless = options?.isHeadless ?? true;
  }

  get sessionFilePath(): string {
    return path.resolve(`${this._path}/${this._fileName}`);
  }

  set fileName(name: string) {
    this._fileName = name;
  }

  set path(dir: string) {
    this._path = dir;
  }

  /**
   * Logins into bullet with credentials passed through environment variables BULLET_LOGIN_USER and BULLET_LOGIN_PASSWORD (if the account has MFA enabled , BULLET_LOGIN_SECRET variable should be defined) .
   * Creates a session file in the root path using playwright that can be used to inject in other tests. If there is a file with the specified name (session.json default) and  a valid session is not going to create
   * the storage state unless you turn on the doesOverride flag.
   * @param doesOverride defines the behaviour to override the existing session file even if it's valid
   */
  async withStorageState(doesOverride: boolean = false): Promise<{
    cookies: Array<{
      name: string;
      value: string;
      domain: string;
      path: string;
      expires: number;
      httpOnly: boolean;
      secure: boolean;
      sameSite: "Strict" | "Lax" | "None";
    }>;
    origins: Array<{
      origin: string;
      localStorage: Array<{
        name: string;
        value: string;
      }>;
    }>;
  }> {
    let isSandBox = false;
    if (this._page == null) {
      this._page = await this.setUpBrowser();
      isSandBox = true;
    }
    if ((await this.doesFileExistAndIsValid()) == false || doesOverride) {
      await fs.writeFile(this.sessionFilePath, "{}");
      await this._page.context().clearCookies();
      // const loginPage = new LoginPage(this._page);
      // await loginPage.goto();
      if (process.env.BULLET_LOGIN_USER == null || process.env.BULLET_LOGIN_PASSWORD == null)
        throw new Error(
          `Login credentials are required. Set your environment variable BULLET_LOGIN_USER and BULLET_LOGIN_PASSWORD to a valid value.`
        );
      // await loginPage.fillOutForm(process.env.BULLET_LOGIN_USER, process.env.BULLET_LOGIN_PASSWORD);
      await this._page.locator(".navbar-brand-box").waitFor();
      let storageState = await this._page.context().storageState();
      storageState["date_created"] = new Date();
      const body = JSON.stringify(storageState);
      await fs.writeFile(this.sessionFilePath, body);
      if (isSandBox == true) {
        await this._page.context().browser()?.close();
      }
      return storageState;
    }
    return JSON.parse(JSON.stringify(require(this.sessionFilePath)));
  }

  private async doesFileExistAndIsValid(): Promise<boolean> {
    try {
      const sessionData = JSON.parse(JSON.stringify(require(this.sessionFilePath)));
      if (sessionData["cookies"] == null) return false;
      if (sessionData["date_created"] == null) return false;
      let now = new Date();
      let dateCreated = new Date(sessionData["date_created"]);
      let diffMs = now.getTime() - dateCreated.getTime();
      let diffMins = diffMs / 60000;
      if (diffMins > this.sessionLimitExpirationInMinutes) return false;
    } catch (error) {
      return false;
    }
    return true;
  }

  private async setUpBrowser(): Promise<Page> {
    let browser = await chromium.launch({
        headless: this.isHeadless,
      });
    const context = await browser.newContext({
      baseURL: this.baseUrl,
    });
    return await context.newPage();
  }

}
