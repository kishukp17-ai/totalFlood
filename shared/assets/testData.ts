import { EnvironmentData } from "@lereta/test-automation-common";
import { mfCtlCertPayload } from "shared/api/templates/requests/mfCtlPayload.requests";
import { mfFamCertPayload, mfFamStatusQueryCertData } from "shared/api/templates/requests/mfFamPayload.requests";
import { mfWellsCertData, mfWellsCertPayloads, mfWellsStatusQueryCertData } from "shared/api/templates/requests/mfWllsPayload.requests";
import { p2CtlCertPayload } from "shared/api/templates/requests/p2CtlPayload.requests";
import { solCertData, solCertPayloads } from "shared/api/templates/requests/p2solPayload.requests";
import { p2WlkCertPayload } from "shared/api/templates/requests/p2WlkPayload.request";
import { mfCtlActionResponse } from "shared/api/templates/responses/mfCtl.responses";
import { mfFamActionResponse } from "shared/api/templates/responses/mfFam.responses";
import { mfWellsActionResponse } from "shared/api/templates/responses/mfWells.responses";
import { p2CtlActionResponse } from "shared/api/templates/responses/p2Ctl.responses";
import { solActionResponse } from "shared/api/templates/responses/p2sol.responses";
import { p2WlkActionResponse } from "shared/api/templates/responses/p2Wlk.responses";

export const solTestData = {
  uat: {
    floodCertificationIdentifier: process.env.SOL_UAT_LOGINIDENTIFIER,
    loginPassword: process.env.SOL_UAT_LOGINIPASSWORD,
  },
  prod: {
    floodCertificationIdentifier: process.env.SOL_PROD_LOGINIDENTIFIER,
    loginPassword: process.env.SOL_PROD_LOGINIPASSWORD,
  },
};
export const geoLogicTestData = {
  qa: {
    orderRequest: {
      baseURL: "https://uat.leretanet.com/",
      userName: "221565UT",
      password: "Summer1991!",
      lastName: "TestTotalFlood",
      firstName: "_",
      house: "901",
      street: "CORPORATE CENTER DR",
      city: "POMONA",
      zip1: "91768",
      zip2: "2642",
      state: "CA",
      loanId: "1705117537650",
      certificateNo: "87763710",
      csrName: "TestTotalFlood",
      csrCompany: "Info Corp",
      csrPhone: "12345678",
      csrFax: "(000)000-0000",
      csrEmail: "KYEDLA@LERETA.COM",
      csrType: "Copy of Flood Certificate",
      zipOptional: "901",
      serviceTypeCertifiLOL: "Certification and LOL Tracking",
      serviceTypeCertifiOnly: "Certification Only",
      loanTypePurchase: "Purchase",
      loanTypeRefinance: "Refinance",
      loanTypeSecondMortgage: "Second Mortgage",
      loanTypeHELOC: "HELOC",
      loanTypeOTHER: "OTHER",
    },
  },
  prod: {
    orderRequest: {
      baseURL: "https://www.leretanet.com/",
      userName: "KY89003A",
      password: "Summer1991!",
      lastName: "TestTotalFlood",
      firstName: "_",
      house: "901",
      street: "CORPORATE CENTER DR",
      city: "POMONA",
      zip1: "91768",
      zip2: "2642",
      state: "CA",
      loanId: "1703772746071",
      certificateNo: "93915156",
      csrName: "TestTotalFlood",
      csrCompany: "Info Corp",
      csrPhone: "12345678",
      csrFax: "(000)000-0000",
      csrEmail: "KYEDLA@LERETA.COM",
      csrType: "Copy of Flood Certificate",
      zipOptional: "901",
      serviceTypeCertifiLOL: "Certification and LOL Tracking",
      serviceTypeCertifiOnly: "Certification Only",
      loanTypePurchase: "Purchase",
      loanTypeRefinance: "Refinance",
      loanTypeSecondMortgage: "Second Mortgage",
      loanTypeHELOC: "HELOC",
      loanTypeOTHER: "OTHER",
    },
  },
};

export const impersonateTestData = {
  qa: {
    orderRequest: {
      baseURL: "https://uat.leretanet.com/",
      userName: "Kyedla",
      password: "Winter345",
      lenderID: "99998",
      floodLOB: "00026",
      reportName: "FLOOD POSITIVE Report",
      reportName2: "FLOOD VOLUME Report",
      serviceType: "ALL",
      txtCertNoSeq: "0001",
      loanID: "1705115305381",
      csrName: "TestTotalFlood",
      csrCompany: "Info Corp",
      csrPhone: "12345678",
      csrFax: "(000)000-0000",
      csrEmail: "KYEDLA@LERETA.COM",
      csrType: "Copy of Flood Certificate",
      zip1: "91768",
      certificateNo: "39707546",
      lastName: "TestTotalFlood",
      firstName: "_",
      house: "901",
      street: "CORPORATE CENTER DR",
      city: "POMONA",
      zip2: "2642",
      zipOptional: "901",
      serviceTypeCertifiLOL: "Certification and LOL Tracking",
      serviceTypeCertifiOnly: "Certification Only",
      loanTypePurchase: "Purchase",
      loanTypeRefinance: "Refinance",
      loanTypeSecondMortgage: "Second Mortgage",
      loanTypeConcurrentSecond: "Concurrent Second",
      loanTypeHELOC: "HELOC",
      loanTypeOTHER: "OTHER",
    },
  },
  prod: {
    orderRequest: {
      baseURL: "https://www.leretanet.com/",
      userName: "01T02989",
      password: "Summer1991!",
      lenderID: "99998",
      floodLOB: "00026",
      reportName: "FLOOD POSITIVE Report",
      reportName2: "FLOOD VOLUME Report",
      serviceType: "ALL",
      txtCertNO: "79815222",
      txtCertNoSeq: "0001",
      loanID: "391902",
      certificateNo: "57622141",
      lastName: "TestTotalFlood",
      firstName: "_",
      house: "901",
      csrName: "TestTotalFlood",
      csrCompany: "Info Corp",
      csrPhone: "12345678",
      csrFax: "(000)000-0000",
      csrEmail: "KYEDLA@LERETA.COM",
      csrType: "Copy of Flood Certificate",
      zip1: "91768",
      zip2: "2642",
      street: "CORPORATE CENTER DR",
      city: "POMONA",
      zipOptional: "901",
      serviceTypeCertifiLOL: "Certification and LOL Tracking",
      serviceTypeCertifiOnly: "Certification Only",
      loanTypePurchase: "Purchase",
      loanTypeRefinance: "Refinance",
      loanTypeSecondMortgage: "Second Mortgage",
      loanTypeConcurrentSecond: "Concurrent Second",
      loanTypeHELOC: "HELOC",
      loanTypeOTHER: "OTHER",
    },
  },
};

export const floodVisionTestData = {
  qa: {
    orderRequest: {
      baseURL: "https://uat.leretanet.com/",
      userName: "fvrep004",
      password: "Summer1991!",  
      p2ClientId: "221516",
      lastName: "TestTotalFlood",
      firstName: "_",
      address: "16322 Harvest ave",
      city: "Norwalk",
      zip: "90650",
      state: "CA",
      loanType2ndMortgage: "2nd Mortgage",
      loanTypeHomeEquity: "Home equity",
      loanTypeNewPurchase: "New Purchase",
      loanTypeOther: "Other",
      loanTypeRefinance: "Refinance",
      emailID: "kyedla@lereta.com",
      strGlobal: "TEST",
    },
    previousFloodInfo: {
      certificateNumber: "1674792",
      column1: {
        commName: "KANAWHA COUNTY *",
        county: "KANAWHA COUNTY",
        pComm: "039C",
        firmPanel: "54039C0270E",
        commty: "",
        effDate: "02/06/2008",
        structureFloodZone: "X  "
      },
      column2: {
        partStatus: "R",
        msa: "16620",
        necta: "",
        noNfipMap: "No",
        lomaDate: "",
        fhStatus: "OUT",
        hmda: ""
      },
      column3: {
        state: "WV",
        panel: "0270E",
        bfe: "",
        propertyFloodZone: "",
        cobraDate: "",
        censusTract: "540390110.00"
      }
    },
  },
  prod: {
    orderRequest: {
      baseURL: "https://www.leretanet.com/",
      userName: "fvrep004",
      password: "Summer1991!",
      p2ClientId: "221565",
      lastName: "TestFloodvision",
      firstName: "_",
      address: "16322 Harvest ave",
      city: "Norwalk",
      zip: "90650",
      state: "CA",
      loanType2ndMortgage: "2nd Mortgage",
      loanTypeHomeEquity: "Home equity",
      loanTypeNewPurchase: "New Purchase",
      loanTypeOther: "Other",
      loanTypeRefinance: "Refinance",
      emailID: "kyedla@lereta.com",
      strGlobal: "TEST",
    },
    previousFloodInfo: {
      certificateNumber: "",
      column1: {
        commName: "",
        county: "",
        pComm: "",
        firmPanel: "",
        commty: "",
        effDate: "",
        structureFloodZone: ""
      },
      column2: {
        partStatus: "",
        msa: "",
        necta: "",
        noNfipMap: "",
        lomaDate: "",
        fhStatus: "",
        hmda: ""
      },
      column3: {
        state: "",
        panel: "",
        bfe: "",
        propertyFloodZone: "",
        cobraDate: "",
        censusTract: ""
      }
    },
  },
};

export const epcTestData = {
  qa: {
    orderRequest: {
      baseURL: "https://www.encompassloconnect.com/",
      instanceID: "BE945269",
      email: "Kyedla@lereta.com",
      firstName: "TestLoan",
      middleName: "User",
      lastName: "Test",
      address: "16322 Harvest ave",
      city: "Norwalk",
      zip: "90650",
      state: "CA",
      country: "CA",
      client: "221778 - FISERV - TEST",
      loanNo: "1234567",
      leretaP2userName: "adminp2",
      leretaP2password: "service1",
      leretaMFuserName: "adminprd",
      leretaMFpassword: "service1",
      qaFloodP2userName: "gsze",
      qaFloodP2password: "password5",
      qaFloodMFuserName: "admin",
      qaFloodMFpassword: "password5",
    },
  },
  prod: {
    orderRequest: {
      baseURL: "https://www.encompassloconnect.com/",
      instanceID: "BE945269",
      email: "Kyedla@lereta.com",
      firstName: "TestLoan",
      middleName: "User",
      lastName: "Test",
      address: "16322 Harvest ave",
      city: "Norwalk",
      zip: "90650",
      state: "CA",
      country: "CA",
      client: "221778 - FISERV - TEST",
      LoanNo: "1234567",
      leretaP2userName: "adminp2",
      leretaP2password: "service1",
      leretaMFuserName: "adminprd",
      leretaMFpassword: "service1",
      qaFloodP2userName: "gsze",
      qaFloodP2password: "password5",
      qaFloodMFuserName: "admin",
      qaFloodMFpassword: "password5",
    },
  },
};
export const totalFloodTestData = {
  dev: {
    orderRequest: {
      baseURL: "https://dtf.totalflood.com/",
      userName: "Airon",
      password: "Airon",
      email: "Kyedla@lereta.com",
      lastName: "TestTotalFlood",
      firstName: "_",
      Address: "901 Corporate Center dr",
      City: "Pomona",
      Zip: "91768",
      State: "CALIFORNIA-CA",
      Country: "CA",
      client: "241534 - PHILIP BANKSTON STATE FARM INSURANCE AGE - CBP3045-10",
      LoanNo: "1234567",
      TypeNewPurchase: "New Purchase",
      TypeHomeEquity: "Home Equity",
      TypeRefinance: "Refinance",
      Type2ndMortgage: "2nd Mortgage",
      TypeOther: "Other",
      ReferenceNoSearch: "95281761",
      ReferenceNoSearchLOL: "95281507",
      VolumeReportCount: "19071",
      FloodStatusCount: "28600",
      AutomationReportCount: "2",
    },
  },
  qa: {
    orderRequest: {
      baseURL: "https://uat.totalflood.com/",
      userName: "221778JUNE4",
      password: "Summer1991+",
      lolServicingUserName: "212979TestIvo",
      lolServicingPassword: "Service2",
      email: "Kyedla@lereta.com",
      lastName: "TestTotalFlood",
      firstName: "Auto",
      Address: "901 Corporate Center dr",
      City: "Pomona",
      Zip: "91768",
      State: "CALIFORNIA-CA",
      Country: "US",
      client: "221778 - FISERV - TEST",
      LoanNo: "1234567",
      TypeNewPurchase: "New Purchase",
      TypeHomeEquity: "Home Equity",
      TypeRefinance: "Refinance",
      Type2ndMortgage: "2nd Mortgage",
      TypeOther: "Other",
      ReferenceNoSearch: "95281761",
      ReferenceNoSearchLOL: "95281507",
      VolumeReportCount: "19071",
      FloodStatusCount: "28600",
      AutomationReportCount: "2",
      seqUserName: "221565IN",
      seqPassword: "Password2",
      certificateNO: "94293589",
      seqNO: "0004",
      canceledSeqNO: "0002",
      searchLowerCaseLoan: "1234567",
      searchLowerCaseAdditional: "Additional_Loan_no_25",
      searchLowerCaseCustomerReference: "107347899",
      companyName: "LENDER QA TEST ACCOUNT FOR GEOLOGIC LNT",
      reqName: "Kyedla",
    },
  },
  prod: {
    orderRequest: {
      baseURL: "https://www.totalflood.com/",
      userName: "60669KY1",
      password: "Summer1991!",
      email: "Kyedla@lereta.com",
      lastName: "TestTotalFlood",
      firstName: "_",
      Address: "901 Corporate Center dr",
      City: "Pomona",
      Zip: "91768",
      State: "CALIFORNIA-CA",
      Country: "US",
      client: "251453 - PEOPLES STATE BANK - NEWTON - 2666",
      LoanNo: "1234567",
      TypeNewPurchase: "New Purchase",
      TypeHomeEquity: "Home Equity",
      TypeRefinance: "Refinance",
      Type2ndMortgage: "2nd Mortgage",
      TypeOther: "Other",
      ReferenceNoSearch: "105963386",
      ReferenceNoSearchLOL: "107330606",
      VolumeReportCount: "3638",
      FloodStatusCount: "3638",
      AutomationReportCount: "3637",
      seqUserName: "23462IN",
      seqPassword: "Summer1991!",
      certificateNO: "95493114",
      seqNO: "0002",
      canceledSeqNO: "0002",
      reqName: "KARUNAKARYEDLA",
      searchLowerCaseLoan:"XYZ-123457",
      searchLowerCaseAdditional:"TESTING2NDLOAN",
      searchLowerCaseCustomerReference: "TEST",
      companyName: "LENDER QA TEST ACCOUNT FOR GEOLOGIC LNT",
    },
  },
};
export const floodMaintenance = {
  qa: {
    orderRequest: {
      baseURL: "https://uat.totalflood.com/",
      userName: "221778KY",
      password: "Summer21",
      address: "16322 Harvest ave",
      city: "Norwalk",
      zipCpde: "90650",
      lat: "33.882919",
      lng: "118.091726",
    },
  },
  prod: {
    orderRequest: {
      baseURL: "https://scageoweb01u.lereta.net:7777/",
      userName: "Kyedla",
      password: "Winter456",
      communityPanel: "550546",
      address: "16322 Harvest ave",
      city: "Norwalk",
      zipCpde: "90650",
      lat: "33.882919",
      lng: "118.091726",
    },
  },
};
export const floodMars = {
  qa: {
    orderRequest: {
      baseURL: "https://uat.totalflood.com/",
      userName: "221778KY",
      password: "UqQDQvup12",
    },
  },
  prod: {
    orderRequest: {
      baseURL: "https://scageoweb01u.lereta.net:7775/",
      userName: "Kyedla",
      password: "Winter456",
      communityPanel: "550546",
    },
  },
};

export const solCertsPayloads = solCertPayloads;
export const solActionResponses = solActionResponse;
export const mfWellsCertsPayloads= mfWellsCertPayloads;
export const mfWellsActionResponses = mfWellsActionResponse;
export const mfCtlActionResponses = mfCtlActionResponse;
export const mfCtlCertsPayloads= mfCtlCertPayload;
export const mfFamActionResponses = mfFamActionResponse;
export const mfFamCertsPayloads= mfFamCertPayload;
export const p2CtlActionResponses = p2CtlActionResponse;
export const p2WlkActionResponses = p2WlkActionResponse;
export const p2WlkCertsPayloads= p2WlkCertPayload;
export const p2CtlCertPayloads = p2CtlCertPayload;
export const solCertIds = solCertData;
export const mfFamCertIDs = mfFamStatusQueryCertData;
export const mfWellsCertIds = mfWellsCertData;
export const mfWellsStatusQueryIds = mfWellsStatusQueryCertData;
/**
 * Collection of predefined test products classified by env.
 */
export const products: EnvironmentData = {
  prod: {
    productId: "1",
    productName: "Samsung galaxy s6",
  },
  uat: {
    productId: "6",
    productName: "Sony xperia z5",
  },
};
// ApplicationEnvironment.getTestData("products","productId");
