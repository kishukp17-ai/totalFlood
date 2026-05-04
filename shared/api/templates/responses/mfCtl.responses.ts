import { EnvironmentData } from "@lereta/test-automation-common";

export const mfCtlActionResponse: EnvironmentData = {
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
      status: {
        _Code: "C",
        _Condition: "Success",
        _Description: "Complete",
        _Name: "Complete",
      },
      loanInformation: {
        CollateralPropertyAddress: '2201 COUNTY ROAD 317',
        CollateralPropertyAddress2: '',
        CollateralPropertyCity: 'PALACIOS',
        CollateralPropertyState: 'TX',
        CollateralPropertyPostalCode: '774657067',
        RegulatoryAgencyLenderIdentifier: '80400',
      },
      communityInfo: {
        NFIPCommunityName: 'MATAGORDA COUNTY',
        NFIPCounty: 'MATAGORDA',
        NFIPStateCode: 'TX',
        NFIPCommunityIdentifier: '485489',
        NFIPCommunityFIRMDate: '1971-05-01',
      },
      buildingInfo: {
        NFIPMapIdentifier: '48321C0555F',
        NFIPMapPanelIdentifier: '0555',
        NFIPMapPanelSuffixIdentifier: 'F',
        NFIPMapPanelDate: '2021-01-15',
        NFIPLetterOfMapDate: '',
        NFIPFloodZoneIdentifier: 'X',
        NFIPMapIndicator: 'Y',
      },
      insuranceInfo: {
        NFIPCommunityParticipationStatusType: 'Regular',
        ProtectedAreaIndicator: 'N',
        ProtectedAreaDesignationDate: '',
      },
    },
    reissue: {
      _Condition: "Success",
      _Code: "C",
      _Name: "Complete",
      _Description: "Complete",
    },
    statusQuery: {
      FloodCertificationIdentifier: "397009900001",
      FloodProductCertifyDate: "2026-01-15",
      _LifeOfLoanIndicator: "S",
      SpecialFloodHazardAreaIndicator: "N",
      _LOAN_INFORMATION: {
        CollateralPropertyAddress: '2226 E MCEWEN DR',
        CollateralPropertyAddress2: '',
        CollateralPropertyCity: 'FRANKLIN',
        CollateralPropertyState: 'TN',
        CollateralPropertyPostalCode: '370670000',
        RegulatoryAgencyLenderIdentifier: '80400',
      },
      _COMMUNITY_INFORMATION: {
        NFIPCommunityName: 'CITY OF FRANKLIN',
        NFIPCounty: 'WILLIAMSON',
        NFIPStateCode: 'TN',
        NFIPCommunityIdentifier: '470206',
        NFIPCommunityFIRMDate: '',
      },
      _BUILDING_INFORMATION: {
        NFIPMapIdentifier: '47187C0220G',
        NFIPMapPanelIdentifier: '0220',
        NFIPMapPanelSuffixIdentifier: 'G',
        NFIPMapPanelDate: '2024-12-20',
        NFIPLetterOfMapDate: '',
        NFIPFloodZoneIdentifier: 'X',
        NFIPMapIndicator: 'Y',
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
