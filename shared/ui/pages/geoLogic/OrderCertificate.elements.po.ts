import { BaseElements } from "@lereta/test-automation-framework";

export default class GeoOrderCertificateElements extends BaseElements {
  lnk_OrderCertificatesLoc = this.page.locator("//a[@aria-label='Order Certificates']");

  ipt_LoanId = this.page.locator("//input[@id='ctl00_cpBody_txtLoanID']");

  ipt_BorrowerLastNameLoc = this.page.locator("//*[@id='ctl00_cpBody_txtBorrowerLastName']");

  ipt_HouseNoLoc = this.page.locator("//*[@name='ctl00$cpBody$txtHouseNo']");

  ipt_StreetLoc = this.page.locator("//*[@name='ctl00$cpBody$txtStreet']");

  ipt_Zicode1Loc = this.page.locator("//*[@name='ctl00$cpBody$txtZIP5']");

  ipt_Zicode2Loc = this.page.locator("//*[@name='ctl00$cpBody$txtZIP5']//following-sibling::input");

  drpdwn_state = this.page.locator("//select[@id = 'ctl00_cpBody_ddState']");

  ipt_CityLoc = this.page.locator("//*[@name='ctl00$cpBody$txtCity']");

  btn_SubmitLoc = this.page.locator("//*[@name='ctl00$cpBody$btnSubmit']");

  txt_PreviousPageButtonLoc = this.page.locator("//a[contains(text(),'Previous Page')]");

  txt_FloodCertificateHeaderLoc = this.page.locator("//*[@id='ctl00_PageContent_lblHeader']");

  txt_pdfContent = this.page.locator("//div[@id = 'pdfContent']");

  lnk_ViewOrPrintCertificatesLoc = this.page.locator("//a[@aria-label='View/Print Certificates']");

  chk_Loan_Number = this.page.locator("(//input[@value = 'Loan_Number']//parent::td//label)[1]");

  chk_Additional_Loan_ID = this.page.locator(
    "(//input[@value = 'Additional_Loan_ID']//parent::td//label)[1]"
  );

  chk_Cert_No = this.page.locator("(//input[@value = 'Cert_No']//parent::td//label)[1]");

  chk_Zip = this.page.locator("(//input[@value = 'Zip']//parent::td//label)[1]");

  ipt_searchBox = this.page.locator("//*[@name='ctl00$cpBody$search']");

  txt_ViewPrintCertPageTitleLoc = this.page.locator("//*[@id='ctl00_cpBody_lHeader']");

  btn_submit = this.page.locator("//*[@id='ctl00_cpBody_submit1']");

  ipt_searchBoxZip = this.page.locator("//*[@name='ctl00$cpBody$txtZIP']");

  ipt_searchBoxStreet = this.page.locator("//*[@name='ctl00$cpBody$txtStreet']");

  chk_rbAllPendingOrders = this.page.locator(
    "//input[@value = 'rbAllPendingOrders']//parent::span//label"
  );

  chk_rbLast5 = this.page.locator("//input[@value = 'rbLast5']//parent::span//label");

  chk_rbLast10 = this.page.locator("//input[@value = 'rbLast10']//parent::span//label");

  chk_rbLast30 = this.page.locator("//input[@value = 'rbLast30']//parent::span//label");

  btn_submitSearch = this.page.locator("//*[@id='ctl00_cpBody_Button1']");

  lnk_CustomerServiceRequestLoc = this.page.locator(
    "//*[@id='UIRefreshBlockMain_IFL']//a[@aria-label='Customer Service Request']"
  );

  ipt_CSRNameLoc = this.page.locator("//div/input[contains(@id,'tbName')]");

  ipt_CSRPhoneNumberLoc = this.page.locator("//div/input[contains(@id,'tbPhoneNumber')]");

  ipt_CSREmailAddressLoc = this.page.locator("//div/input[contains(@id,'tbEmailAddress')]");

  ipt_CSRCertNoLoc = this.page.locator("//div/input[contains(@id,'tbCertNo')]");

  ipt_CSRCompanyLoc = this.page.locator("//div/input[contains(@id,'tbCompany')]");

  ipt_CSRFaxNumberLoc = this.page.locator("//div/input[contains(@id,'tbFaxNumber')]");

  drpDown_CSTypeOfRequest = this.page.locator("//div/select[contains(@id,'ddTypeOfRequest')]");

  txt_CSRCommentsLoc = this.page.locator("//div/textarea[contains(@id,'tbComments')]");

  btn_CSRSubmit = this.page.locator("//div/input[contains(@id,'CustomerRequest')]");

  msg_CSRSuccessThankYou = this.page.locator("//b[text() = 'Thank You']");

  msg_CustomerServiceSuccessMessage = this.page.locator(
    "//div[contains(@id,'pnlLAConfirmation')]/span[text()='Customer Service was notified of your request.']"
  );

  lnk_Reports = this.page.locator("//*[@id='UIRefreshBlockMain_IFL']//a[@aria-label='Reports']");

  lnk_ReportHeaderLoc = this.page.locator("//*[@class='UIRefreshMainContentAreaHead']/h2");

  ipt_ReportNameLoc = this.page.locator("//*[@name='ctl00$cpBody$ddlReportName']");

  ipt_ReportServiceTypeLoc = this.page.locator("//*[@name='ctl00$cpBody$ddlServiceType']");

  ipt_ReportCustomerLenderLoc = this.page.locator("//*[@name='ctl00$cpBody$lbLender']/option");

  ipt_ReportOrderDateFromLoc = this.page.locator("//*[@name='ctl00$cpBody$txtOrderDateFrom']");

  ipt_ReportPerviousDate = this.page.locator("(//th[@class = 'prev']//*[@class = 'iconify'])[1]");

  ipt_ReportSelectDate = this.page.locator("(//td[@class = 'day' and text() = '11'])[1]");

  ipt_ReportCurrentDate = this.page.locator("(//td[@class = 'day active'])[last()]");

  ipt_ReportOrderDateToLoc = this.page.locator("//*[@name='ctl00$cpBody$txtOrderDateTo']");

  btn_ReportBtnLoc = this.page.locator("//*[@name='ctl00$cpBody$btnReport']");

  header_ReporResultHeaderLoc = this.page.locator(
    "//*[contains(@id,'VisibleReportContentReportViewer')]//table//td//div/span[contains(text(),'Report')]"
  );

  lnk_Transfer_Cancellations = this.page.locator(
    "//ul[@class = 'UIRefreshHiddenList']//a[text()='Transfer/Cancellations']"
  );

  ipt_txtCertNO = this.page.locator("//input[@Id = 'ctl00_cpBody_txtCertNO']");

  ipt_txtCertNoSeq = this.page.locator("//input[@Id = 'ctl00_cpBody_txtCertNoSeq']");

  btn_txtCertNoSeq = this.page.locator("//input[@Id = 'ctl00_cpBody_Transfer']");

  header_Transfer_Cancellations = this.page.locator(
    "//span[text() = 'Cancellations/Service Transfers']"
  );

  btn_CancelOrder = this.page.locator("//input[@value = 'Cancel Order']");

  chk_cancelOrder = this.page.locator("//span[@class= 'UIRefreshCustomMark']");

  txt_MANUALOrder = this.page.locator("//span[contains(text(), 'MANUAL')]");

  drpdown_ServiceType = this.page.locator("//select[@id = 'ctl00_cpBody_ddServiceType']");

  drpdown_LoanTypes = this.page.locator("//select[@id = 'ctl00_cpBody_ddLoanTypes']");

  drpdown_PropertyTypes = this.page.locator("//select[@id = 'ctl00_cpBody_ddPropertyTypes']");

  txt_AlrighyPopUp = this.page.locator("//p[text() = 'Alright!']");
}
