import { EnvironmentData } from "@lereta/test-automation-common";

export const p2WlkCertPayload: EnvironmentData = {
  uat: {
    create: (
      loginAccountIdentifier: string,
      loginAccountPassword: string,
      certNum: string,
      actionType: string,
      certType: string
    ) => `
<REQUEST_GROUP MISMOVersionID="2.4">
  <REQUESTING_PARTY _Name="SEARCH TEC" _StreetAddress="" _StreetAddress2="" _City="" _State="" _PostalCode="">
    <CONTACT_DETAIL _Name="">
      <CONTACT_POINT _Type="Email" _Value="" />
      <CONTACT_POINT _Type="Phone" _Value="" />
    </CONTACT_DETAIL>
    <PREFERRED_RESPONSE _Format="PDF" _UseEmbeddedFileIndicator="N" _Method="File" />
  </REQUESTING_PARTY>
  <RECEIVING_PARTY _Name="" />
  <SUBMITTING_PARTY _Name="" _StreetAddress="" _City="" _State="" _PostalCode="" />
  <REQUEST RequestDateTime="1/19/2021 8:02:34 PM" InternalAccountIdentifier="10008" LoginAccountIdentifier="${loginAccountIdentifier}" LoginAccountPassword="${loginAccountPassword}">
    <KEY _Name="ClientOrderNumber" _Value="GS123453" />
    <REQUEST_DATA>
      <FLOOD_REQUEST MISMOVersionID="2.4" _ActionType="${actionType}" FloodCertificationIdentifier= "${certNum}" OrderingSystemName="WLK">
        <_PRODUCT _CategoryDescription="Flood Request">
            <_TYPE _Identifier="${certType}" _Description="FLD"/>
            <_NAME _Identifier="${certType}" _Description="LIFE OF LOAN"/>
        </_PRODUCT>
        <BORROWER _FirstName="" _MiddleName="" _LastName="" _UnparsedName="HILL, FRANK/CYNTHIA" />
        <MORTGAGE_TERMS LenderCaseIdentifier="0107837" />
        <PROPERTY _StreetAddress="2227 E MCEWEN DR" _StreetAddress2="" _City="FRANKLIN" _State="TN" _PostalCode="37067" AssessorsParcelIdentifier="">
          <_LEGAL_DESCRIPTION _Type="Other" _TextDescription="" />
        </PROPERTY>
        <EMBEDDED_FILE />
      </FLOOD_REQUEST>
    </REQUEST_DATA>
  </REQUEST>
</REQUEST_GROUP>
`


  },
  prod: {
  },
};

export const p2WlkStatusQueryCertData: EnvironmentData = {
  uat: {
    statusQueryCertId: "106099785",
  },
};

