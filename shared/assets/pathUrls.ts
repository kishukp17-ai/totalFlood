import { ApplicationEnvironment } from "@lereta/test-automation-common";

const apiDomain = ApplicationEnvironment.getDomain("api");
/**
 * Object containing URL paths to make the APIs calls.
 */

// const envUrls = {

//   PROD: {
//     api: "https://b2b.leretanet.com",
//     //host: "leretapay-prod.azurewebsites.net",
//   },
// };

export const pathUrls = {
  wells: {
    api: () => new URL(`/floodwel/api/FloodRequest/FloodRequest`, apiDomain),
  },
  ctl: {
    api: () => new URL(`/floodctl/api/FloodRequest/FloodRequest`, apiDomain),
  },
  sol: {
    api: () => new URL("/floodsol/api/FloodRequest/FloodRequest", apiDomain),
  },
  wlk: {
    api: () => new URL("/flood/api/FloodRequest/FloodRequest", apiDomain)
  },
  fam: {
    api: () => new URL("/floodfam/api/FloodRequest/FloodRequest", apiDomain)
  },
};
