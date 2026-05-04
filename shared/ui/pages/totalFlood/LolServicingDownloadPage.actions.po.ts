import { BasePage } from "@lereta/test-automation-framework";
import { Page } from "@playwright/test";
import LolServicingDownloadPageElements from "shared/ui/pages/totalFlood/LolServicingDownloadPage.elements.po";

export default class LolServicingDownloadPageActions extends BasePage {
  elements: LolServicingDownloadPageElements;

  constructor(public page: Page) {
    super(page);
    this.elements = new LolServicingDownloadPageElements(page);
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

  async getLolRevisionsHeaderValues() {
    await this.elements.tbl_lolRevisions.waitFor({ state: "visible" });
    const isVisible = await this.elements.tbl_lolRevisions.isVisible();
    const title = (await this.elements.txt_lolRevisionsTitle.textContent())?.trim() ?? "";
    const fromToText = (await this.elements.txt_lolRevisionsFromTo.textContent())?.trim() ?? "";
    const clientCodeText = (await this.elements.txt_lolRevisionsClientCode.textContent())?.trim() ?? "";

    return {
      isVisible,
      title,
      fromToText,
      clientCodeText,
    };
  }

  async getLolRevisionsResultsTableValues() {
    await this.elements.tbl_lolRevisionsResults.waitFor({ state: "visible" });
    const isVisible = await this.elements.tbl_lolRevisionsResults.isVisible();
    const headers = (await this.elements.lst_lolRevisionsResultHeaders.allTextContents()).map((header) =>
      header.trim()
    );
    const rowCount = await this.elements.lst_lolRevisionsResultRows.count();

    return {
      isVisible,
      headers,
      rowCount,
    };
  }

  async getLolRevisionsFirstRowDownloadLinkTexts() {
    await this.elements.row_lolRevisionsFirstResult.waitFor({ state: "visible" });
    const downloadReportText =
      (await this.elements.lnk_lolRevisionsFirstDownloadReport.textContent())?.trim() ?? "";
    const summaryAndCertificatesText =
      (await this.elements.lnk_lolRevisionsFirstSummaryAndCertificates.textContent())?.trim() ?? "";

    return {
      downloadReportText,
      summaryAndCertificatesText,
    };
  }

  async isLolRevisionsMenuVisible() {
    return this.elements.lnk_lolRevisionsMenu.isVisible();
  }

  async downloadLolRevisionsFirstRowItems(downloadDir: string) {
    const fs = require("fs");
    if (!fs.existsSync(downloadDir)) {
      fs.mkdirSync(downloadDir, { recursive: true });
    }

    const [downloadReport] = await Promise.all([
      this.page.waitForEvent("download", { timeout: 30000 }),
      this.elements.lnk_lolRevisionsFirstDownloadReport.click(),
    ]);
    const downloadReportFileName = downloadReport.suggestedFilename();
    const downloadReportFilePath = `${downloadDir}\\${downloadReportFileName}`;
    await downloadReport.saveAs(downloadReportFilePath);

    const [summaryAndCertificates] = await Promise.all([
      this.page.waitForEvent("download", { timeout: 30000 }),
      this.elements.lnk_lolRevisionsFirstSummaryAndCertificates.click(),
    ]);
    const summaryAndCertificatesFileName = summaryAndCertificates.suggestedFilename();
    const summaryAndCertificatesFilePath = `${downloadDir}\\${summaryAndCertificatesFileName}`;
    await summaryAndCertificates.saveAs(summaryAndCertificatesFilePath);

    return {
      downloadReport: {
        fileName: downloadReportFileName,
        filePath: downloadReportFilePath,
      },
      summaryAndCertificates: {
        fileName: summaryAndCertificatesFileName,
        filePath: summaryAndCertificatesFilePath,
      },
    };
  }
}
