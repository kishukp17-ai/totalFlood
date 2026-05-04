# Table of contents

1. [Introduction](#introduction)
2. [Installation guide](#installation-guide)
   1. [Suggested plugins in VS Code](#plugins)
   2. [Trouble shooting](#trouble-shooting)
3. [Creating a performance test](#performance-test)

## Bullet - Test automation <a id="introduction"></a>

Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

## Installation guide <a id="installation-guide"></a>

1. Install node v16?\* or higer. Official download site: [Node js](https://nodejs.org/en/download).
2. Create the `.env` file using the `.env.template` file.
3. In the root of the BULLET.WEB.TEST project, run the following commands:

   1. ```
      npm install
      ```

   2. ```
      npx playwright install
      ```

4. Transpile the code using the `npm pretest` .

### Suggested plugins in VS Code <a id="plugins"></a>

- [Playwright Test for VSCode](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright)
- [Artillery for VS Code?](https://marketplace.visualstudio.com/items?itemName=Artilleryio.vscode-artillery)
- [Artillery.io Snippets?](https://marketplace.visualstudio.com/items?itemName=bernardobridge.artillery-io-snippets)
- linter?
- git?

### Trouble shooting <a id="trouble-shooting"></a>

- bash

## Creating a performance test <a id="performance-test"></a>

1. Create the test processor in the `tests\performance\processors` folder in necessary.
2. Create the test scenario in the `tests\performance\scenarios` folder.
   - For naming a scenario in the Artillery YAML file, follow this syntax:
     Application.Scenario.QtyOfVirtualUsers<br>
     i.e.: 'Oms.PaymentHistory.1vu'
   - The name in the flow function in the YAML file must match with the exported function in the processor.
