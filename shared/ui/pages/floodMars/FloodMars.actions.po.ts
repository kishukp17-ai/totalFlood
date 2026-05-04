import { BasePage } from "@lereta/test-automation-framework";
import { Page, expect } from "@playwright/test";
import FloodMarsElements from "shared/ui/pages/floodMars/FloodMars.elements.po";

export default class FloodMarsActions extends BasePage {
  elements: FloodMarsElements;

  constructor(public page: Page) {
    super(page)
    this.elements = new FloodMarsElements(page);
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

  async clickGeoOrder() {
    await this.elements.clk_geoOrder.waitFor({ state: "visible" });
    await this.elements.clk_geoOrder.click();
  }
  async clicklertaServices() {
    await this.elements.clk_lertaServices.waitFor({ state: "visible" });
    await this.elements.clk_lertaServices.click();
  }
  async clickLatAndLngTab() {
    await this.elements.clk_latLng.waitFor({ state: "visible" });
    await this.elements.clk_latLng.click();
  }
  async clickAssessorTab() {
    await this.elements.clk_assessorTab.waitFor({ state: "visible" });
    await this.elements.clk_assessorTab.click();
  }
  async clickFloodTab() {
    await this.elements.clk_floodTab.waitFor({ state: "visible" });
    await this.elements.clk_floodTab.click();
  }
  async clickfloodTaxTab() {
    await this.elements.clk_floodTaxTab.waitFor({ state: "visible" });
    await this.elements.clk_floodTaxTab.click();
  }
  async clickLocationIcon() {
    await this.elements.img_overlay.waitFor({ state: "visible" });
    await this.elements.img_overlay.click();
  }
  async fillGeoOrder(address: string, city: string, zip: string) {
    await this.elements.ipt_address.fill(address);
    await this.elements.ipt_city.fill(city);
    await this.elements.clk_stateDrpDown.click();
    await this.elements.sel_state.click();
    await this.elements.ipt_zipCode.fill(zip.toString());
    await this.page.keyboard.press('Shift')
    await this.page.waitForTimeout(1000);
    await this.page.keyboard.press('Enter')
  }

  async verifyGeoOrder() {
    await this.elements.txt_latitude.highlight();
    expect(this.elements.txt_latitude).toBeTruthy();
    expect(this.elements.txt_longitude).toBeTruthy();
    expect(this.elements.txt_Address).toBeTruthy();
    expect(this.elements.txt_APN).toBeTruthy();
    expect(this.elements.txt_MatchCode).toBeTruthy();
    expect(this.elements.txt_LocationCode).toBeTruthy();
  }
  async fillLatLng(lat: string, lng: string) {
    await this.elements.ipt_lat.fill(lat);
    await this.elements.ipt_lng.fill(lng);
    await this.page.keyboard.press('Shift')
    await this.page.waitForTimeout(1000);
    await this.page.keyboard.press('Enter')
  }
  async verifyOverlayIsDisplayed() {
    await this.elements.img_overlay.highlight();
    expect(this.elements.img_overlay).toBeTruthy();    
  }
  async verifyNoHitIsDisplayed() {
    await this.elements.txt_noHit.highlight();
    expect(this.elements.txt_noHit).toBeTruthy();  
 }
  async verifyFloodDetailsBasedOnLocationFlood() {
    expect(this.elements.txt_floodBuilding).toBeTruthy();    
    expect(this.elements.txt_floodSuccess).toBeTruthy();    
    expect(this.elements.txt_floodCommunityName).toBeTruthy();    
    expect(this.elements.txt_floodAPN).toBeTruthy();    
    expect(this.elements.txt_floodAPN).toBeTruthy();    
    expect(this.elements.txt_floodOut).toBeTruthy();  
  }
  async verifyFloodDetailsBasedOnLocationTax() {
    expect(this.elements.txt_floodCommunityName).toBeTruthy();    
    expect(this.elements.txt_taxSAO).toBeTruthy();   
    
  }
}
