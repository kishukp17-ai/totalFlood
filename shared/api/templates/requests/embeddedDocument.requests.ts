import * as fs from "fs";
import * as path from "path";

/**
 * Shared embedded document for upload documents in the Api test requests. 
 * This is a base64 encoded string of a PDF document that is used for testing the upload functionality in the API tests.
 * Used by Wells and Sol API tests
 */
export const embeddedDocument = fs.readFileSync(path.join(__dirname, "embeddedDocument.txt"), "utf-8").trim();
