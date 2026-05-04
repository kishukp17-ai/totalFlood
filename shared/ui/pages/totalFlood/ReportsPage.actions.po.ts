import { BasePage } from "@lereta/test-automation-framework";
import { Page } from "@playwright/test";
import ReportPage from "shared/ui/pages/totalFlood/ReportsPage.elements.po";
import { setTimeout } from "node:timers/promises";

export default class ReportsPageActions extends BasePage {
  elements: ReportPage;

  constructor(public page: Page) {
    super(page);
    this.elements = new ReportPage(page);
  }

  goto(..._args: any[]): Promise<void> {
    throw new Error("Method not implemented.");
  }

  waitForPageToLoad(): Promise<void> {
    throw new Error("Method not implemented.");
  }

  refresh(): Promise<void> {
    throw new Error("Method not implemented.");
  }

  async verifyVolumeReports() {
    await this.elements.lnk_reports.click();
    await this.elements.lnk_volumereports.click();
  }

  async verifyFloodStatusReports() {
    await this.elements.lnk_reports.click();
    await this.elements.header_reports.hover();
    await this.elements.lnk_floodStatusReports.click();
  }

  async verifyAutomationReports() {
    await this.elements.lnk_reports.click();
    await this.elements.lnk_automationReports.click();
  }

  async verifyFloodPositiveReports() {
    await this.elements.lnk_reports.click();
    await this.elements.lnk_floodPositiveReports.click();
  }

  async verifyTurnaroundReports() {
    await this.elements.lnk_reports.click();
    await this.elements.lnk_turnaroundReports.click();
  }

  async verifyActivityReports() {
    await this.elements.lnk_reports.click();
    await this.elements.lnk_activityReports.click();
  }

  async verifyLifeOfLoanRevisionReports() {
    await this.elements.lnk_reports.click();
    await this.elements.lnk_lifeRevisionReport.click();
  }

  async enterDateFieldToGenerateReport() {
    await this.elements.ipt_dateFrom.clear();
    await this.elements.ipt_dateFrom.fill("01/01/2024");
    await this.elements.ipt_dateTo.clear();
    await this.elements.ipt_dateTo.fill("01/01/2025");
  }

  async verifyCheckboxisSelected(txt: string) {
    if (txt == "Volume Report" || txt == "Flood Positive Report" || txt == "Activity Report") {
      //await this.elements.chkBox_MultiLevel.setChecked(true);
      await this.elements.chkBox_chTransferedPolicy.setChecked(true);
    } else if (
      txt == "Flood Status Report" ||
      txt == "Automation Report" ||
      txt == "Turnaround Report" ||
      txt == "Life Of Loan Revision Report"
    ) {
      // await this.elements.chkBox_MultiLevel.setChecked(true);
    }
  }

  async clickReportBtnOnToGenerateReport() {
    await this.elements.btn_Report.waitFor({ state: "visible" });
    await this.elements.btn_Report.click();
    await setTimeout(9000);
  }

  async selectCertType(CertType: string) {
    await this.elements.drpDown_CertType.waitFor({ state: "visible" });
    await this.elements.drpDown_CertType.selectOption(CertType);
  }
}
