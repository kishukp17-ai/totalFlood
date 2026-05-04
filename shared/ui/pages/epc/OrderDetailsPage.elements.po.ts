import { BaseElements } from "@lereta/test-automation-framework";

export default class EPCOrderDetailsPageElements extends BaseElements {
  iptInstanceId = this.page.locator("//input[@id = 'instance-id']");
  btnNext = this.page.locator("//button[@id = 'btn-next']");
  iptUserId = this.page.locator("//input[@id = 'userId']");
  iptPasswordId = this.page.locator("//input[@id = 'password']");
  btnLogin = this.page.locator("//button[@name = 'login']");
  msgWaitSpinner = this.page.locator("#em-wait-message");
  lnkMenu = this.page.locator("(//button[@role = 'menuitem'])[1]");
  lnkPipeline = this.page.locator("#pipeline]");
  btnNewLoan = this.page
    .frameLocator("//iframe[@title = 'pipeline']")
    .locator("//button[@aria-label= 'New Loan']");
  btnPublicLoanTemplates = this.page.locator(
    "//div[@data-testid= 'navigation-item']//span[text() = 'Public Loan Templates']"
  );
  btnCompanywide = this.page.locator(
    "//div[@data-testid= 'navigation-item']//span[text() = 'Companywide']"
  );
  btnCompanywideTemplate = this.page.locator("(//div[@data-testid= 'navigation-item'])[1]");
  btnApply = this.page.locator("//button[text() = 'Apply']");
  lnkBorrowerInformation = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[@title = 'Forms Frame']")
    .locator(
      "//span[text() = 'Borrower Information']//parent::div//ancestor::div[@role = 'button']"
    );
  iptBorrowerFirstName = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[@title = 'Forms Frame']")
    .locator(
      "(//label[text() = 'First Name ']//ancestor::div[@class = 'em-ds-label']//following-sibling::div//input)[1]"
    );
  iptBorrowerLastName = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[@title = 'Forms Frame']")
    .locator(
      "(//label[text() = 'Last Name ']//ancestor::div[@class = 'em-ds-label']//following-sibling::div//input)[1]"
    );
  iptBorrowerMiddleName = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[@title = 'Forms Frame']")
    .locator(
      "(//label[text() = 'Middle Name ']//ancestor::div[@class = 'em-ds-label']//following-sibling::div//input)[1]"
    );
  btnSave = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .locator("//button[text() = 'Save']");
  lnkApplicationView = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[@title = 'Forms Frame']")
    .locator("//a[contains(text(), 'Application View')]");
  lnkPropertyTitleTrust = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[@title = 'Forms Frame']")
    .locator("//span[text() = 'Property, Title & Trust']//parent::div");
  iptStreetAddress = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[@title = 'Forms Frame']")
    .locator(
      "//label[text() = 'Street Address']//ancestor::div[@class = 'em-ds-label']//following-sibling::div//input"
    );
  iptCity = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[@title = 'Forms Frame']")
    .locator(
      "//label[text() = 'City']//ancestor::div[@class = 'em-ds-label']//following-sibling::div//input"
    );
  iptState = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[@title = 'Forms Frame']")
    .locator(
      "//label[text() = 'State']//ancestor::div[@class = 'em-ds-label']//following-sibling::div//input"
    );
  iptZip = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[@title = 'Forms Frame']")
    .locator(
      "//label[text() = 'Zip']//ancestor::div[@class = 'em-ds-label']//following-sibling::div//input"
    );
  lnkForms = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[@id = 'loanLeftNavIframe']")
    .locator("//span[text() = 'Forms']//ancestor::div[@role= 'menuitem']");
  lnkServices = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[@id = 'loanLeftNavIframe']")
    .locator("//span[text() = 'Services']//parent::div");
  lnkAllServices = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[@id = 'loanLeftNavIframe']")
    .locator("//span[text() = 'All Services']//parent::div");
  btnOrderService = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[contains(@id, 'ServiceLandingUI')]")
    .locator("//span[text() = 'Order Service']//parent::span[@role = 'presentation']");
  lnkFloodService = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[contains(@id, 'ServiceLandingUI')]")
    .locator("//span[text() = 'Flood']//parent::span[contains(@class, 'truncate')]");
  lnkLeretaFloodServices = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[contains(@id, 'ServiceLandingUI')]")
    .locator(
      "//span[text() = 'LERETA FLOOD SERVICES']//parent::span[contains(@class, 'truncate')]"
    );
  btnNextTemplate = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[contains(@id, 'ServiceLandingUI')]")
    .locator("//button[text() = 'Next']");
  labelSingleCertification = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[contains(@id, 'ServiceLandingUI')]")
    .frameLocator("//iframe[@allow= 'downloads-without-user-activation']")
    .frameLocator("//iframe[contains(@id, 'guest-ENCW-sandbox-1')]")
    .locator("//label[text() = 'Single Certification']");
  btnSubmit = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[contains(@id, 'ServiceLandingUI')]")
    .frameLocator("//iframe[@allow= 'downloads-without-user-activation']")
    .frameLocator("//iframe[contains(@id, 'guest-ENCW-sandbox-1')]")
    .locator("//button[text() = 'Submit']");
  lnkQaFloodProduct = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[contains(@id, 'ServiceLandingUI')]")
    .locator("//span[text() = 'QAFloodProduct']//parent::span[contains(@class, 'truncate')]");
  txtPopUp = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[contains(@id, 'ServiceLandingUI')]")
    .frameLocator("//iframe[@allow= 'downloads-without-user-activation']")
    .frameLocator("//iframe[contains(@id, 'guest-ENCW-sandbox-1')]")
    .locator("//p[text() = 'Please wait while we process your request.']");
  btnPDFCancel = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[contains(@id, 'ServiceLandingUI')]")
    .frameLocator("//iframe[@allow= 'downloads-without-user-activation']")
    .locator("//button[@aria-label='button']");
  btnDocumentViewer = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[contains(@id, 'ServiceLandingUI')]")
    .frameLocator("//iframe[@allow= 'downloads-without-user-activation']")
    .locator("//div[text() = 'Document Viewer']");
  txtCertificateNumber = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[contains(@id, 'ServiceLandingUI')]")
    .frameLocator("//iframe[@allow= 'downloads-without-user-activation']")
    .frameLocator("//iframe[contains(@id, 'guest-ENCW-sandbox-1')]")
    .locator("//div[@id = 'certificateNumber']");
  txtOrderStatus = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[contains(@id, 'ServiceLandingUI')]")
    .frameLocator("//iframe[@allow= 'downloads-without-user-activation']")
    .frameLocator("//iframe[contains(@id, 'guest-ENCW-sandbox-1')]")
    .locator("//b[text() = 'Order Status']//parent::div//following-sibling::div//div");
  labelLifeofLoanCertification = this.page
    .frameLocator("//iframe[@id = 'pui-iframe-container-encompassweb']")
    .frameLocator("//iframe[contains(@id, 'ServiceLandingUI')]")
    .frameLocator("//iframe[@allow= 'downloads-without-user-activation']")
    .frameLocator("//iframe[contains(@id, 'guest-ENCW-sandbox-1')]")
    .locator("//label[text() = 'Life-of-Loan']");
}
