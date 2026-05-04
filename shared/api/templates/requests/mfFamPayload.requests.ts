import { EnvironmentData } from "@lereta/test-automation-common";

export const mfFamCertPayload: EnvironmentData = {
  uat: {
    create: (
      loginAccountIdentifier: string,
      loginAccountPassword: string,
      certNum: string,
      actionType: string,
      certType: string,
    ) => `
  <REQUEST_GROUP MISMOVersionID="2.4">
  <REQUESTING_PARTY>
    <PREFERRED_RESPONSE _Format="PDF" _Method="File" _UseEmbeddedFileIndicator="Y" _VersionIdentifier="2.4" />
    <CONTACT_DETAIL _Name="Balaaji Venkatachalam">
      <CONTACT_POINT _RoleType="Work" _Type="Email" _Value="FELS.ISTesting@firstam.com" />
    </CONTACT_DETAIL>
  </REQUESTING_PARTY>
  <SUBMITTING_PARTY />
  <REQUEST RequestDatetime="2023-03-02T09:16:11" InternalAccountIdentifier="FAMGSUAT" LoginAccountIdentifier="${loginAccountIdentifier}" LoginAccountPassword="${loginAccountPassword}" RequestingPartyBranchIdentifier="0">
    <KEY _Name="ClientReferenceID" _Value="91052070:EN:0" />
    <KEY _Name="AdditionalLoan" _Value="91052070" />
    <REQUEST_DATA>
      <FLOOD_REQUEST MISMOVersionID="2.4" _ActionType="${actionType}" FloodCertificationIdentifier="${certNum}" _CommentText="Payoff Memo Memo Lender: Test memo notes" OriginalFloodDeterminationLoanIdentifier="LOAN020320230744PM">
        <_PRODUCT _CategoryDescription="Flood">
          <_TYPE _Identifier="${certType}" _Description="FLD" />
          <_NAME _Identifier="${certType}" _Description="BASIC" />
        </_PRODUCT>
        <BORROWER _FirstName="Mike" _MiddleName="" _LastName="Cullen" />
        <MORTGAGE_TERMS LenderCaseIdentifier="LOAN0213631" />
        <PROPERTY _StreetAddress="538 Bassett Rd" _StreetAddress2="" _City="Bay Village" _State="OH" _PostalCode="44140" _County="Cuyahoga">
          <_LEGAL_DESCRIPTION _Type="ShortLegal" _TextDescription="Entered By: Balaaji Venkatachalam; yduad@firstam.com; 3/2/2023 6:15:54 AM PST &#xD;&#xA;Test Flood;">
            <PLATTED_LAND />
            <UNPLATTED_LAND />
          </_LEGAL_DESCRIPTION>
        </PROPERTY>
        <LENDER />
      </FLOOD_REQUEST>
    </REQUEST_DATA>
  </REQUEST>
</REQUEST_GROUP>
`
  },
  prod: {
  },
};

export const mfFamStatusQueryCertData: EnvironmentData = {
  uat: {
    statusQueryCertId: "385808600001",
  },
};
