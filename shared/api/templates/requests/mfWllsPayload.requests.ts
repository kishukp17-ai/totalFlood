import { EnvironmentData } from "@lereta/test-automation-common";
import { randomString } from "shared/utils/randomGenerator";
import { embeddedDocument } from "./embeddedDocument.requests";

export { embeddedDocument };

export const mfWellsCertPayloads: EnvironmentData = {
  uat: {
    create: (
      loginAccountIdentifier: string,
      loginAccountPassword: string,
      certNum: string,
      actionType: string,
      certType: string,
      withDocument: boolean = false,
      embeddedDocument: string = "",
      streetAddress: string = "701 Oak Street,",
      city: string = "Brockton",
      state: string = "MA",
      postalCode: string = "02301"
    ) => `<?xml version="1.0" encoding="UTF-8"?>
<REQUEST_GROUP MISMOVersionID="2.4">
    <REQUESTING_PARTY _StreetAddress="" _City="San Francisco" _State="CA" _PostalCode="94103">
        <CONTACT_DETAIL _Name="">
            <CONTACT_POINT _RoleType="Work" _Type="Email" _Value="GSZE@LERETA.COM"/>
        </CONTACT_DETAIL>
    </REQUESTING_PARTY>
    <REQUEST RequestDatetime="04/07/2022 9:56 AM" InternalAccountIdentifier="" LoginAccountIdentifier="${loginAccountIdentifier}" LoginAccountPassword="${loginAccountPassword}">
        <REQUEST_DATA>
            <FLOOD_REQUEST MISMOVersionID="2.4" _ActionType="${actionType}" FloodCertificationIdentifier= "${certNum}" OriginalFloodDeterminationLoanIdentifier="0922713">
                <_PRODUCT _CategoryDescription="Flood Request">
                    <_TYPE _Identifier="${certType}" _Description="FLD"/>
                    <_NAME _Identifier="${certType}" _Description="LIFE OF LOAN"/>
                </_PRODUCT>
                <BORROWER _FirstName="" _LastName="Baker Residential Limited Partnership" _UnparsedName="">
                    <_RESIDENCE _Country="US"/>
                </BORROWER>
                <MORTGAGE_TERMS LenderCaseIdentifier="1119639"/>
                <LOAN_PURPOSE _Type="Other"/>
                <PROPERTY _StreetAddress="${streetAddress}" _City="${city}" _State="${state}" _PostalCode="${postalCode}" _County=""/>${withDocument ? `
                <EMBEDDED_FILE _Name="GLORIA-LEGAL-GS202AUG18-A.pdf" _Extension="PDF">
                    <DOCUMENT>${embeddedDocument}</DOCUMENT>
                </EMBEDDED_FILE>` : ''}
                <LENDER _ID="99998" _Identifier="99998"/>
            </FLOOD_REQUEST>
        </REQUEST_DATA>
    </REQUEST>
</REQUEST_GROUP>
`,

createCancellationCert: (
  loginAccountIdentifier: string,
  loginAccountPassword: string,
  certNum: string,
  actionType: string,
  certType: string
) => `<?xml version="1.0" encoding="UTF-8"?>
<REQUEST_GROUP MISMOVersionID="2.4">
<REQUESTING_PARTY _StreetAddress="" _City="San Francisco" _State="CA" _PostalCode="94103">
    <CONTACT_DETAIL _Name="">
        <CONTACT_POINT _RoleType="Work" _Type="Email" _Value="GSZE@LERETA.COM"/>
    </CONTACT_DETAIL>
</REQUESTING_PARTY>
<REQUEST RequestDatetime="04/07/2022 9:56 AM" InternalAccountIdentifier="" LoginAccountIdentifier="${loginAccountIdentifier}" LoginAccountPassword="${loginAccountPassword}">
    <REQUEST_DATA>
        <FLOOD_REQUEST MISMOVersionID="2.4" _ActionType="${actionType}" FloodCertificationIdentifier= "${certNum}" OriginalFloodDeterminationLoanIdentifier="${randomString(10)}">
            <_PRODUCT _CategoryDescription="Flood Request">
                <_TYPE _Identifier="${certType}" _Description="FLD"/>
                <_NAME _Identifier="${certType}" _Description="LIFE OF LOAN"/>
            </_PRODUCT>
            <BORROWER _FirstName="" _LastName="Baker Residential Limited Partnership" _UnparsedName="">
                <_RESIDENCE _Country="US"/>
            </BORROWER>
            <MORTGAGE_TERMS LenderCaseIdentifier="1119639"/>
            <LOAN_PURPOSE _Type="Other"/>
            <PROPERTY _StreetAddress="701 Oak Street," _City="Brockton" _State="MA" _PostalCode="02301" _County=""/>
            <LENDER _ID="99998" _Identifier="99998"/>
        </FLOOD_REQUEST>
    </REQUEST_DATA>
</REQUEST>
</REQUEST_GROUP>
`,
    others: (
      loginAccountIdentifier: string,
      loginAccountPassword: string,
      certNum: string,
      actionType: string,
      certType: string
    ) => `
<?xml version="1.0" encoding="UTF-8"?>
<REQUEST_GROUP MISMOVersionID="2.4">
    <REQUESTING_PARTY _StreetAddress="" _City="San Francisco" _State="CA" _PostalCode="94103">
        <CONTACT_DETAIL _Name="">
            <CONTACT_POINT _RoleType="Work" _Type="Email" _Value="GSZE@LERETA.COM"/>
        </CONTACT_DETAIL>
    </REQUESTING_PARTY>
    <REQUEST RequestDatetime="04/07/2022 9:56 AM" InternalAccountIdentifier="" LoginAccountIdentifier="${loginAccountIdentifier}" LoginAccountPassword="${loginAccountPassword}">
        <REQUEST_DATA>
            <FLOOD_REQUEST MISMOVersionID="2.4" _ActionType="${actionType}" FloodCertificationIdentifier= "${certNum}" OriginalFloodDeterminationLoanIdentifier="GS2023Feb24UAT-A">
                <_PRODUCT _CategoryDescription="Flood Request">
                    <_TYPE _Identifier="${certType}" _Description="FLD"/>
                    <_NAME _Identifier="${certType}" _Description="LIFE OF LOAN"/>
                </_PRODUCT>
                <BORROWER _FirstName="" _LastName="Baker Residential Limited Partnership" _UnparsedName="">
                    <_RESIDENCE _Country="US"/>
                </BORROWER>
                <MORTGAGE_TERMS LenderCaseIdentifier=""/>
                <LOAN_PURPOSE _Type="Other"/>
                <PROPERTY _StreetAddress="2224 E MCEWEN DR" _City="FRANKLIN" _State="TN" _PostalCode="37067" _County=""/>
                <LENDER _ID="99998" _Identifier="99998"/>
            </FLOOD_REQUEST>
        </REQUEST_DATA>
    </REQUEST>
</REQUEST_GROUP>
`,
  },
  production: {
    create: (
      loginAccountIdentifier: string,
      loginAccountPassword: string,
      certNum: string,
      actionType: string,
      certType: string,
      withDocument: boolean = false,
      embeddedDocument: string = "",
      streetAddress: string = "2225 E MCEWEN DR",
      city: string = "FRANKLIN",
      state: string = "TN",
      postalCode: string = "37067"
    ) => `
<?xml version="1.0" encoding="UTF-8"?>
<REQUEST_GROUP>
   <REQUESTING_PARTY>
      <CONTACT_DETAIL _Name="ADAM PLANTE">
         <CONTACT_POINT _RoleType="Work" _Type="Email" _Value="ctrujillo@lereta.COM" _PreferenceIndicator="Y" />
      </CONTACT_DETAIL>
   </REQUESTING_PARTY>
   <SUBMITTING_PARTY />
   <REQUEST RequestDateTime="1/18/2023 6:58:35 PM" LoginAccountIdentifier="${loginAccountIdentifier}" LoginAccountPassword="${loginAccountPassword}">
      <REQUEST_DATA>
         <FLOOD_REQUEST _ActionType="${actionType}" FloodCertificationIdentifier="${certNum}">
            <_PRODUCT _CategoryDescription="Flood Request">
               <_TYPE _Identifier="${certType}" _Description="Life of Loan" />
               <_NAME _Identifier="${certType}" _Description="Life of Loan" />
            </_PRODUCT>
            <MORTGAGE_TERMS LenderCaseIdentifier="XYZ-123457" />
            <PROPERTY _StreetAddress="${streetAddress}" _City="${city}" _State="${state}" _PostalCode="${postalCode}" _County="">
               <_LEGAL_DESCRIPTION />
            </PROPERTY>${withDocument ? `
            <EMBEDDED_FILE _Name="WELLS-AUTOMATION.pdf" _Extension="PDF">
                <DOCUMENT>${embeddedDocument}</DOCUMENT>
            </EMBEDDED_FILE>` : ''}
            <LENDER />
         </FLOOD_REQUEST>
      </REQUEST_DATA>
   </REQUEST>
</REQUEST_GROUP>
`,

createCancellationCert: (
  loginAccountIdentifier: string,
  loginAccountPassword: string,
  certNum: string,
  actionType: string,
  certType: string
) => `
<?xml version="1.0" encoding="UTF-8"?>
<REQUEST_GROUP>
<REQUESTING_PARTY>
  <CONTACT_DETAIL _Name="ADAM PLANTE">
     <CONTACT_POINT _RoleType="Work" _Type="Email" _Value="ctrujillo@lereta.COM" _PreferenceIndicator="Y" />
  </CONTACT_DETAIL>
</REQUESTING_PARTY>
<SUBMITTING_PARTY />
<REQUEST RequestDateTime="1/18/2023 6:58:35 PM" LoginAccountIdentifier="${loginAccountIdentifier}" LoginAccountPassword="${loginAccountPassword}">
  <REQUEST_DATA>
     <FLOOD_REQUEST _ActionType="${actionType}" FloodCertificationIdentifier="${certNum}">
        <_PRODUCT _CategoryDescription="Flood Request">
           <_TYPE _Identifier="${certType}" _Description="Life of Loan" />
           <_NAME _Identifier="${certType}" _Description="Life of Loan" />
        </_PRODUCT>
        <MORTGAGE_TERMS LenderCaseIdentifier="XYZ-123457" />
        <PROPERTY _StreetAddress="2225 E MCEWEN DR" _City="FRANKLIN" _State="TN" _PostalCode="37067" _County="">
           <_LEGAL_DESCRIPTION />
        </PROPERTY>
        <LENDER />
     </FLOOD_REQUEST>
  </REQUEST_DATA>
</REQUEST>
</REQUEST_GROUP>
`,
    others: (
      loginAccountIdentifier: string,
      loginAccountPassword: string,
      certNum: string,
      actionType: string,
      certType: string
    ) => `
<?xml version="1.0" encoding="UTF-8"?>
<REQUEST_GROUP>
   <REQUESTING_PARTY>
      <CONTACT_DETAIL _Name="ADAM PLANTE">
         <CONTACT_POINT _RoleType="Work" _Type="Email" _Value="ctrujillo@lereta.COM" _PreferenceIndicator="Y" />
      </CONTACT_DETAIL>
   </REQUESTING_PARTY>
   <SUBMITTING_PARTY />
   <REQUEST RequestDateTime="1/18/2023 6:58:35 PM" LoginAccountIdentifier="${loginAccountIdentifier}" LoginAccountPassword="${loginAccountPassword}">
      <REQUEST_DATA>
         <FLOOD_REQUEST _ActionType="${actionType}" FloodCertificationIdentifier="${certNum}">
            <_PRODUCT _CategoryDescription="Flood Request">
               <_TYPE _Identifier="${certType}" _Description="Life of Loan" />
               <_NAME _Identifier="${certType}" _Description="Life of Loan" />
            </_PRODUCT>
            <MORTGAGE_TERMS LenderCaseIdentifier="XYZ-123457" />
            <PROPERTY _StreetAddress="2225 E MCEWEN DR" _City="FRANKLIN" _State="TN" _PostalCode="37067" _County="">
               <_LEGAL_DESCRIPTION />
            </PROPERTY>
            <LENDER />
         </FLOOD_REQUEST>
      </REQUEST_DATA>
   </REQUEST>
</REQUEST_GROUP>
`,
  },
};

export const mfWellsCertData: EnvironmentData = {
  uat: {
    statusQueryCertId: "877640960001",
  },
  prod: {
    statusQueryCertId: "94320121",
  },
};

export const mfWellsStatusQueryCertData: EnvironmentData = {
  uat: {
    statusQueryCertId: "397646790001",
  },
  production: {
    statusQueryCertId: "97646192",
  },
};

export const solCertData: EnvironmentData = {
  uat: {
    statusQueryCertId: "87979092",
  },
  prod: {
    statusQueryCertId: "94675234",
  },
};


