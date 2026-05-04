import { BaseElements } from "@lereta/test-automation-framework";
export default class ReportsPageElements extends BaseElements {
  lnk_reports = this.page.locator("//span[@id= 'Reports']");

  lnk_volumereports = this.page.locator("//a[text() = 'Volume Report']");

  lnk_floodStatusReports = this.page.locator("(//a[text() = 'Flood Status Report'])[1]");

  lnk_automationReports = this.page.locator("//a[text() = 'Automation Report']");

  lnk_floodPositiveReports = this.page.locator("//a[text() = 'Flood Positive Report']");

  lnk_turnaroundReports = this.page.locator("//a[text() = 'Turnaround Report']");

  lnk_activityReports = this.page.locator("//a[text() = 'Activity Report']");

  header_reports = this.page.locator("(//span[text() = 'Reports'])[last()]");

  lnk_lifeRevisionReport = this.page.locator(
    "(//a[text() = 'Life Of Loan Revision Report'])[last()]"
  );

  txt_volumereports = this.page.locator("//h1[text() = 'Volume Report']");

  txt_floodStatusReports = this.page.locator("//h1[text() = 'Flood Status Report']");

  txt_automationReports = this.page.locator("//h1[text() = 'Automation Report']");

  txt_floodPositiveReports = this.page.locator("//h1[text() = 'Flood Positive Report']");

  txt_turnaroundReports = this.page.locator("//h1[text() = 'Turnaround Report']");

  txt_activityReports = this.page.locator("//h1[text() = 'Activity Report']");

  txt_lifeRevisionReport = this.page.locator("//h1[text() = 'Life Of Loan Revision Report']");

  ipt_dateFrom = this.page.locator("//input[@name = 'dateFrom']");

  ipt_dateTo = this.page.locator("//input[@name = 'dateTo']");

  btn_Report = this.page.locator("//input[@value= 'Report']");

  chkBox_MultiLevel = this.page.locator("//input[@name= 'MultiLevel']");

  chkBox_chTransferedPolicy = this.page.locator("//input[@name= 'chTransferedPolicy']");

  txt_TotalRecords = this.page.locator(
    "((//td[contains(text(), 'Total')])[last()])"
  );

  drpDown_CertType = this.page.locator("//select[@name= 'certType']");

  txt_CertTypeBasic = this.page.locator("(//td[contains(text(), 'BASIC')])[last()]");

  txt_CertTypeLol = this.page.locator("(//td[contains(text(), 'LOL')])[last()]");
}
