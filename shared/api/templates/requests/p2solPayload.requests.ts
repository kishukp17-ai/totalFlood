import { EnvironmentData } from "@lereta/test-automation-common";

export const solCertPayloads: EnvironmentData = {
  uat: {
    create: (
      loginAccountIdentifier: string,
      loginAccountPassword: string,
      certNum: string,
      actionType: string,
      certType: string,
      streetAddress: string,
      withDocument: boolean = false,
      embeddedDocument: string = "",
      city: string = "FRANKLIN",
      state: string = "TN",
      postalCode: string = "37067"
    ) => `
<REQUEST_GROUP MISMOVersionID="2.4">
  <REQUESTING_PARTY _Name="SOLIDIFI Client GS001" _StreetAddress="888 EAST PETE ROSE WAY SUITE 300" _City="CHINO HILLS" _State="CA" _PostalCode="91709">
    <CONTACT_DETAIL _Name="GLORIA O’BANNON">
      <CONTACT_POINT _RoleType="Work" _Type="Email" _Value=" " />
      <CONTACT_POINT _RoleType="Work" _Type="Phone" _Value="999-999-9999" />
    </CONTACT_DETAIL>
    <PREFERRED_RESPONSE _Format="PDF" _UseEmbeddedFileIndicator="N" _Method="File" />
  </REQUESTING_PARTY>
  <REQUEST RequestDateTime="12/04/2017 14:19:21" InternalAccountIdentifier="" LoginAccountIdentifier="${loginAccountIdentifier}" LoginAccountPassword="${loginAccountPassword}" RequestingPartyBranchIdentifier="TESTING BRANCH GS15" _Identifier="90626">
    <KEY _Name="is2StepManualProcess" _Value="False" />
    <KEY _Name="tradingPartnerID" _Value="SOL" />
    <KEY _Name="LATFXmlID" _Value="" />
    <KEY _Name="PostbackRequired" _Value="True" />
    <KEY _Name="FloodEngine" _Value="P2" />
    <KEY _Name="EmbeddedDocID" _Value="" />
    <KEY _Name="ClientOrderNumber" _Value="2023Jan03-B" />
    <REQUEST_DATA>
      <FLOOD_REQUEST MISMOVersionID="2.4" _ActionType="${actionType}" FloodCertificationIdentifier="${certNum}" OriginalFloodDeterminationLoanIdentifier="" OrderingSystemName="">
        <_PRODUCT _CategoryDescription="Flood">
          <_TYPE _Identifier="${certType}" _Description="FLD" />
          <_NAME _Identifier="${certType}" _Description="BASIC" />
        </_PRODUCT>
        <BORROWER _FirstName="KAMMEE" _LastName="O’Brain" _UnparsedName=" KAMMEE O’Brain ">
          <_RESIDENCE _Country="US" />
        </BORROWER>
        <MORTGAGE_TERMS LenderCaseIdentifier="04Jan03-B10111177" BorrowerRequestedLoanAmount="0" />
        <PROPERTY _StreetAddress="${streetAddress}" _City="${city}" _State="${state}" _PostalCode="${postalCode}" _County="" _TitleCategoryType="SingleFamily" />${withDocument ? `
        <EMBEDDED_FILE _Name="SOL-AUTOMATION.pdf" _Extension="PDF">
          <DOCUMENT>${embeddedDocument}</DOCUMENT>
        </EMBEDDED_FILE>` : ''}
        <LENDER _ID="90626" _Identifier="90626" />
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
      streetAddress: string,
      withDocument: boolean = false,
      embeddedDocument: string = "",
      city: string = "Franklin",
      state: string = "TN",
      postalCode: string = "37067"
    ) => `
<REQUEST_GROUP MISMOVersionID="2.4">
  <REQUESTING_PARTY _Name="SOLIDIFI Client GS001" _StreetAddress="888 EAST PETE ROSE WAY SUITE 300" _City="CHINO HILLS" _State="CA" _PostalCode="91709">
    <CONTACT_DETAIL _Name="GLORIA O’BANNON">
      <CONTACT_POINT _RoleType="Work" _Type="Email" _Value=" " />
      <CONTACT_POINT _RoleType="Work" _Type="Phone" _Value="999-999-9999" />
    </CONTACT_DETAIL>
    <PREFERRED_RESPONSE _Format="PDF" _UseEmbeddedFileIndicator="N" _Method="File" />
  </REQUESTING_PARTY>
  <REQUEST RequestDateTime="12/04/2017 14:19:21" InternalAccountIdentifier="" LoginAccountIdentifier="${loginAccountIdentifier}" LoginAccountPassword="${loginAccountPassword}" RequestingPartyBranchIdentifier="TESTING BRANCH GS15" _Identifier="90626">
    <KEY _Name="is2StepManualProcess" _Value="False" />
    <KEY _Name="tradingPartnerID" _Value="SOL" />
    <KEY _Name="LATFXmlID" _Value="" />
    <KEY _Name="PostbackRequired" _Value="True" />
    <KEY _Name="FloodEngine" _Value="P2" />
    <KEY _Name="EmbeddedDocID" _Value="" />
    <KEY _Name="ClientOrderNumber" _Value="2023Jan04-Test" />
    <REQUEST_DATA>
      <FLOOD_REQUEST MISMOVersionID="2.4"  _ActionType="${actionType}" FloodCertificationIdentifier="${certNum}" OriginalFloodDeterminationLoanIdentifier="" OrderingSystemName="">
        <_PRODUCT _CategoryDescription="Flood">
        <_TYPE _Identifier="${certType}" _Description="FLD" />
        <_NAME _Identifier="${certType}" _Description="BASIC" />
        </_PRODUCT>
        <BORROWER _FirstName="KAMMEE" _LastName="O’Brain" _UnparsedName=" KAMMEE O’Brain ">
          <_RESIDENCE _Country="US" />
        </BORROWER>
        <MORTGAGE_TERMS LenderCaseIdentifier="29thFebTest" BorrowerRequestedLoanAmount="0" />
        <PROPERTY _StreetAddress="${streetAddress}" _City="${city}" _State="${state}" _PostalCode="${postalCode}" _County="" _TitleCategoryType="SingleFamily" />${withDocument ? `
        <EMBEDDED_FILE _Name="SOL-AUTOMATION.pdf" _Extension="PDF">
          <DOCUMENT>${embeddedDocument}</DOCUMENT>
        </EMBEDDED_FILE>` : ''}
        <LENDER _ID="90626" _Identifier="90626" />
      </FLOOD_REQUEST>
    </REQUEST_DATA>
  </REQUEST>
</REQUEST_GROUP>

`,
  },
};


export const solCertData:EnvironmentData = {
    uat:{
        statusQueryCertId:"106098482",
        statusQueryCancelledCertId:"106100849",
        statusQueryManualCertId: "106100987",
        reissueBasicCert: "106101997",
        upgradeLolCert: "106110755",
        cancelledCert: "106111626",
        changeCancelledCert: "106112687"
    },
    production:{
        statusQueryCertId:"98264421",
        statusQueryCancelledCertId:"97887183",
        statusQueryManualCertId: "97960498",
        reissueBasicCert: "97960230",
        upgradeLolCert: "98264421",
        cancelledCert: "98083538",
        changeCancelledCert: "98144277"
    }
}