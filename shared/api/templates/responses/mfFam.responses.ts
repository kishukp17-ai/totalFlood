import { EnvironmentData } from "@lereta/test-automation-common";

export const mfFamActionResponse: EnvironmentData = {
  prod: {},
  uat: {
    cancellation: {
      "@_Code": "3000",
      "@_Condition": "Success",
      "@_Description": "Success",
      "@_Name": "Success",
    },
    original: {
      "lifeOfLoanIndicator": "L",
      "specialFloodHazardAreaIndicator": "N",

      "status": {
        "@_Code": "3000",
        "@_Condition": "Success",
        "@_Description": "Success",
        "@_Name": "Success",
      },
      "loanInformation": {
        "@CollateralPropertyAddress": "538 BASSETT RD",
        "@CollateralPropertyAddress2": "",
        "@CollateralPropertyCity": "BAY VILLAGE",
        "@CollateralPropertyState": "OH",
        "@CollateralPropertyPostalCode": "441401868",
        "@RegulatoryAgencyLenderIdentifier": ""
      },
      "communityInfo": {
        "@NFIPCommunityName": "CITY OF BAY VILLAGE",
        "@NFIPCounty": "CUYAHOGA",
        "@NFIPStateCode": "OH",
        "@NFIPCommunityIdentifier": "390093",
        "@NFIPCommunityFIRMDate": "1977-12-01"
      },
      "buildingInfo": {
        "@NFIPMapIdentifier": "39035C0127F",
        "@NFIPMapPanelIdentifier": "0127",
        "@NFIPMapPanelSuffixIdentifier": "F",
        "@NFIPMapPanelDate": "2019-08-15",
        "@NFIPLetterOfMapDate": "",
        "@NFIPFloodZoneIdentifier": "X",
        "@NFIPMapIndicator": "Y"
      },
      "insuranceInfo": {
        "@NFIPCommunityParticipationStatusType": "Regular",
        "@ProtectedAreaIndicator": "N",
        "@ProtectedAreaDesignationDate": ""
      }
    },
    reissue: {
      _Condition: "Success",
      _Code: "C",
      _Name: "Complete",
      _Description: "Complete",
    },
    statusQuery: {
      "@FloodCertificationIdentifier": "385808600001",
      "@FloodProductCertifyDate": "2026-01-19",
      "@_LifeOfLoanIndicator": "L",
      "@SpecialFloodHazardAreaIndicator": "N",
      "_LOAN_INFORMATION": {
        "@CollateralPropertyAddress": "538 BASSETT RD",
        "@CollateralPropertyAddress2": "",
        "@CollateralPropertyCity": "BAY VILLAGE",
        "@CollateralPropertyState": "OH",
        "@CollateralPropertyPostalCode": "441401868",
        "@RegulatoryAgencyLenderIdentifier": ""
      },
      "_COMMUNITY_INFORMATION": {
        "@NFIPCommunityName": "CITY OF BAY VILLAGE",
        "@NFIPCounty": "CUYAHOGA",
        "@NFIPStateCode": "OH",
        "@NFIPCommunityIdentifier": "390093",
        "@NFIPCommunityFIRMDate": ""
      },
      "_BUILDING_INFORMATION": {
        "@NFIPMapIdentifier": "39035C0127F",
        "@NFIPMapPanelIdentifier": "0127",
        "@NFIPMapPanelSuffixIdentifier": "F",
        "@NFIPMapPanelDate": "2019-08-15",
        "@NFIPLetterOfMapDate": "",
        "@NFIPFloodZoneIdentifier": "X",
        "@NFIPMapIndicator": "Y"
      },
      "_INSURANCE_INFORMATION": {
        "@NFIPCommunityParticipationStatusType": "Regular",
        "@ProtectedAreaIndicator": "N",
        "@ProtectedAreaDesignationDate": ""
      },
      "FULFILLMENT_PARTY": {
        "@_Name": "LERETA, LLC",
        "@_StreetAddress": "901 Corporate Center Drive",
        "@_StreetAddress2": "",
        "@_City": "Pomona",
        "@_State": "CA",
        "@_PostalCode": "91768",
        "CONTACT_DETAIL": {
          "@_Name": "LERETA, LLC",
          "CONTACT_POINT": {
            "@_Type": "Phone",
            "@_Value": "888-534-5238"
          }
        }
      },
    },
  },
};
