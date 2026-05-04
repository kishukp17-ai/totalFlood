import { EnvironmentData } from "@lereta/test-automation-common";

export const mfCtlCertPayload: EnvironmentData = {
  uat: {
    create: (
      loginAccountIdentifier: string,
      loginAccountPassword: string,
      certNum: string,
      actionType: string,
      certType: string,
    ) => `
<REQUEST_GROUP xmlns="http://LS2.Int.Bts.Flood.Atlantis.Schemas.MismoFloodRequest2.4_V1.0.0.0" MISMOVersionID="2.4">
  <REQUESTING_PARTY _StreetAddress="201 3rd Street" _City="San Francisco" _State="CA" _PostalCode="94103">
    <CONTACT_DETAIL _Name="Suift Support Group">
      <CONTACT_POINT _RoleType="Work" _Type="Email" _Value="GSZE" />
    </CONTACT_DETAIL>
  </REQUESTING_PARTY>
  <REQUEST RequestDatetime="11/8/16 10:08 PM" InternalAccountIdentifier="Wells Fargo" LoginAccountIdentifier="${loginAccountIdentifier}" LoginAccountPassword="${loginAccountPassword}" RequestingPartyBranchIdentifier="10000" _Identifier="99998">
    <KEY _Name="is2StepManualProcess" _Value="False" />
    <KEY _Name="tradingPartnerID" _Value="WEL" />
    <KEY _Name="LATFXmlID" _Value="76b87ab5-89dc-4f5c-8fe1-4c30922f60b6" />
    <KEY _Name="PostbackRequired" _Value="False" />
    <KEY _Name="FloodEngine" _Value="Mainframe" />
    <KEY _Name="EmbeddedDocID" _Value="07c4af26-87a8-4831-afff-9592dcaca11b" />
    <REQUEST_DATA>
      <FLOOD_REQUEST MISMOVersionID="2.4" _ActionType="${actionType}" FloodCertificationIdentifier= "${certNum}" OriginalFloodDeterminationLoanIdentifier="GS-22MAY12-1" OrderingSystemName="ATLANTIS">
        <_PRODUCT _CategoryDescription="Flood Request">
          <_TYPE _Identifier="${certType}" _Description="FLD"/>
          <_NAME _Identifier="${certType}" _Description="LIFE OF LOAN"/>
        </_PRODUCT>
        <BORROWER _FirstName="GLORIA" _LastName="SZE" _UnparsedName="">
          <_RESIDENCE _Country="US" />
        </BORROWER>
        <MORTGAGE_TERMS LenderCaseIdentifier="GS-22MAY12-12" />
        <LOAN_PURPOSE _Type="Other" />
        <PROPERTY _StreetAddress="2201 COUNTY ROAD 317" _StreetAddress2="" _City="PALACIOS" _State="TX" _PostalCode="77465" _County=""><_LEGAL_DESCRIPTION _TextDescription="THIS IS LEGAL FREEFORM DESCRIPTION." _TypeOtherDescription="" _Type="Other">
  <PARCEL_IDENTIFICATION _Identifier="" _TypeOtherDescription="" _Type="ParcelIdentificationNumber" /> 
  <PLATTED_LAND RecordedDocumentBook="" PropertySubdivisionIdentifier="GLORIA LANDMARK" PropertyTractIdentifier="XYZ Subdivision" PropertyLotIdentifier="5" PlatName="" _UnitNumberIdentifier="" PropertySectionIdentifier="" PropertyBlockIdentifier="80" RecordedDocumentPage="" _PlatInstrumentIdentifier="" _BuildingIdentifier="" _PlatCodeIdentifier="" /> 
  <UNPLATTED_LAND _AbstractNumberIdentifier="" _BaseIdentifier="" _MeridianIdentifier="" _MetesAndBoundsRemainingDescription="" PropertySectionIdentifier="" PropertyTownshipIdentifier="" _DescriptionType="Other" _LandGrantIdentifier="" PropertyRangeIdentifier="" _DescriptionTypeOtherDescription="" _QuarterSectionIdentifier="" /> 
  </_LEGAL_DESCRIPTION>
</PROPERTY>
        <LENDER _ID="99998" _Identifier="99998" />
      </FLOOD_REQUEST>
    </REQUEST_DATA>
  </REQUEST>
</REQUEST_GROUP>
`
  },
  prod: {
  },
};

export const mfCtlStatusQueryCertData: EnvironmentData = {
  uat: {
    statusQueryCertId: "397009900001",
  },
};

