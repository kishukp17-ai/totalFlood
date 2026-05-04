import { BaseElements } from "@lereta/test-automation-framework";

export default class OrderPageElements extends BaseElements {
  btn_nextStep = this.page.locator("//input[@name='prodList' or @name = 'BTTN']");

  radio_basicbtn = this.page.locator("//input[@name = 'FloodType' and @value = 'Basic']");

  radio_LoLbtn = this.page.locator("//input[@name = 'FloodType' and @value = 'LOL']");

  sel_clientId = this.page.locator("//select[@name = 'clientId']");

  ipt_productEmailId = this.page.locator("//input[@name = 'productEmailId']");

  ipt_borr1ln = this.page.locator("//input[@name = 'borr1ln']");

  ipt_borr1fn = this.page.locator("//input[@name = 'borr1fn']");

  ipt_propAddr1 = this.page.locator("//input[@name = 'propAddr1']");

  ipt_propCity = this.page.locator("//input[@name = 'propCity']");

  ipt_propZip = this.page.locator("//input[@name = 'propZip']");

  sel_stateCd = this.page.locator("//select[@name = 'stateCd']");

  ipt_propCntyDesc = this.page.locator("//input[@name = 'propCntyDesc']");

  btn_orderNow = this.page.locator("//input[@value = 'Order Now']");

  btn_refresh = this.page.locator("//input[@value = 'Refresh']");

  txt_orderStatus = this.page.locator("(//tr[@class = 'repdetail'])//td//span");

  txt_orderType = this.page.locator("(//tr[@class = 'repdetail']//td[@onclick])[5]");

  txt_floodStatus = this.page.locator(
    "//tr[@class = 'repdetail']//td[@nowrap]//a[contains(@href, 'Flood Status')]"
  );

  txt_certNo = this.page.locator("(//tr[@class = 'repdetail']//td[@onclick])[4]");

  txt_certNoSearch = this.page.locator("(//td[contains(@onclick, 'certNo=')]//following-sibling::td[contains(text(), '-')])[1]");

  clk_Search = this.page.locator("//span[@id= 'Search']");

  sel_advancedSearch = this.page.locator("//a[text() = 'Advanced Flood Search']");

  ipt_certNo = this.page.locator("//input[@name = 'certNo']");

  btn_SubmitSearch = this.page.locator("//input[@name = 'SubmitSearch1']");

  txt_referenceNo = this.page.locator("((//tr[@class = 'repdetail']//td[@onclick]))[1]");

  txt_readReferenceNo = this.page.locator("(//td[text() = 'Reference # :']//following-sibling::td)[1]");

  ipt_reqNo = this.page.locator("//input[@name = 'reqId']");

  txt_refNoSearch = this.page.locator("((//td[@class = 'repdetail'])//a)[last()]");

  ipt_LoanNo = this.page.locator("//input[@name = 'loanNo']");

  txt_LoanNoSearch = this.page.locator("(//td[@class = 'repdetail'])[14]");

  ipt_AdditionalLoan = this.page.locator("//input[@name='loanNo2']");

  ipt_Loan = this.page.locator("//input[@name = 'loanNo']");

  txt_AdditionalLoanNoDetailsPage = this.page.locator(
    "(//td [contains(text () , 'Additional Loan')]//following-sibling::td)[1]"
  );

  drpDown_LoanType = this.page.locator("//select[@name = 'loanCd']");

  cancelFloodCertificate = this.page.locator("//td[text() = 'Order Status :']//following-sibling::td[text() = 'Cancelled']");

  addRushFloodCertificate = this.page.locator("//input[@name='AddRush'] | //td[normalize-space(text())='Rush :']/following-sibling::td[1]");

  cancelLolCertificate = this.page.locator("//input[@name='CancelLOL'] | //td[text() = 'Order Status :']//following-sibling::td[text() = 'Cancelled']");

  lnk_InvalidAddressConfig = this.page.locator("//a[contains(text(), '000')]");

  lnk_UploadLegalDoc = this.page.locator("//span[contains(text(), 'Upload Legal Documentation')]");

  btn_FileUpload = this.page.locator("//div[text() = 'Click to add new file']");

  btn_Send = this.page.locator("//button[text() = 'Send']");

  txt_MapAnalyst = this.page.locator("//*[contains(text(),'Map Analyst')]");

  msg_unaccptedException = this.page.locator("//li[contains(text(), 'unaccepted extension')]");

  ipt_certSeqNum= this.page.locator("//input[@name = 'certSeqNum']");

  lst_orderTable = this.page.locator("(//form[@name = 'frmViewStat']//table)[2]//tr[@onmouseover]")

  ipt_commitNo = this.page.locator("//input[@name = 'commitNo']");
  
  sel_allFromTodaySearch = this.page.locator("//a[normalize-space()='All from today']");

  header_quickSearch = this.page.locator("//span[text() = 'Quick Searches']");

  sel_allFromYesterdaySearch = this.page.locator("//a[normalize-space()='All from yesterday']");

  sel_allFromThisWeekSearch = this.page.locator("//a[normalize-space()='All from this week']");

  sel_allFromLastWeekSearch = this.page.locator("//a[normalize-space()='All from this week']");

  sel_allFromThisMonthSearch = this.page.locator("//a[normalize-space()='All from this month']");

  sel_allFromLastMonthSearch = this.page.locator("//a[normalize-space()='All from last month']");

  ipt_custRemReqId = this.page.locator("//input[@name = 'remReqId']");

  lst_orderTableFromSearch = this.page.locator("(//form[@name = 'frmViewStat']//table)[3]//tr[@onmouseover]")

  lnk_help = this.page.locator("//a[text() = 'Help']");

  lnk_contactInformation = this.page.locator("//a[text() = 'Contact Information']");

  txt_headQuarter = this.page.locator("//b[text() = 'Corporate Headquarters']");

  txt_contactInfo = this.page.locator("//h1[text() = 'Contact Information for LERETA, LLC']");

  ipt_emailAddress = this.page.locator("//input[@name = 'from']");

  ipt_lastname = this.page.locator("//input[@name = 'lastname']");

  ipt_firstname = this.page.locator("//input[@name = 'firstname']");

  ipt_companyname= this.page.locator("//input[@name = 'companyname']");

  ipt_subject= this.page.locator("//input[@name = 'subject']");

  textArea_subjectBody= this.page.locator("//textarea[@name = 'body']");

  ipt_workphone= this.page.locator("//input[@name = 'workphone']");

  btn_emailsubmit= this.page.locator("//input[@name = 'submit']");

  txt_emailSent= this.page.locator("//h1[text() = 'Email Sent!']")

  drpDown_reqBy= this.page.locator("//select[@name = 'reqBy']")

  drpDown_clientId= this.page.locator("//select[@name = 'clientId']")

  ipt_dateFrom = this.page.locator("//input[@name = 'dateFrom']");

  ipt_dateTo = this.page.locator("//input[@name = 'dateTo']");

  btn_SubmitSearch2 = this.page.locator("//input[@name = 'SubmitSearch2']");

  // PDF Certificate Links
  lnk_certificateNumber = this.page.locator("//input[@name='CERTNO1']//ancestor::*//a[contains(text(), '-')]");

  lnk_viewPrintCertificate = this.page.locator("//a[@title='View/Print Certificate']");
}
