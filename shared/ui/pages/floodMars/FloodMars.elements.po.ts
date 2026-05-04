import { BaseElements } from "@lereta/test-automation-framework";

export default class FloodMarsElements extends BaseElements {

  clk_geoOrder = this.page.locator("//div[contains(@data-tippy-content,'Geocode Address or Enter')]");

  clk_lertaServices = this.page.locator("//div[contains(@data-tippy-content,'LERETA Services')]");

  clk_latLng = this.page.locator("#tab");

  ipt_address= this.page.locator("#inputAddress .mdc-text-field__input");

  ipt_city= this.page.locator("#inputCity .mdc-text-field__input");

  clk_stateDrpDown= this.page.locator("#selectState  .mdc-select__anchor");

  sel_state= this.page.locator("mwc-list-item[value='CA']");

  ipt_zipCode= this.page.locator("#inputZip .mdc-text-field__input");

  btn_submit= this.page.locator("#submit");

  txt_latitude= this.page.locator(".geocoder-results   [label='Latitude']");

  txt_longitude= this.page.locator(".geocoder-results   [label='Longitude']");

  txt_Address= this.page.locator(".geocoder-results   [label='Address']");

  txt_APN= this.page.locator(".geocoder-results   [label='APN']");

  txt_MatchCode= this.page.locator(".geocoder-results   [label='Match Code']");

  txt_LocationCode= this.page.locator(".geocoder-results   [label='Location Code']");

  ipt_lat= this.page.locator("#inputLatitude .mdc-text-field__input");

  ipt_lng= this.page.locator("#inputLongitude .mdc-text-field__input");

  img_overlay= this.page.locator(".ol-fixedoverlay");

  clk_assessorTab = this.page.locator("#mdc-tab-2");

  txt_noHit= this.page.locator("h4");

  clk_floodTab = this.page.locator("#mdc-tab-1");

  txt_floodBuilding = this.page.locator("label-input[value='BUILDING']");

  txt_floodSuccess = this.page.locator("label-input[value='SUCCESS']");

  txt_floodCommunityName= this.page.locator("label-input[value='WEBSTER COUNTY *']");

  txt_floodAPN = this.page.locator("label-input[label='APN']");

  txt_floodOut = this.page.locator("label-input[value='OUT']");

  clk_floodTaxTab = this.page.locator("#mdc-tab-3");

  txt_taxSAO = this.page.locator("label-input[value='SAO']");
















  
}
