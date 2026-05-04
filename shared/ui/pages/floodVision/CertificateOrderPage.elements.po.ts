import { BaseElements } from "@lereta/test-automation-framework";

export default class CertificateOrderPageElements extends BaseElements {
  lnk_disputesQueue = this.page.locator("//li/a[text()='Disputes Queue']");

  txt_disputesQueueHeaderLoc = this.page.locator("//div/span[text()='Dispute Queue']");

  lnk_duplicateQueueLoc = this.page.locator("//li/a[text()='Duplicates Queue']");

  txt_duplicateQueueHeaderLoc = this.page.locator("//div/span[text()='Duplicate Queue']");

  lnk_cancelQueueLoc = this.page.locator("//li/a[text()='Cancel Queue']");

  txt_cencelQueueHeaderLoc = this.page.locator(
    "//div/span[@id='lblPageHeading' and text()='Cancel Queue']"
  );

  lnk_maintenanceLoc = this.page.locator("//li/a[text()='Maintenance']");

  txt_maintenanceHeaderLoc = this.page.locator("//h2[text()='Maintenance']");

  lnk_preferenceLoc = this.page.locator("//li/a[text()='Preference']");

  txt_preferenceHeaderLoc = this.page.locator("//span[text()='Preferences']");

  lnk_certificateHeaderLoc = this.page.locator("//a[text() = 'Certificate']");

  lnk_certificateNew = this.page.locator("//a[text()='New']");

  ipt_clientIdLoc = this.page.locator("//input[contains(@id,'_txtClientId')]");

  ipt_requestedByLoc = this.page.locator(
    "//input[@id='ctl00_ContentPlaceHolderBody_txtRequestedBy']"
  );

  ipt_lastNameLoc = this.page.locator(
    "//input[@id='ctl00_ContentPlaceHolderBody_txtBrwr1LastName']"
  );

  ipt_firstNameLoc = this.page.locator(
    "//input[@id='ctl00_ContentPlaceHolderBody_txtBrwr1FirstName'] | //input[contains(@name, 'ClientNameFirst')]"
  );

  ipt_address1Loc = this.page.locator("//input[@id='ctl00_ContentPlaceHolderBody_txtAddress1']");

  ipt_zipLoc = this.page.locator("//input[@id='ctl00_ContentPlaceHolderBody_txtZip']");

  ipt_cityLoc = this.page.locator("//input[@id='ctl00_ContentPlaceHolderBody_txtCity']");

  ipt_stateLoc = this.page.locator("//input[@id='ctl00_ContentPlaceHolderBody_txtState']");

  btn_submitButtonLoc = this.page.locator("//input[@class='btn btn-primary']");

  txt_certificateNo = this.page.locator(
    "(//span[contains(text(), 'Certificate# :')]//following-sibling::span)[1][@class = 'UIRefreshValue']"
  );

  txt_p2ClientIdLoc = this.page.locator(
    "//span[text()='P2 Client ID :']/following-sibling::*[position()=1]"
  );

  txt_certificateStatus = this.page.locator(
    "//span[text()='Status :']/following-sibling::*[position()=1]"
  );

  txt_certificateSuccess = this.page.locator(
    "//*[contains(text(), 'new certificate has been created with Certificate No')]"
  );

  btn_searchButtonLoc = this.page.locator("(//input[contains(@class,'UIRefreshActionButton')])[1]");

  ipt_CertIdent = this.page.locator("//input[contains(@id,'_txtCertIdent')]");

  lnk_searchLinkLoc = this.page.locator("//a[text()='Search']");

  lnk_clientHeaderLoc = this.page.locator("//a[text() = 'Client']");

  ipt_clientEdit = this.page.locator("//input[@value = 'Edit']");

  ipt_clientSave = this.page.locator("//input[@value = 'Save']");

  lnk_newClient = this.page.locator("//a[text() = 'New']");

  txt_clientUpdateMsg = this.page.locator(
    "(//*[contains(text(), 'Client details updated successfully')])[1]"
  );

  drpDown_LoanType = this.page.locator(
    "//select[@id = 'ctl00_ContentPlaceHolderBody_ddlLoanType']"
  );

  txt_Status_Incomplete = this.page.locator(
    "//span[text() = 'Status :']//following-sibling::span[text() = 'Incomplete [Map Analyst]']"
  );

  chk_Rush = this.page.locator("//label[text()= 'Rush']");

  chk_vacant = this.page.locator("//label[text()= 'Vacant lot / Land']");

  chk_NewContruction = this.page.locator(" //label[text()= 'New Construction']");

  chk_commercial = this.page.locator("//label[text()= 'Commericial']");

  chk_residential = this.page.locator("//label[text()= 'Residential']");

  txt_vacantlotMsg = this.page.locator(
    "//span[text()='Vacant lot / Land : ']//following-sibling::span"
  );

  txt_NewConstructionMsg = this.page.locator(
    "//span[text()='New Construction : ']//following-sibling::span"
  );

  txt_PropertytypeMsg = this.page.locator(
    "//span[text()='Property Type : ']//following-sibling::span"
  );

  lnk_EditTotalFloodWebUser = this.page.locator("//a[text() = 'Edit TotalFlood Web User']");

  ipt_P2ClientID = this.page.locator("//input[contains(@id, '_txtClientID')]");

  btn_SearchP2ClientID = this.page.locator("//input[contains(@id, '_btnSearch')]");

  btn_AddUNewUser = this.page.locator("//a[text() = 'Add New']");

  ipt_txtUserID = this.page.locator("//input[contains(@id, '_txtUserID')]");

  ipt_txtClientName = this.page.locator("(//input[contains(@id, '_txtClientName')])[1]");

  ipt_txtName = this.page.locator("//input[contains(@id, '_txtName')]");

  ipt_ClientNameContact = this.page.locator("//input[contains(@id, 'ClientNameLast')]");

  ipt_ClientAddress1Contact = this.page.locator("//input[contains(@id, 'ClientAddress1')]");

  ipt_ClientZipContact = this.page.locator("//input[contains(@id, 'ClientZip')]");

  sel_ClientCityContact = this.page.locator("//select[contains(@id, '_ddlClientCity')]");

  ipt_ClientStateContact = this.page.locator("(//input[contains(@id, 'ClientState')])[1]");

  ipt_ClientNameBilling = this.page.locator("//input[contains(@id, 'BillingNameLast')]");

  ipt_ClientAddress1Billing = this.page.locator("//input[contains(@id, 'BillingAddress1')]");

  ipt_ClientZipBilling = this.page.locator("//input[contains(@id, 'BillingZip')]");

  sel_ClientCityBilling = this.page.locator("//select[contains(@id, '_ddlBillingCity')]");

  ipt_ClientStateBilling = this.page.locator("(//input[contains(@id, 'BillingState')])[1]");

  ipt_ClientNameServicing = this.page.locator("//input[contains(@id, 'ServicingNameLast')]");

  ipt_ClientAddress1Servicing = this.page.locator("//input[contains(@id, 'ServicingAddress1')]");

  ipt_ClientZipServicing = this.page.locator("//input[contains(@id, 'ServicingZip')]");

  sel_ClientCityServicing = this.page.locator("//select[contains(@id, '_ddlServicingCity')]");

  ipt_ClientStateServicing = this.page.locator("(//input[contains(@id, 'ServicingState')])[1]");

  btn_ClientNext = this.page.locator("//input[contains(@id, 'Next')]");

  label_ClientIDCreationMsg = this.page.locator(
    "//div[contains(text(), '** The new client has been saved with P2 Client ID')]"
  );

  select_ddlGroup = this.page.locator("//select[contains(@id, 'ddlGroup')]");

  select_ddlUserType = this.page.locator("//select[contains(@id, '_ddlUserType')]");

  ipt_txtEmailId = this.page.locator("//input[contains(@id, '_txtEmailId')]");

  btn_imgbtnSave = this.page.locator("//input[contains(@id, 'imgbtnSave')]");

  txt_UserAddMsg = this.page.locator("//div[text() = 'User details inserted successfully.']");

  txt_UserEditMsg = this.page.locator("//div[text() = 'User details updated successfully.']");

  btn_EditNewUser = this.page.locator("//a[text() = 'Edit']");

  btn_DeleteNewUser = this.page.locator("//a[text() = 'Delete']");

  tab_BillingDetails = this.page.locator("//span[text() = 'Billing Details']");

  chk_Variable = this.page.locator("//label[text() = 'Variable']");

  ipt_txtNotes = this.page.locator("//textarea[contains(@id, '_txtNotes')]");

  drpDown_ddlCostBranch = this.page.locator("//select[contains(@id, 'ddlCostBranch')]");

  drpDown_ddlCostModify = this.page.locator("//select[contains(@id, 'ddlCostModify')]");

  labelCenterForBranch = this.page.locator(
    "(//span[text() = 'Check Cost Center For Branch:']//following-sibling::span[contains(@id, 'Label')])[1]"
  );

  labelCenterModifyable = this.page.locator(
    "(//span[text() = 'Cost Center Modifyable:']//following-sibling::span[contains(@id, 'Label')])[1]"
  );

  tab_otherInformation = this.page.locator("//span[text() = 'Other Information']");

  ipt_txtCommitNo = this.page.locator("//input[contains(@name, 'txtCommitNo')]");

  ipt_ResearchNote = this.page.locator("//textarea[contains(@id, 'ResearchNote')]");

  ipt_ClientSupportNote = this.page.locator("//textarea[contains(@id, 'ClientSupportNote')]");

  txt_certificateUpdateMsg = this.page.locator(
    "(//*[contains(text(), 'The changes to the certificate are saved.')])[1]"
  );

  txt_commitmentTxt = this.page.locator(
    "//span[text() = 'Commitment #:']//following-sibling::span"
  );
  txt_AlrighyPopUp = this.page.locator("//p[text() = 'Alright!']//ancestor::button");
// Certificate Search Elements
  lnk_certificateSearchHeader = this.page.locator("//a[@aria-label='SearchCurrent page' and text() = 'Search']");
  
  ipt_certificateNumberSearch = this.page.locator("//input[@id='ctl00_ContentPlaceHolderBody_txtCertIdent']");
  
  btn_certificateSearch = this.page.locator("//input[contains(@id, 'imgbtnSearchTop')]");
  
  lnk_viewDetailsFirst = this.page.locator("(//a[text() = 'View Details >>'])[1]");

  // Certificate PDF Button
  btn_certPdf = this.page.locator("//input[@value='Cert PDF']");

  // Previous Flood Information Section
  section_previousFloodInfo = this.page.locator("#DIVAreaToTogglePreviousFloodInformation");

  // Previous Flood Information Elements - Column 1
  txt_commName = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('Comm.Name :') + span.UIRefreshValue");
  
  txt_county = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('County :') + span.UIRefreshValue");
  
  txt_pComm = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('PComm :') + span.UIRefreshValue");
  
  txt_firmPanel = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('Firm Panel :') + span.UIRefreshValue");
  
  txt_commty = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('Commty.# :') + span.UIRefreshValue");
  
  txt_effDate = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('Eff.Date :') + span.UIRefreshValue");
  
  txt_structureFloodZone = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('Structure Flood Zone :') + span.UIRefreshValue");

  // Previous Flood Information Elements - Column 2
  txt_partStatus = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('Part. Status :') + span.UIRefreshValue");
  
  txt_msa = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('MSA :') + span.UIRefreshValue");
  
  txt_necta = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('Necta :') + span.UIRefreshValue");
  
  txt_noNfipMap = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('No NFIP Map :') + span.UIRefreshValue");
  
  txt_lomaDate = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('LOMA Date :') + span.UIRefreshValue");
  
  txt_fhStatus = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('FH Status :') + span.UIRefreshValue");
  
  txt_hmda = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('HMDA :') + span.UIRefreshValue");

  // Previous Flood Information Elements - Column 3
  txt_state = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('State :') + span.UIRefreshValue");
  
  txt_panel = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('Panel# :') + span.UIRefreshValue");
  
  txt_bfe = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('BFE :') + span.UIRefreshValue");
  
  txt_propertyFloodZone = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('Property Flood Zone :') + span.UIRefreshValue");
  
  txt_cobraDate = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('Cobra Date :') + span.UIRefreshValue");
  
  txt_censusTract = this.page.locator("#DIVAreaToTogglePreviousFloodInformation span.UIRefreshTitle:has-text('Census Tract :') + span.UIRefreshValue");
}
