import { BaseElements } from "@lereta/test-automation-framework";

export default class LolServicingDownloadPageElements extends BaseElements {
  tbl_lolRevisions = this.page.locator("//h1[normalize-space()='LOL Revisions']/ancestor::table[1]");

  txt_lolRevisionsTitle = this.page.locator("//h1[normalize-space()='LOL Revisions']");

  txt_lolRevisionsFromTo = this.page.locator("//td[contains(., 'From :') and contains(., 'To :')]");

  txt_lolRevisionsClientCode = this.page.locator("//td[contains(., 'Client code:')]");

  tbl_lolRevisionsResults = this.page.locator("//table[.//td[normalize-space()='Download Report']]");

  lst_lolRevisionsResultHeaders = this.page.locator("//table[.//td[normalize-space()='Download Report']]//td[@class='reptitle']");

  lst_lolRevisionsResultRows = this.page.locator("//table[.//td[normalize-space()='Download Report']]//tr[td[@class='details']]");

  row_lolRevisionsFirstResult = this.page.locator("(//tr[td[@class='details']//a[contains(@href,'downloadXlsx(')]])[1]");

  lnk_lolRevisionsFirstDownloadReport = this.page.locator("(//a[contains(@href,'downloadXlsx(')])[1]");

  lnk_lolRevisionsFirstSummaryAndCertificates = this.page.locator("(//a[contains(@href,'downloadAndRefresh(')])[1]");

  lnk_lolRevisionsMenu = this.page.locator("#LOLRevisions");
}
