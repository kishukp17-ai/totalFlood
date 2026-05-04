import { ApplicationEnvironment } from "@lereta/test-automation-common";
import { BaseController } from "@lereta/test-automation-framework";
import { pathUrls } from "shared/assets/pathUrls";
import { mfFamCertsPayloads } from "shared/assets/testData";

export type ActionType =
  | "Dispute"
  | "Original"
  | "ReIssue"
  | "StatusQuery"
  | "Change"
  | "Cancellation"
  | "Upgrade";
export type CertType = "L" | "B";
export default class FamApi extends BaseController {
  headers = {
    "Content-Type": "application/xml",
  };
async createCert(certOpts: {
    loginIdentifier: string;
    loginPassword: string;
    certNumber: string;
    actionType: ActionType;
    certType: CertType;
  }): Promise<any> {
    const { loginIdentifier, loginPassword, certNumber, certType, actionType } = certOpts;
    const URL = pathUrls.fam.api().toString();
    const response = await this.apiContext.post(URL, {
      headers: this.headers,
      //timeout: this.timeout,
      failOnStatusCode: true,
      data: mfFamCertsPayloads[ApplicationEnvironment.current].create(
        loginIdentifier,
        loginPassword,
        certNumber,
        actionType,
        certType
      ),
    });
    const responseBody = await response.text();
    return {
      ok: response.ok(),
      body: responseBody,
    };
  }
}
