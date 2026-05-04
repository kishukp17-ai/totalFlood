import { ApplicationEnvironment, logger } from "@lereta/test-automation-common";
import { BaseController } from "@lereta/test-automation-framework";
import { pathUrls } from "shared/assets/pathUrls";
import xml2js from "xml2js";
import { mfWellsCertPayloads } from "../templates/requests/mfWllsPayload.requests";
import { mfWellsApiResponseParser } from "shared/utils/parseResponse";
export type ActionType = "Original" | "StatusQuery" | "Dispute"| "Change" | "Upgrade"| "Reissue"| "Cancellation";
export type CertType = "L" | "B";

export default class WellsApi extends BaseController {
  headers = {
    "Content-Type": "application/xml",
  };
  
  async createCert(certOpts: {
      loginIdentifier: string;
      loginPassword: string;
      actionType: ActionType;
      certType: CertType;
      certNum: number | null;
      withDocument?: boolean;
      embeddedDocument?: string;
      streetAddress?: string;
      city?: string;
      state?: string;
      postalCode?: string;
  }): Promise<any> {
  const URL = pathUrls.wells.api().toString();

  const { loginIdentifier, loginPassword, certType, actionType, certNum, withDocument = false, embeddedDocument = "", streetAddress, city, state, postalCode} = certOpts;
    const response = await this.apiContext.post(URL, {
    headers: this.headers,
    //timeout: this.timeout,
    failOnStatusCode: true,
    data: mfWellsCertPayloads[ApplicationEnvironment.current].create(
            loginIdentifier,
            loginPassword,
            certNum,
            actionType,
            certType,
            withDocument,
            embeddedDocument,
            streetAddress,
            city,
            state,
            postalCode
          ),
  });
 
  return {
    ok: await response.ok(),
    body: await response.body(),
    actualFloodDetermination : await mfWellsApiResponseParser[ApplicationEnvironment.current].parse(response),
  };
}

  async createCancellationCert(certOpts: {
    loginIdentifier: string;
    loginPassword: string;
    actionType: ActionType;
    certType: CertType;
    certNum: number | null;
  }): Promise<any> {
  const URL = pathUrls.wells.api().toString();

  const { loginIdentifier, loginPassword, certType, actionType, certNum} = certOpts;
    const response = await this.apiContext.post(URL, {
    headers: this.headers,
    //timeout: this.timeout,
    failOnStatusCode: true,
    data: mfWellsCertPayloads[ApplicationEnvironment.current].createCancellationCert(
            loginIdentifier,
            loginPassword,
            certNum,
            actionType,
            certType
          ),
  });
 
  return {
    ok: await response.ok(),
    body: await response.body(),
    actualFloodDetermination : await mfWellsApiResponseParser[ApplicationEnvironment.current].parse(response),
  };
}

  async certOperations(certOpts: {
      loginIdentifier: string;
      loginPassword: string;
      certNumber: number | null;
      actionType: ActionType;
      certType: CertType;
    }): Promise<any> {
    const URL = pathUrls.wells.api().toString();
    const { loginIdentifier, loginPassword, certType,certNumber,actionType } = certOpts;
    
    const response = await this.apiContext.post(URL, {
      headers: this.headers,
      timeout: this.timeout,
      failOnStatusCode: true,
      data: mfWellsCertPayloads[ApplicationEnvironment.current].others(
              loginIdentifier,
              loginPassword,
              certNumber,
              actionType,
              certType
            ),
    });
    const responseText = await response.text();
      const parsedXml = await xml2js.parseStringPromise(responseText, {
        explicitArray: false,
        mergeAttrs: true
      });

    return {
      ok: response.ok(),
      body: await parsedXml,
    };
  }
}
