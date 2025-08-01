# prompt_01

## SwagLabs Playwright Test Automation Framework

**Author:** Matthew Eakin, ISTQB Certified SDET

---

### Overview
This framework provides comprehensive end-to-end Playwright test automation for [SwagLabs (saucedemo.com)](https://www.saucedemo.com/), an e-commerce demo site. It leverages the Playwright MCP server for advanced page analysis, robust test development, and enhanced debugging.

#### Key Features
- Modular, maintainable Playwright test structure using TypeScript
- Follows Playwright and software testing best practices
- One smoke test per major user journey page, verifying page load/landing
- Designed for extensibility and clarity
- Incorporates Playwright MCP server for element analysis and test reliability

---

### User Journey & Page Coverage
The framework covers the complete SwagLabs e-commerce flow:

1. **Login** – User authentication
2. **Products** – Product catalog/inventory
3. **Product Details** – Individual product info
4. **Shopping Cart** – Cart management
5. **Checkout** – Customer information input
6. **Checkout: Your Information** – Billing/shipping details
7. **Checkout: Overview** – Order summary/review
8. **Finish** – Order completion confirmation

Each page has a dedicated smoke test that verifies the user has landed on the correct page.

---

### Framework Guidelines
- All tests use Playwright's latest version and TypeScript
- Each test verifies only one behavior (single-responsibility)
- Linting is enforced for all Playwright tests
- Tests are executed and verified using `npx playwright test`
- Realistic user interactions and data are used
- Wait strategies and navigation handling prevent flakiness
- MCP server is used for page analysis and element interaction

---

### Next Steps
- Implement the Playwright project structure
- Add smoke tests for each page as described
- Expand with additional functional and regression tests as needed

---

*See `copilot-instructions-playwright.md` for detailed test authoring guidelines.*

---

### Additional Prompt

as i look over the smoke tests, I do not see the use of a page object model, please implement one for each page
