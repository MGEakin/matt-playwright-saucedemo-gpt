# prompt_03

## Prompt

Using the playwright MCP server, log into the website using standard_user. Analyze the Products page and add all elements found to the ProductsPage page object. Create functional tests for the page and put them in a new functional test file. Create a README file in the docs folder with this prompt. Title: "prompt_03"

---

## Description of What Was Created

1. **ProductsPage Page Object Enhancement:**
   - The Playwright MCP server was used to log in as `standard_user` and analyze the Products page.
   - The `ProductsPage` page object was updated to include all key elements found on the Products page, such as:
     - Menu button and icon
     - Page title
     - Sort dropdown and options
     - Inventory list and items
     - Product names, images, descriptions, prices
     - Add to cart buttons
     - Shopping cart link
     - Footer and social links

2. **Functional Tests for Products Page:**
   - A new test suite (`products-functional.spec.ts`) was created in the `tests/products` directory.
   - Tests include:
     - Verifying all main elements are present on the Products page
     - Checking product details for each product
     - Sorting products by each available option
     - Adding all products to the cart and then removing them, verifying cart badge behavior

These additions ensure the Products page is robustly covered by both page object modeling and functional tests, following Playwright and software testing best practices.
