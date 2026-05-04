import { BaseElements } from "@lereta/test-automation-framework";

export default class EpcCreateLoanPageLocators extends BaseElements {
  lnkMenu = this.page.locator("(//button[@title= 'Apps'])[1]");
  lnkPipeline = this.page.locator("//button[@id='pipeline']");
  btnNewLoan = this.page
    .frameLocator("//iframe[@title = 'pipeline']")
    .locator("//button[@aria-label= 'New Loan']");
  btnPublicLoanTemplates = this.page.locator(
    "//div[@data-testid= 'navigation-item']//span[text() = 'Public Loan Templates']"
  );
  btnCompanywide = this.page
    .locator("[data-testid='navigation-item']")
    .filter({ hasText: "Companywide" });
  btnCompanywideTemplate = this.page.locator("(//div[@data-testid= 'navigation-item'])[1]");
  btnApply = this.page.getByRole("button", { name: "Apply" });
  mainFrame = this.page.frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']");
  formFrame = this.mainFrame.frameLocator("//iframe[@title = 'Forms Frame']");
  lnkBorrowerInformation = this.formFrame.locator(
    "//p[text() = 'Borrower Information']//parent::div"
  );
  iptBorrowerFirstName = this.formFrame.locator(
    "(//label[text() = 'First Name ']//ancestor::div[@class = 'em-ds-label']//following-sibling::div//input)[1]"
  );
  iptBorrowerLastName = this.formFrame.locator(
    "(//label[text() = 'Last Name ']//ancestor::div[@class = 'em-ds-label']//following-sibling::div//input)[1]"
  );
  iptBorrowerMiddleName = this.formFrame.locator(
    "(//label[text() = 'Middle Name ']//ancestor::div[@class = 'em-ds-label']//following-sibling::div//input)[1]"
  );
  btnSave = this.mainFrame.locator("//button[text() = 'Save']");
  lnkApplicationView = this.formFrame.getByText("Application View");
  lnkPropertyTitleTrust = this.formFrame.locator(
    "//p[text() = 'Property, Title & Trust']//parent::div"
  );
  iptStreetAddress = this.formFrame.locator(
    "//label[text() = 'Street Address']//ancestor::div[@class = 'em-ds-label']//following-sibling::div//input"
  );
  iptCity = this.formFrame.locator(
    "//label[text() = 'City']//ancestor::div[@class = 'em-ds-label']//following-sibling::div//input"
  );
  ipt_State = this.formFrame.locator(
    "//label[text() = 'State']//ancestor::div[@class = 'em-ds-label']//following-sibling::div//input"
  );
  iptZip = this.formFrame.locator(
    "//label[text() = 'Zip']//ancestor::div[@class = 'em-ds-label']//following-sibling::div//input"
  );
  loanLeftNavFrame = this.mainFrame.frameLocator("//iframe[@id = 'loanLeftNavIframe'] | //iframe[@id = 'guest-loanLeftNavIframe-sandbox-1']");

  lnkForms = this.loanLeftNavFrame.locator(
    "//span[text() = 'Forms']//ancestor::div[@role= 'menuitem']"
  );
  lnkServices = this.loanLeftNavFrame.locator("//span[text() = 'Services']//parent::div");
  lnkAllServices = this.loanLeftNavFrame.locator("//span[text() = 'All Services']//parent::div");
  serviceLandingUIFrame = this.mainFrame.frameLocator(
    "//iframe[contains(@id, 'ServiceLandingUI')]"
  );
  btnOrderService = this.serviceLandingUIFrame.locator(
    "//button[text() = 'Order Service']"
  );
  lnkFloodService = this.serviceLandingUIFrame.locator(
    "//span[text() = 'Flood']//parent::span[contains(@class, 'truncate')]"
  );
  lnkLeretaFloodServices = this.serviceLandingUIFrame.locator(
    "//span[text() = 'LERETA FLOOD SERVICES']//parent::span[contains(@class, 'truncate')]"
  );
  btnNextTemplate = this.serviceLandingUIFrame.locator("//button[text() = 'Next']");
  downloadsFrame = this.serviceLandingUIFrame
    .frameLocator("//iframe[@title= 'ssfHostAdapterIFrame']")
    .frameLocator("//iframe[contains(@id, 'guest-ENCW-sandbox-1')]");
  labelSingleCertification = this.downloadsFrame.locator(
    "//label[text() = 'Single Certification']"
  );
  btnSubmit = this.downloadsFrame.locator("//button[text() = 'Submit']");
  lnkQaFloodProduct = this.serviceLandingUIFrame.locator(
    "//span[text() = 'QAFloodProduct']//parent::span[contains(@class, 'truncate')]"
  );
  txtPopUp = this.downloadsFrame.getByText("Please wait while we process your request.");
  btnPdfCancel = this.downloadsFrame.getByRole("button");
  btnDocumentViewer = this.downloadsFrame.locator("//div[text() = 'Document Viewer']");
  txtcertificateNumber = this.downloadsFrame.locator("//div[@id = 'certificateNumber']");
  txtOrderStatus = this.downloadsFrame.locator(
    "//b[text() = 'Order Status']//parent::div//following-sibling::div//div"
  );
  labelLifeofLoanCertification = this.downloadsFrame.locator("//label[text() = 'Life-of-Loan']");
}
