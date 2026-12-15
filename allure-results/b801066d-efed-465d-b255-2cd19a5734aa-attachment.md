# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: checkbox.spec.js >> Handle checkbox
- Location: tests/checkbox.spec.js:6:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=f16e1]:
  - banner [ref=f16e2]:
    - navigation "Main navigation" [ref=f16e3]:
      - link "SUT" [ref=f16e4] [cursor=pointer]:
        - /url: /
        - 'img "Best Website for Practice Automation Testing: Free UI and REST API Examples and Apps. Using Cypress, Playwright, Selenium, WebdriverIO and Postman." [ref=f16e5]'
        - text: Practice
      - generic [ref=f16e6]:
        - list [ref=f16e7]:
          - listitem [ref=f16e8]:
            - button "Demos" [ref=f16e9] [cursor=pointer]
          - listitem [ref=f16e10]:
            - link "Tools" [ref=f16e11] [cursor=pointer]:
              - /url: /#tools
          - listitem [ref=f16e12]:
            - link "Tips" [ref=f16e13] [cursor=pointer]:
              - /url: /tips
          - listitem [ref=f16e14]:
            - link "Test Cases" [ref=f16e15] [cursor=pointer]:
              - /url: /test-cases
          - listitem [ref=f16e16]:
            - link "API Testing" [ref=f16e17] [cursor=pointer]:
              - /url: /notes/api/api-docs/
          - listitem [ref=f16e18]:
            - link "About" [ref=f16e19] [cursor=pointer]:
              - /url: /about
        - list
        - link "Free ISTQB Mock Exams" [ref=f16e20] [cursor=pointer]:
          - /url: https://istqb.expandtesting.com/
  - main [ref=f16e21]:
    - insertion [ref=f16e25]:
      - generic [ref=f16e28]:
        - heading "These are topics related to the article that might interest you" [level=2] [ref=f16e30]: Discover more
        - link "Automation practice website" [ref=f16e31] [cursor=pointer]
        - link "Software testing tools" [ref=f16e36] [cursor=pointer]
        - link "Upgrade Tech" [ref=f16e41] [cursor=pointer]
    - paragraph [ref=f16e47]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=f16e48] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=f16e52]:
      - navigation "breadcrumb mb-2" [ref=f16e53]:
        - list [ref=f16e54]:
          - listitem [ref=f16e55]:
            - link "Home" [ref=f16e56] [cursor=pointer]:
              - /url: /
          - listitem [ref=f16e57]: / Checkboxes
      - heading "Sample Checkboxes page for practice test automation" [level=1] [ref=f16e58]
      - generic [ref=f16e60]:
        - paragraph [ref=f16e61]: This page provides sample checkboxes for practice test automation. Checkboxes are commonly used in both web and mobile applications to allow users to enable or disable various options and features.
        - paragraph [ref=f16e62]:
          - text: You can use this checkboxes page for practicing test automation with Selenium or other tools like Playwright, Cypress, etc.
          - link "Upgrade Tech" [ref=f16e63] [cursor=pointer]
      - generic [ref=f16e67]:
        - checkbox "Checkbox 1" [checked] [active] [ref=f16e68]
        - generic [ref=f16e69]: Checkbox 1
      - generic [ref=f16e70]:
        - checkbox "Checkbox 2" [checked] [ref=f16e71]
        - generic [ref=f16e72]: Checkbox 2
  - contentinfo [ref=f16e73]:
    - generic [ref=f16e78]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=f16e79]
      - paragraph [ref=f16e80]:
        - text: "Version: caf1f917 | Copyright"
        - link "Expand Testing" [ref=f16e81] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
        - link "Software testing tools" [ref=f16e82] [cursor=pointer]
  - generic [ref=f16e86] [cursor=pointer]
```

# Test source

```ts
  1  | const {test, expect} =require('@playwright/test')
  2  | 
  3  | 
  4  | 
  5  | 
  6  | test.only('Handle checkbox',async({ page }) => {
  7  |     
  8  | await page.goto("https://practice.expandtesting.com/checkboxes");
  9  |     
  10 | //await page.goto("/checkboxes");
  11 | 
  12 | await page.locator('#checkbox1').click();
> 13 | await page.waitForTimeout(5000);
     |            ^ Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
  14 | 
  15 | if(!(await page.locator('#checkbox2').isChecked())){
  16 | 
  17 |     await page.locator('#checkbox2').click();
  18 |     console.log('inside if condition');
  19 | }
  20 | // await page.locator('#checkbox1').click();
  21 | // await page.waitForTimeout(5000);
  22 | expect(await page.locator('#checkbox1').isChecked()).toBeTruthy();
  23 | expect(await page.locator('#checkbox2').isChecked()).toBeTruthy();
  24 | });
  25 | 
  26 | 
  27 | 
  28 | // test('Understaning of playwright config file ',async({ page }) => {
  29 |     
  30 | // await page.goto("https://www.google.com/");
  31 | 
  32 | // await page.waitForTimeout(5000);
  33 | // console.log('Both test cases');
  34 | // await page.locator('#checkbox1').click();
  35 | // });
  36 | 
  37 | 
  38 | 
  39 | 
```