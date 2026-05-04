import { EnvironmentData } from "@lereta/test-automation-common";

export const p2WlkActionResponse: EnvironmentData = {
  prod: {},
  uat: {
    cancellation: {
      _Condition: "Success",
      _Code: "3040",
      _Name: "Cancelled",
      _Description: "Cancelled",
    },
    original: {
      lifeOfLoanIndicator: "Y",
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
      FloodCertificationIdentifier: '106099785',
      FloodProductCertifyDate: '2026-01-07',
      _LifeOfLoanIndicator: 'Y',
      SpecialFloodHazardAreaIndicator: 'N',
      FloodPartialIndicator: 'N',
      _LOAN_INFORMATION: {
        CollateralPropertyAddress: '2227 E MCEWEN DR',
        CollateralPropertyAddress2: '',
        CollateralPropertyCity: 'FRANKLIN',
        CollateralPropertyState: 'TN',
        CollateralPropertyPostalCode: '37067-1470 '
      },
      _COMMUNITY_INFORMATION: {
        NFIPCommunityName: 'CITY OF FRANKLIN',
        NFIPCounty: 'WILLIAMSON COUNTY',
        NFIPStateCode: 'TN',
        NFIPCommunityIdentifier: '470206    ',
        NFIPCommunityParticipationStartDate: '1980-07-02',
        NFIPCommunityFIRMDate: '1980-07-02'
      },
      _BUILDING_INFORMATION: {
        NFIPMapIdentifier: '47187C0212G',
        NFIPMapPanelIdentifier: '0212',
        NFIPMapPanelSuffixIdentifier: 'G',
        NFIPMapPanelDate: '2024-12-20',
        NFIPFloodZoneIdentifier: 'X',
        NFIPMapIndicator: 'Y'
      },
      _INSURANCE_INFORMATION: {
        NFIPCommunityParticipationStatusType: 'Regular',
        ProtectedAreaIndicator: 'N',
        ProtectedAreaDesignationDate: ''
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
