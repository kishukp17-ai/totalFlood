import { BaseElements } from "@lereta/test-automation-framework";

export default class floodMaintenanceElements extends BaseElements{

  clk_revisionCycles = this.page.locator("iron-list:nth-child(2) > div:nth-child(10) > paper-card:nth-child(1) > div:nth-child(2) > p:nth-child(2)");

  btn_addRevision= this.page.locator("vaadin-button#button-add-revCycle");

  ipt_revisionDate = this.page.locator("vaadin-date-picker#form-revDate-0");

  btn_todayRevisionDate = this.page.locator("vaadin-button#todayButton");

  ipt_revisionDescription = this.page.locator("#form-description-0 input[part$='value']");

  btn_saveRevision = this.page.locator("vaadin-grid:nth-child(3) > vaadin-grid-cell-content:nth-child(35) > div:nth-child(1) > div:nth-child(1) > vaadin-button:nth-child(3)");

  msg_successsNotifiation = this.page.locator("#vaadin-notification-card");

  btn_editRevision= this.page.locator("#edit-button-0");

  btn_deleteRevision= this.page.locator("vaadin-grid-cell-content:nth-child(35) > div:nth-child(1) > div:nth-child(1) > vaadin-button:nth-child(2)");

  btn_deleteConfirm= this.page.locator("#yes-button-0");

  msg_deleteNotifiation = this.page.locator("div[part = 'overlay']");

  clk_communityPanel = this.page.locator("iron-list:nth-child(2) > div:nth-child(3) > paper-card:nth-child(1) > div:nth-child(1) > h2:nth-child(1)");
 
  clk_togglebtn = this.page.locator("#communitySmartSearch  vaadin-text-field[id='input']");

  ipt_panelValue = this.page.locator("#communitySmartSearch  vaadin-text-field[id='input'] input");

  ipt_panelValueSelect = this.page.locator("div:nth-child(2) > div:nth-child(1) > span:nth-child(1)");

  btn_addRevisionPanel = this.page.locator("vaadin-grid:nth-child(3) > vaadin-grid-cell-content:nth-child(18) > div:nth-child(1) > div:nth-child(2) > vaadin-button:nth-child(1)");

  ipt_panelName = this.page.locator("vaadin-text-field[id='name-0'] input");

  drp_typePanel = this.page.locator("vaadin-dropdown-menu-text-field[tabindex='0']");

  sel_typePanel = this.page.locator("vaadin-item[value='U']");

  clk_typePanelRevision = this.page.locator("vaadin-grid:nth-child(3) > vaadin-grid-cell-content:nth-child(67) > div:nth-child(1) > vaadin-button:nth-child(4)");

  sel_typePanelRevision = this.page.locator("div:nth-child(3) > div:nth-child(2) > div:nth-child(1) > vaadin-list-box:nth-child(2) > vaadin-item:nth-child(1)");

  clk_confirmPanel = this.page.locator("div:nth-child(4) > vaadin-button:nth-child(1)");

  btn_editCommunity= this.page.locator("community-revision-grid vaadin-button[id='edit-button-0'] button");

  btn_deleteCommunity= this.page.locator("vaadin-grid:nth-child(3) > vaadin-grid-cell-content:nth-child(67) > div:nth-child(1) > vaadin-button:nth-child(3)");

  btn_addCommunityPanel = this.page.locator("#button-add-panel");

  chk_addCheckbox = this.page.locator("vaadin-grid:nth-child(8) > vaadin-grid-cell-content:nth-child(58) > vaadin-checkbox:nth-child(1)");

  clk_togglePanelValue = this.page.locator("vaadin-grid:nth-child(8) > vaadin-grid-cell-content:nth-child(60) > vaadin-text-field:nth-child(1)");

  ipt_firmPanelValue = this.page.locator("vaadin-grid:nth-child(8) > vaadin-grid-cell-content:nth-child(60) > vaadin-text-field:nth-child(1) [part*='value']");

  ipt_panelNo = this.page.locator("vaadin-text-field[id='panelno-0'] input");

  ipt_panelEffectiveDate = this.page.locator("vaadin-date-picker#paneleffdate-0");

  ipt_panelTodayDate = this.page.locator("div[aria-label='17 September 2024, Tuesday, Today'] ");

  chk_notifiCheckbox = this.page.locator("#nonfipprntdapp-0");

  drp_mapType= this.page.locator("#maptype-0");

  sel_mapType= this.page.locator("#overlay vaadin-list-box  vaadin-item[value='7']");

  drp_foldType= this.page.locator("#foldtype-0");

  sel_foldType= this.page.locator("vaadin-item[value='F']");

  btn_savePanel= this.page.locator("vaadin-grid:nth-child(8) > vaadin-grid-cell-content:nth-child(67) > div:nth-child(1) > vaadin-button:nth-child(4)");

  btn_deleteCommunityPanel= this.page.locator("vaadin-grid:nth-child(8) > vaadin-grid-cell-content:nth-child(67) > div:nth-child(1) > vaadin-button:nth-child(3)");

  
}
