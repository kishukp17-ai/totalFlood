import { ApplicationEnvironment } from "@lereta/test-automation-common";
import { BaseController } from "@lereta/test-automation-framework";
import { pathUrls } from "shared/assets/pathUrls";
import { solCertsPayloads } from "shared/assets/testData";

export type ActionType = "Dispute" | "Original" | "ReIssue" | "StatusQuery" | "Change" | "Cancellation" | "Upgrade";
export type CertType = "L" | "B";
export default class SolApi extends BaseController {
  headers = {
    "Content-Type": "application/xml",
  };
  async createCert(certOpts: {
    loginIdentifier: string;
    loginPassword: string;
    certNumber: string;
    actionType: ActionType;
    certType: CertType;
    streetAddress: string;
    withDocument?: boolean;
    embeddedDocument?: string;
    city?: string;
    state?: string;
    postalCode?: string;
  }): Promise<any> {
    const { loginIdentifier, loginPassword, certNumber, certType, actionType, streetAddress, withDocument = false, embeddedDocument = "", city, state, postalCode } = certOpts;
    const URL = pathUrls.sol.api().toString();
    const response = await this.apiContext.post(URL, {
      headers: this.headers,
      timeout: this.timeout,
      failOnStatusCode: true,
      data: solCertsPayloads[ApplicationEnvironment.current].create(
        loginIdentifier,
        loginPassword,
        certNumber,
        actionType,
        certType,
        streetAddress,
        withDocument,
        embeddedDocument,
        city,
        state,
        postalCode
      ),
    });
    const responseBody = await response.text();
    return {
      ok: response.ok(),
      body: responseBody,
    };
  }
}
