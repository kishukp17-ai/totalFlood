export const defaultArtilleryConfig = {
  target: "https://www.leretapay.com",
  plugins: {
    "datadog-reporter": {
      scope: "@lereta/artillery-",
    },
    "powerbi-reporter": {
      scope: "@lereta/artillery-",
    },
    "console-reporter": {
      scope: "@lereta/artillery-",
    },
  },
  engines: {
    playwright: {
      launchOptions: {
        headless: true,
      },
      contextOptions: {
        viewport: { width: 1920, height: 1080 },
      },
    },
  },
};
