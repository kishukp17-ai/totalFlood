import { EnvironmentData } from "@lereta/test-automation-common";

export const solActionResponse: EnvironmentData = {
    uat: {
        cancellation:
        {
            "@_Condition": "Success",
            "@_Code": "24",
            "@_Name": "Cancelled",
            "@_Description": "Cancelled"
        }
        ,
        change:
        {
            "@_Condition": "Success",
            "@_Code": "C0010",
            "@_Name": "Successfuly Completed.",
            "@_Description": "Successfuly Completed."
        }
        ,
        dispute:
        {
            "@_Condition": "Success",
            "@_Code": "4001",
            "@_Name": "Dispute Recheck Cert",
            "@_Description": "Dispute Recheck Cert"
        },
        originalIncomplete:
        {
            "@_Condition": "Status",
            "@_Code": "S0005",
            "@_Name": "Map Analyst.",
            "@_Description": "Map Analyst."
        },
        original:
        {
            "lifeOfLoanIndicator": "Y",
            "specialFloodHazardAreaIndicator": "Y",
            "floodPartialIndicator": "N",
            "status": {
                "@_Condition": "Success",
                "@_Code": "3000",
                "@_Name": "Successfully Completed.",
                "@_Description": "Successfully Completed."
            },
            "loanInformation": {
                "@CollateralPropertyAddress": "2225 E MCEWEN DR",
                "@CollateralPropertyAddress2": "",
                "@CollateralPropertyCity": "FRANKLIN",
                "@CollateralPropertyState": "TN",
                "@CollateralPropertyPostalCode": "37067-1470 "
            },
            "communityInfo": {
                '@NFIPCommunityName': 'VILLAGE OF MELROSE',
                '@NFIPCounty': 'WILLIAMSON COUNTY',
                '@NFIPStateCode': 'TN',
                '@NFIPCommunityIdentifier': '550188    ',
                '@NFIPCommunityParticipationStartDate': '1981-03-16',
                '@NFIPCommunityFIRMDate': '1981-03-16'
            },
            "buildingInfo": {
                '@NFIPMapIdentifier': '55053C0545C',
                '@NFIPMapPanelIdentifier': '0545',
                '@NFIPMapPanelSuffixIdentifier': 'C',
                '@NFIPMapPanelDate': '2012-09-28',
                '@NFIPFloodZoneIdentifier': 'A13',
                '@NFIPMapIndicator': 'Y',
                '@BaseFloodElevationFeetCount': '10101'
            },
            "insuranceInfo": {
                '@NFIPCommunityParticipationStatusType': 'Regular',
                '@ProtectedAreaIndicator': 'N',
                '@ProtectedAreaDesignationDate': ''
            }
        }
        ,
        reissue:
        {
            "@_Condition": "Success",
            "@_Code": "3000",
            "@_Name": "Successfully Completed.",
            "@_Description": "Successfully Completed."
        }
        ,
        statusQuery:
        {
            "@FloodCertificationIdentifier": "106098482",
            "@FloodProductCertifyDate": "2025-12-09",
            "@_LifeOfLoanIndicator": "N",
            "@SpecialFloodHazardAreaIndicator": "Y",
            "@FloodPartialIndicator": "N",
            "_LOAN_INFORMATION": {
                "@CollateralPropertyAddress": "2226 E MCEWEN DR",
                "@CollateralPropertyAddress2": "",
                "@CollateralPropertyCity": "FRANKLIN",
                "@CollateralPropertyState": "TN",
                "@CollateralPropertyPostalCode": "37067      "
            },
            "_COMMUNITY_INFORMATION": {
                "@NFIPCommunityName": "VILLAGE OF ESTERO",
                "@NFIPCounty": "WILLIAMSON COUNTY",
                "@NFIPStateCode": "TN",
                "@NFIPCommunityIdentifier": "120260    ",
                "@NFIPCommunityParticipationStartDate": "2015-09-30",
                "@NFIPCommunityFIRMDate": "2015-09-30"
            },
            "_BUILDING_INFORMATION": {
                "@NFIPMapIdentifier": "12071C0578H",
                "@NFIPMapPanelIdentifier": "0578",
                "@NFIPMapPanelSuffixIdentifier": "H",
                "@NFIPMapPanelDate": "2022-11-17",
                "@NFIPFloodZoneIdentifier": "A12",
                "@NFIPMapIndicator": "Y",
                "@BaseFloodElevationFeetCount": "10101"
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
            }
        },
        statusqueryCancelled:
        {
            "@_Condition": "Status",
            "@_Code": "S0006",
            "@_Name": "Cancelled.",
            "@_Description": "Cancelled."
        }
        ,
        statusqueryManual:
        {
            "@_Condition": "Status",
            "@_Code": "S0005",
            "@_Name": "Map Analyst.",
            "@_Description": "Map Analyst."
        }
        ,
        certCreationInvalidZip:
        {
            "@_Condition": "Status",
            "@_Code": "S0005",
            "@_Name": "Map Analyst.",
            "@_Description": "Map Analyst."
        },
        reissueBasicCert:
        {
            "@_Condition": "Error",
            "@_Code": "2",
            "@_Name": "Original cert is not LOL.",
            "@_Description": "Original cert is not LOL."
        },
        upgrade:
        {
            "@_Condition": "Success",
            "@_Code": "3000",
            "@_Name": "Success",
            "@_Description": "Success"
        }
        ,
        autoWithDocument:
        {
            "@_Code": "3000",
            "@_Condition": "Success",
            "@_Description": "Successfully Completed.",
            "@_Name": "Successfully Completed."
        }
        ,
        manualWithDocument:
        {
            "@_Code": "S0005",
            "@_Condition": "Status",
            "@_Description": "Map Analyst.",
            "@_Name": "Map Analyst."
        }
        ,
        disputedCertStatus:
        {
            "@_Condition": "Error",
            "@_Code": "4099",
            "@_Name": "Dispute Recheck Cert failed",
            "@_Description": "Dispute Recheck Cert failed"
        },
        upgradeLolCertStatus:
        {
            "@_Condition": "Success",
            "@_Code": "5001",
            "@_Name": "Success; Loan already a Life of Loan.",
            "@_Description": "Success; Loan already a Life of Loan."
        },
        changeCancelledCert:
        {
            "@_Condition": "Error",
            "@_Code": "C0005",
            "@_Name": "Flood Certification was cancelled.   Change is Denied. For more information, please contact Lereta Tax and Flood Services at 1-800-736-3109.",
            "@_Description": "Flood Certification was cancelled.   Change is Denied. For more information, please contact Lereta Tax and Flood Services at 1-800-736-3109."
        },
    },
    prod: {
        cancellation:
        {
            "@_Condition": "Success",
            "@_Code": "24",
            "@_Name": "Cancelled",
            "@_Description": "Cancelled"
        }
        ,
        change:
        {
            "@_Condition": "Success",
            "@_Code": "C0010",
            "@_Name": "Successfully Completed.",
            "@_Description": "Successfully Completed."
        }
        ,
        dispute:
        {
            "@_Condition": "Success",
            "@_Code": "4001",
            "@_Name": "Dispute Recheck Cert",
            "@_Description": "Dispute Recheck Cert"
        },
        originalIncomplete:
        {
            "@_Condition": "Status",
            "@_Code": "S0005",
            "@_Name": "Map Analyst.",
            "@_Description": "Map Analyst."
        },
        original:
        {
            "lifeOfLoanIndicator": "Y",
            "specialFloodHazardAreaIndicator": "N",
            "floodPartialIndicator": "N",
            "status": {
                "@_Condition": "Success",
                "@_Code": "3000",
                "@_Name": "Successfully Completed.",
                "@_Description": "Successfully Completed."
            },
            "loanInformation": {
                "@CollateralPropertyAddress": "2225 E MCEWEN DR",
                "@CollateralPropertyAddress2": "",
                "@CollateralPropertyCity": "FRANKLIN",
                "@CollateralPropertyState": "TN",
                "@CollateralPropertyPostalCode": "37067-1470 "
            },
            "communityInfo": {
                "@NFIPCommunityName": "CITY OF FRANKLIN",
                "@NFIPCounty": "WILLIAMSON COUNTY",
                "@NFIPStateCode": "TN",
                "@NFIPCommunityIdentifier": "470206    ",
                "@NFIPCommunityParticipationStartDate": "1980-07-02",
                "@NFIPCommunityFIRMDate": "1980-07-02"
            },
            "buildingInfo": {
                "@NFIPMapIdentifier": "47187C0212G",
                "@NFIPMapPanelIdentifier": "0212",
                "@NFIPMapPanelSuffixIdentifier": "G",
                "@NFIPMapPanelDate": "2024-12-20",
                "@NFIPFloodZoneIdentifier": "X",
                "@NFIPMapIndicator": "Y"
            }
            ,
            "insuranceInfo": {
                '@NFIPCommunityParticipationStatusType': 'Regular',
                '@ProtectedAreaIndicator': 'N',
                '@ProtectedAreaDesignationDate': ''
            }
        }
        ,
        reissue:
        {
            "@_Condition": "Success",
            "@_Code": "3000",
            "@_Name": "Successfully Completed.",
            "@_Description": "Successfully Completed."
        }
        ,
        statusQuery:
        {
            "@FloodCertificationIdentifier": "98264421",
            "@FloodProductCertifyDate": "2026-04-23",
            "@_LifeOfLoanIndicator": "Y",
            "@SpecialFloodHazardAreaIndicator": "N",
            "@FloodPartialIndicator": "N",
            "_LOAN_INFORMATION": {
                "@CollateralPropertyAddress": "2225 E MCEWEN DR",
                "@CollateralPropertyAddress2": "",
                "@CollateralPropertyCity": "FRANKLIN",
                "@CollateralPropertyState": "TN",
                "@CollateralPropertyPostalCode": "37067-1470 "
            },
            "_COMMUNITY_INFORMATION": {
                "@NFIPCommunityName": "CITY OF FRANKLIN",
                "@NFIPCounty": "WILLIAMSON COUNTY",
                "@NFIPStateCode": "TN",
                "@NFIPCommunityIdentifier": "470206    ",
                "@NFIPCommunityParticipationStartDate": "1980-07-02",
                "@NFIPCommunityFIRMDate": "1980-07-02"
            },
            "_BUILDING_INFORMATION": {
                "@NFIPMapIdentifier": "47187C0212G",
                "@NFIPMapPanelIdentifier": "0212",
                "@NFIPMapPanelSuffixIdentifier": "G",
                "@NFIPMapPanelDate": "2024-12-20",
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
            }
        },
        statusqueryCancelled:
        {
            "@_Condition": "Status",
            "@_Code": "S0006",
            "@_Name": "Cancelled.",
            "@_Description": "Cancelled."
        }
        ,
        statusqueryManual:
        {
            "@_Condition": "Status",
            "@_Code": "S0005",
            "@_Name": "Map Analyst.",
            "@_Description": "Map Analyst."
        }
        ,
        certCreationInvalidZip:
        {
            "@_Condition": "Status",
            "@_Code": "S0005",
            "@_Name": "Map Analyst.",
            "@_Description": "Map Analyst."
        },
        reissueBasicCert:
        {
            "@_Condition": "Error",
            "@_Code": "2",
            "@_Name": "Original cert is not LOL.",
            "@_Description": "Original cert is not LOL."
        },
        upgrade:
        {
            "@_Condition": "Success",
            "@_Code": "3000",
            "@_Name": "Success",
            "@_Description": "Success"
        },
        autoWithDocument:
        {
            "@_Code": "3000",
            "@_Condition": "Success",
            "@_Description": "Successfully Completed.",
            "@_Name": "Successfully Completed."
        },
        manualWithDocument:
        {
            "@_Code": "S0005",
            "@_Condition": "Status",
            "@_Description": "Map Analyst.",
            "@_Name": "Map Analyst."
        }
        ,
        disputedCertStatus:
        {
            "@_Condition": "Error",
            "@_Code": "4099",
            "@_Name": "Dispute Recheck Cert failed",
            "@_Description": "Dispute Recheck Cert failed"
        },
        upgradeLolCertStatus:
        {
            "@_Condition": "Success",
            "@_Code": "5001",
            "@_Name": "Success; Loan already a Life of Loan.",
            "@_Description": "Success; Loan already a Life of Loan."
        },
        changeCancelledCert:
        {
            "@_Condition": "Error",
            "@_Code": "C0005",
            "@_Name": "Flood Certification was cancelled.   Change is Denied. For more information, please contact Lereta Tax and Flood Services at 1-800-736-3109.",
            "@_Description": "Flood Certification was cancelled.   Change is Denied. For more information, please contact Lereta Tax and Flood Services at 1-800-736-3109."
        }
    },
};
