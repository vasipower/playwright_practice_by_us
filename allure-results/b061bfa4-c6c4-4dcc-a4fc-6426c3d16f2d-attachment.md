# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2etestflow.spec.js >> E2E flow test
- Location: tests/e2etestflow.spec.js:11:1

# Error details

```
Error: locator.fill: value: expected string, got number
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e10]: Swag Labs
        - button "Cart, 1 items" [ref=e13]:
          - generic [ref=e14]: "1"
      - generic [ref=e15]: "Checkout: Your Information"
    - main [ref=e17]:
      - form "Checkout information" [ref=e19]:
        - generic [ref=e20]:
          - textbox "First Name" [ref=e22]: vasista
          - textbox "Last Name" [active] [ref=e24]: TVN
          - textbox "Zip/Postal Code" [ref=e26]
        - generic [ref=e28]:
          - button "Cancel" [ref=e29] [cursor=pointer]
          - button "Continue" [ref=e30] [cursor=pointer]
  - contentinfo [ref=e31]:
    - list [ref=e32]:
      - listitem [ref=e33]:
        - link "X" [ref=e34] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e35]:
        - link "Facebook" [ref=e36] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e37]:
        - link "LinkedIn" [ref=e38] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e39]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | class CheckoutPage{
  2  | 
  3  | constructor(page){
  4  | 
  5  | this.page=page;
  6  | 
  7  | 
  8  | this.cartPagePrice=page.locator('.inventory_item_price');
  9  | this.checkoutBtn=page.locator('#checkout');
  10 | this.firstname=page.locator('#first-name');
  11 | this.lastname=page.locator('#last-name');
  12 | this.zipcode=page.locator('#postal-code');
  13 | this.continueBtn=page.locator('#continue');
  14 | 
  15 | 
  16 | 
  17 | }
  18 | 
  19 | async fillInfo(firstname,lastname,Zipcode){
  20 | 
  21 |     await this.firstname.fill(firstname);
  22 |   await this.lastname.fill(lastname);
> 23 |   await this.zipcode.fill(Zipcode);
     |                      ^ Error: locator.fill: value: expected string, got number
  24 |     await this.continueBtn.click();
  25 | 
  26 | }
  27 | 
  28 | 
  29 | async getPriceInCartPage(){
  30 | 
  31 | 
  32 |     await this.cartPagePrice.innerText();
  33 | }
  34 | 
  35 | 
  36 | async clickOnCheckoutBtn(){
  37 | 
  38 |     await this.checkoutBtn.click();
  39 | 
  40 | }
  41 | 
  42 | }
  43 | module.exports = {  CheckoutPage};
```