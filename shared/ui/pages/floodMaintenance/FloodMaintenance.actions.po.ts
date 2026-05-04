import { BasePage } from "@lereta/test-automation-framework";
import { Page, expect } from "@playwright/test";
import floodMaintenanceElements from "shared/ui/pages/floodMaintenance/FloodMaintenance.elements.po";

export default class FMOrderCertificateActions extends BasePage{
  elements: floodMaintenanceElements;

  constructor(public page: Page) {
    super(page)
    this.elements = new floodMaintenanceElements(page);
  }

  goto(): Promise<void> {
    throw new Error("Method not implemented.");
  }
  waitForPageToLoad(): Promise<void> {
    throw new Error("Method not implemented.");
  }
  refresh(): Promise<void> {
    throw new Error("Method not implemented.");
  }

  async clickRevisionCycle() {
    await this.elements.clk_revisionCycles.waitFor({ state: "visible" });
    await this.elements.clk_revisionCycles.click();
  }

  async clickCommunityPanel() {
    await this.elements.clk_communityPanel.waitFor({ state: "visible" });
    await this.elements.clk_communityPanel.click();
  }
  async selectCommunityPanel(txt:string) {
    await this.elements.clk_togglebtn.click()
    await this.elements.ipt_panelValue.highlight()
    await this.page.waitForTimeout(1000); //FIXME
    await this.elements.ipt_panelValue.fill(txt);    
    await this.elements.ipt_panelValue.focus()
    await this.elements.ipt_panelValueSelect.click()
  }

  async addRevisionCycle( desc: string) {
     
    await this.elements.btn_addRevision.waitFor({ state: "visible" });
    await this.elements.btn_addRevision.click();
    await this.elements.ipt_revisionDate.click();
    await this.elements.btn_todayRevisionDate.click();
    var timestamp = Number(new Date()); // current time as number
    const txt = desc + "_" + timestamp;
    await this.elements.ipt_revisionDescription.fill(txt);
    await this.elements.btn_saveRevision.click();
    await expect(this.elements.msg_successsNotifiation).toBeVisible();
  }
  async editRevisionCycle( desc: string) {     
    await this.elements.btn_editRevision.waitFor({ state: "visible" });
    await this.elements.btn_editRevision.click();
    var timestamp = Number(new Date()); // current time as number
    const txt = desc + "_" + timestamp+"_Edit";
    await this.elements.ipt_revisionDescription.fill(txt);
    await this.elements.btn_saveRevision.click();
    await expect(this.elements.msg_successsNotifiation).toBeVisible();
  }
  async deleteRevisionCycle() {
     
    await this.elements.btn_deleteRevision.waitFor({ state: "visible" });
    await this.elements.btn_deleteRevision.click();
    await this.elements.btn_deleteConfirm.click();
    await this.elements.msg_deleteNotifiation.highlight()
    await expect(this.elements.msg_deleteNotifiation).toBeTruthy()
  }

  async addCommunityRevision( name: string) {     
    await this.elements.btn_addRevisionPanel.waitFor({ state: "visible" });
    await this.elements.btn_addRevisionPanel.click();
    var timestamp = Number(new Date()); // current time as number
    const txt = name + "_" + timestamp;
    await this.elements.ipt_panelName.clear()
    await this.elements.ipt_panelName.fill(txt);  
    await this.elements.clk_typePanelRevision.click();
    await this.elements.sel_typePanelRevision.click();
    await this.elements.clk_confirmPanel.click();    
    await expect(this.elements.msg_successsNotifiation).toBeVisible();    
  }

  async editCommunityRevision( name: string) {     
    await this.elements.btn_editCommunity.highlight()
    await this.elements.btn_editCommunity.click();
    var timestamp = Number(new Date()); // current time as number
    const txt = name + "_" + timestamp+"_Edit";
    await this.elements.ipt_panelName.clear()
    await this.elements.ipt_panelName.fill(txt);  
    await this.elements.clk_typePanelRevision.click();
    await this.elements.sel_typePanelRevision.click();
    await this.elements.clk_confirmPanel.click();    
    await expect(this.elements.msg_successsNotifiation).toBeVisible();    
  }
  async deleteCommuniyRevision() {     
    await this.elements.btn_deleteCommunity.highlight()
    await this.elements.btn_deleteCommunity.click();       
    expect(this.elements.msg_successsNotifiation).toBeTruthy();    
  }
  async addCommunityPanel(_name: string) {     
    await this.elements.btn_addCommunityPanel.click();
    await this.elements.chk_addCheckbox.click();

    var timestamp = Number(new Date()); // current time as number
    await this.elements.clk_togglePanelValue.click()
    await this.elements.ipt_firmPanelValue.highlight()
    await this.elements.ipt_firmPanelValue.fill(timestamp.toString());  
    await this.elements.ipt_panelNo.fill(timestamp.toString());  
    await this.elements.ipt_panelEffectiveDate.click();
    await this.elements.ipt_panelTodayDate.click();
    await this.elements.chk_notifiCheckbox.click();
    await this.elements.drp_mapType.click();
    await this.elements.sel_mapType.highlight();
    await this.page.keyboard.press('Enter')
    await this.elements.drp_foldType.click();
    await this.elements.sel_foldType.highlight();
    await this.page.keyboard.press('Enter')
    await this.elements.btn_savePanel.click();   
    await this.elements.sel_typePanelRevision.click();
    await this.elements.clk_confirmPanel.click();    
    await expect(this.elements.msg_successsNotifiation).toBeVisible();    
  }
  async editCommunityPanel( desc: string) {     
    await this.elements.btn_editRevision.waitFor({ state: "visible" });
    await this.elements.btn_editRevision.click();
    var timestamp = Number(new Date()); // current time as number
    const txt = desc + "_" + timestamp+"_Edit";
    await this.elements.clk_togglePanelValue.click()
    await this.elements.ipt_firmPanelValue.highlight()
    await this.elements.ipt_firmPanelValue.fill(txt); 
    await this.elements.btn_saveRevision.click();
    await expect(this.elements.msg_successsNotifiation).toBeVisible();
  }
  async deleteCommuniyPanel() {     
    await this.elements.btn_deleteCommunityPanel.highlight()
    await this.elements.btn_deleteCommunityPanel.click();       
    expect(this.elements.msg_successsNotifiation).toBeTruthy();    
  }
}
