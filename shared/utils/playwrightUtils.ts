import { Locator, Page } from "@playwright/test";

export const isPage = (toBeDetermined: Page | Locator): toBeDetermined is Page => {
  return (toBeDetermined as Page).url !== undefined;
};
