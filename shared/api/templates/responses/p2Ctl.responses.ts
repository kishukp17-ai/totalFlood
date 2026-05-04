import { EnvironmentData } from "@lereta/test-automation-common";

export const p2CtlActionResponse: EnvironmentData = {
  prod: {},
  uat: {
    cancellation: {
      _Condition: "Success",
      _Code: "S",
      _Name: "Success",
      _Description: "Success",
    },
    original: {
      lifeOfLoanIndicator: "L",
      specialFloodHazardAreaIndicator: "N",
      floodPartialIndicator: "N",
      status: {
        "@_Code": "3000",
        "@_Condition": "Success",
        "@_Description": "Success",
        "@_Name": "Success",
      },
      loanInformation: {
        CollateralPropertyAddress: '2227 E MCEWEN DR',
        CollateralPropertyAddress2: '',
        CollateralPropertyCity: 'FRANKLIN',
        CollateralPropertyState: 'TN',
        CollateralPropertyPostalCode: '37067-1470 ',
      },
      communityInfo: {
        NFIPCommunityName: 'CITY OF FRANKLIN',
        NFIPCounty: 'WILLIAMSON COUNTY',
        NFIPStateCode: 'TN',
        NFIPCommunityIdentifier: '470206    ',
        NFIPCommunityParticipationStartDate: '1980-07-02',
        NFIPCommunityFIRMDate: '1980-07-02',
      },
      buildingInfo: {
        NFIPMapIdentifier: '47187C0212G',
        NFIPMapPanelIdentifier: '0212',
        NFIPMapPanelSuffixIdentifier: 'G',
        NFIPMapPanelDate: '2024-12-20',
        NFIPFloodZoneIdentifier: 'X',
        NFIPMapIndicator: 'Y',
      },
      insuranceInfo: {
        NFIPCommunityParticipationStatusType: 'Regular',
        ProtectedAreaIndicator: 'N',
        ProtectedAreaDesignationDate: '',
      },
    },
    statusQuery: {
      FloodCertificationIdentifier: "106099979",
      FloodProductCertifyDate: "2026-01-12",
      _LifeOfLoanIndicator: "L",
      SpecialFloodHazardAreaIndicator: "Y",
      FloodPartialIndicator: "N",
      _LOAN_INFORMATION: {
        CollateralPropertyAddress: '2225 E MCEWEN DR',
        CollateralPropertyAddress2: '',
        CollateralPropertyCity: 'FRANKLIN',
        CollateralPropertyState: 'TN',
        CollateralPropertyPostalCode: '37067-1470 ',
      },
      _COMMUNITY_INFORMATION: {
        NFIPCommunityName: 'VILLAGE OF MELROSE',
        NFIPCounty: 'WILLIAMSON COUNTY',
        NFIPStateCode: 'TN',
        NFIPCommunityIdentifier: '550188    ',
        NFIPCommunityParticipationStartDate: '1981-03-16',
        NFIPCommunityFIRMDate: '1981-03-16',
      },
      _BUILDING_INFORMATION: {
        NFIPMapIdentifier: '55053C0545C',
        NFIPMapPanelIdentifier: '0545',
        NFIPMapPanelSuffixIdentifier: 'C',
        NFIPMapPanelDate: '2012-09-28',
        NFIPFloodZoneIdentifier: 'A13',
        NFIPMapIndicator: 'Y',
        BaseFloodElevationFeetCount: '10101',
      },
      _INSURANCE_INFORMATION: {
        NFIPCommunityParticipationStatusType: 'Regular',
        ProtectedAreaIndicator: 'N',
        ProtectedAreaDesignationDate: '',
      },
      FULFILLMENT_PARTY: {
        _Name: "LERETA, LLC",
        _StreetAddress: "901 Corporate Center Drive",
        _StreetAddress2: "",
        _City: "Pomona",
        _State: "CA",
        _PostalCode: "91768",
        CONTACT_DETAIL: {
          _Name: "LERETA, LLC",
          CONTACT_POINT: {
            _Type: "Phone",
            _Value: "888-534-5238",
          },
        },
      },
    },
  },
};
