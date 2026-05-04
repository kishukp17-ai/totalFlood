import { parseString, Builder } from "xml2js";

export function modifyXml(
  xmlPayload: string,
  floodCertificationIdentifier: string
): Promise<string> {
  return new Promise((resolve, reject) => {
    parseString(xmlPayload, (e, result) => {
      if (e) {
        console.error("Cannot parse the xml file", e);
        reject(e);
      } else if (result) {
        result.REQUEST_GROUP.REQUEST[0].REQUEST_DATA[0].FLOOD_REQUEST[0].$.FloodCertificationIdentifier =
          floodCertificationIdentifier;
        const builder = new Builder();
        const xmlModified = builder.buildObject(result);
        resolve(xmlModified);
      } else {
        console.error("Parsed XML is null.");
        reject(new Error("Parsed XML is null."));
      }
    });
  });
}
