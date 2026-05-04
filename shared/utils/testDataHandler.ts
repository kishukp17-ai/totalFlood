import { impersonateTestData } from "shared/assets/testData";
import { epcTestData } from "shared/assets/testData";
import { floodVisionTestData } from "shared/assets/testData";
import { geoLogicTestData } from "shared/assets/testData";
import { totalFloodTestData } from "shared/assets/testData";
import { floodMaintenance } from "shared/assets/testData";
import {floodMars} from "shared/assets/testData";

export enum TestDataFeatures {
  TOTALFLOOD_SEARCH,
  IMPERSONATE_SEARCH,
  GEOLOGIC_SEARCH,
  FLOODVISION_SEARCH,
  EPC_SEARCH,
  FLOODMAINTENANCE_SEARCH,
  FLOODMARS_SEARCH,
}

export default function getTestData(features: TestDataFeatures, testDataKey: string): any {
  let environment = process.env.APP_ENVIRONMENT;
  if (environment == null)
    throw new Error(
      `Invalid environment value: '${environment}'. Set your environment variable APP_ENVIRONMENT to a valid value ('DEV' | 'QA' | 'DEMO' | 'PROD')`
    );

  const testData = getFeatureData(features, environment.toLowerCase())?.[testDataKey];

  if (testData == null)
    throw new Error(
      `No existing value for testDataKey key: ${testDataKey} in '${environment}' environment. Check the test Data file.`
    );
  return testData;
}

function getFeatureData(features: TestDataFeatures, environment: string) {
  if (features === TestDataFeatures.TOTALFLOOD_SEARCH) return totalFloodTestData[environment];
  if (features === TestDataFeatures.IMPERSONATE_SEARCH) return impersonateTestData[environment];
  if (features === TestDataFeatures.GEOLOGIC_SEARCH) return geoLogicTestData[environment];
  if (features === TestDataFeatures.FLOODVISION_SEARCH) return floodVisionTestData[environment];
  if (features === TestDataFeatures.EPC_SEARCH) return epcTestData[environment];
  if (features === TestDataFeatures.FLOODMAINTENANCE_SEARCH) return floodMaintenance[environment];
  if (features === TestDataFeatures.FLOODMARS_SEARCH) return floodMars[environment];

  throw new Error(`the requested feature doesn't have test data implemented`);
}
