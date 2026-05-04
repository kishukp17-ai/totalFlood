import { EnvironmentData } from "@lereta/test-automation-common";
import xml2js from "xml2js";

export const mfWellsApiResponseParser: EnvironmentData = {
  uat: {
    parse: async (text: any) => {
      // const parsedResponse = await text.json();      
      // const actualFloodDetermination =
      // parsedResponse?.RESPONSE_GROUP?.RESPONSE?.RESPONSE_DATA?.FLOOD_RESPONSE?.FLOOD_DETERMINATION;
      // console.log("floodDetermination from parser =>", actualFloodDetermination);

      // return actualFloodDetermination;

      
      const responseText = await text.text();
      console.log("Response text from xml parser =>", responseText);
      const parsedXml = await xml2js.parseStringPromise(responseText, {
        explicitArray: false,
        mergeAttrs: true
      });

      const floodDetermination =
        parsedXml?.RESPONSE_GROUP?.RESPONSE?.RESPONSE_DATA?.FLOOD_RESPONSE
          ?.FLOOD_DETERMINATION;

      return floodDetermination;

    }
  },

  production: {
    parse: async (text: any) => {
      const responseText = await text.text();
      const parsedXml = await xml2js.parseStringPromise(responseText, {
        explicitArray: false,
        mergeAttrs: true
      });

      const floodDetermination =
        parsedXml?.RESPONSE_GROUP?.RESPONSE?.RESPONSE_DATA?.FLOOD_RESPONSE
          ?.FLOOD_DETERMINATION;

      return floodDetermination;
    }
  }
};