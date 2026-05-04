import { EnvironmentData } from "@lereta/test-automation-common";

export const mfWellsActionResponse: EnvironmentData = {
  prod: {
    original: {
      floodPartialIndicator: "Y",
      specialFloodHazardAreaIndicator: "N",
      lifeOfLoanIndicator: "Y",
      status: {
        _Code: "3000",
        _Condition: "Success",
        _Description: "Success",
        _Name: "Success",
      },
      loanInformation: {
        CollateralPropertyAddress: "2225 E MCEWEN DR",
        CollateralPropertyAddress2: "",
        CollateralPropertyCity: "FRANKLIN",
        CollateralPropertyState: "TN",
        CollateralPropertyPostalCode: "37067-1470 ",
      },
      communityInfo: {
        NFIPCommunityName: "CITY OF FRANKLIN",
        NFIPCounty: "WILLIAMSON COUNTY",
        NFIPStateCode: "TN",
        NFIPCommunityIdentifier: "470206    ",
        NFIPCommunityParticipationStartDate: "1980-07-02",
        NFIPCommunityFIRMDate: "1980-07-02", 
      },
      buildingInfo: {
        NFIPMapIdentifier: "47187C0212G",
        NFIPMapPanelIdentifier: "0212",
        NFIPMapPanelSuffixIdentifier: "G",
        NFIPMapPanelDate: "2024-12-20",
        NFIPFloodZoneIdentifier: "X",
        NFIPMapIndicator: "Y"
      },
      insuranceInfo: {
        NFIPCommunityParticipationStatusType: "Regular",
        ProtectedAreaIndicator: "N",
        ProtectedAreaDesignationDate: ""
      },
    },
    reissue: {
      _Condition: "Success",
      _Code: "3000",
      _Name: "Successfully Completed.",
      _Description: "Successfully Completed.",
    },
    cancellation: {
      _Condition: "Success",
      _Code: "3040",
      _Name: "Cancelled",
      _Description: "Cancelled",
    },
    autoWithDocument: {
      _Code: "3000",
      _Condition: "Success",
      _Description: "Successfully Completed.",
      _Name: "Successfully Completed.",
    },
    manualWithDocument: {
      _Code: "S0005",
      _Condition: "Status",
      _Description: "Map Analyst.",
      _Name: "Map Analyst.",
    },
    statusQuery: {
      FloodCertificationIdentifier: '97646192',
      FloodProductCertifyDate: '2025-12-08',
      _LifeOfLoanIndicator: 'Y',
      SpecialFloodHazardAreaIndicator: 'N',
      FloodPartialIndicator: 'N',
      _LOAN_INFORMATION: {
      CollateralPropertyAddress: '2225 E MCEWEN DR',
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
        _Name: 'LERETA, LLC',
        _StreetAddress: '901 Corporate Center Drive',
        _StreetAddress2: '',
        _City: 'Pomona',
        _State: 'CA',
        _PostalCode: '91768',
        CONTACT_DETAIL: {
          _Name: 'LERETA, LLC',
          CONTACT_POINT: {
            _Type: 'Phone',
            _Value: '888-534-5238',
          },
        },
      },
    },
  },
  uat: {
    cancellation: {
      _Condition: "Success",
      _Code: "3040",
      _Name: "Cancelled",
      _Description: "Cancelled",
    },
    change: {
      _Condition: "Success",
      _Code: "C0010",
      _Name: "Successfuly Completed.",
      _Description: "Successfuly Completed.",
    },
    dispute: {
      _Condition: "Success",
      _Code: "4001",
      _Name: "Dispute Request Received Successfuly",
      _Description: "Dispute Request Received Successfuly",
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
        CollateralPropertyAddress: '701 OAK ST',
        CollateralPropertyAddress2: '',
        CollateralPropertyCity: 'BROCKTON',
        CollateralPropertyPostalCode: '023011106',
        CollateralPropertyState: 'MA',
        RegulatoryAgencyLenderIdentifier: 'TESTING',
      },
      communityInfo: {
        NFIPCommunityName: 'CITY OF BROCKTON',
        NFIPCounty: 'PLYMOUTH',
        NFIPStateCode: 'MA',
        NFIPCommunityIdentifier: '250261',
        NFIPCommunityFIRMDate: '1979-03-01',
      },
      buildingInfo: {
        NFIPMapIdentifier: '25023C0156J',
        NFIPMapPanelIdentifier: '0156',
        NFIPMapPanelSuffixIdentifier: 'J',
        NFIPMapPanelDate: '2012-07-17',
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
      _Code: "3000",
      _Name: "Successfully Completed.",
      _Description: "Successfully Completed.",
    },
    autoWithDocument: {
      _Code: "3000",
      _Condition: "Success",
      _Description: "Success",
      _Name: "Success",
    },
    manualWithDocument: {
      _Code: "3020",
      _Condition: "Pending",
      _Description: "Manual Research",
      _Name: "Manual Research",
    },
    statusQuery: {
      FloodCertificationIdentifier: '397646790001',
      FloodProductCertifyDate: '2026-01-06',
      _LifeOfLoanIndicator: 'L',
      SpecialFloodHazardAreaIndicator: 'N',
      _LOAN_INFORMATION: {
        CollateralPropertyAddress: '701 OAK ST',
        CollateralPropertyAddress2: '',
        CollateralPropertyCity: 'BROCKTON',
        CollateralPropertyState: 'MA',
        CollateralPropertyPostalCode: '023011106',
        RegulatoryAgencyLenderIdentifier: 'TESTING',
      },
      _COMMUNITY_INFORMATION: {
        NFIPCommunityName: 'CITY OF BROCKTON',
        NFIPCounty: 'PLYMOUTH',
        NFIPStateCode: 'MA',
        NFIPCommunityIdentifier: '250261',
        NFIPCommunityFIRMDate: ''
      },
      _BUILDING_INFORMATION: {
        NFIPMapIdentifier: '25023C0156J',
        NFIPMapPanelIdentifier: '0156',
        NFIPMapPanelSuffixIdentifier: 'J',
        NFIPMapPanelDate: '2012-07-17',
        NFIPLetterOfMapDate: '',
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
