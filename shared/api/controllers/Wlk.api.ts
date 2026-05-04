import { ApplicationEnvironment } from "@lereta/test-automation-common";
import { BaseController } from "@lereta/test-automation-framework";
import { pathUrls } from "shared/assets/pathUrls";
import { p2WlkCertsPayloads } from "shared/assets/testData";
import xml2js from "xml2js";
import { p2WlkCertPayload } from "../templates/requests/p2WlkPayload.request";
import { mfWellsApiResponseParser } from "shared/utils/parseResponse";

export type ActionType =
  | "Dispute"
  | "Original"
  | "ReIssue"
  | "StatusQuery"
  | "Change"
  | "Cancellation"
  | "Upgrade";
export type CertType = "L" | "B";


export default class WlkApi extends BaseController {
  headers = {
    "Content-Type": "application/xml",
  };
  async createCert(certOpts: {
      loginIdentifier: string;
      loginPassword: string;
      actionType: ActionType;
      certType: CertType;
      certNum: number | null;
    }): Promise<any> {
    const URL = pathUrls.wlk.api().toString();
    
   
    const { loginIdentifier, loginPassword, certType, actionType, certNum} = certOpts;
     
      const response = await this.apiContext.post(URL, {
      headers: this.headers,
      //timeout: this.timeout,
      failOnStatusCode: true,
      data: p2WlkCertPayload[ApplicationEnvironment.current].create(
              loginIdentifier,
              loginPassword,
              certNum,
              actionType,
              certType
            ),
    });
    console.log("Response from WLK controller =>",response.body);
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
      const URL = pathUrls.wlk.api().toString();
      const { loginIdentifier, loginPassword, certType,certNumber,actionType } = certOpts;
      
      const response = await this.apiContext.post(URL, {
        headers: this.headers,
        timeout: this.timeout,
        failOnStatusCode: true,
        data: p2WlkCertPayload[ApplicationEnvironment.current].create(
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
