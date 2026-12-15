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
Error: locator.isChecked: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#checkbox21')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - navigation "Main navigation" [ref=e3]:
      - link "SUT" [ref=e4] [cursor=pointer]:
        - /url: /
        - 'img "Best Website for Practice Automation Testing: Free UI and REST API Examples and Apps. Using Cypress, Playwright, Selenium, WebdriverIO and Postman." [ref=e5]'
        - text: Practice
      - generic [ref=e6]:
        - list [ref=e7]:
          - listitem [ref=e8]:
            - button "Demos" [ref=e9] [cursor=pointer]
          - listitem [ref=e10]:
            - link "Tools" [ref=e11] [cursor=pointer]:
              - /url: /#tools
          - listitem [ref=e12]:
            - link "Tips" [ref=e13] [cursor=pointer]:
              - /url: /tips
          - listitem [ref=e14]:
            - link "Test Cases" [ref=e15] [cursor=pointer]:
              - /url: /test-cases
          - listitem [ref=e16]:
            - link "API Testing" [ref=e17] [cursor=pointer]:
              - /url: /notes/api/api-docs/
          - listitem [ref=e18]:
            - link "About" [ref=e19] [cursor=pointer]:
              - /url: /about
        - list
        - link "Free ISTQB Mock Exams" [ref=e20] [cursor=pointer]:
          - /url: https://istqb.expandtesting.com/
  - main [ref=e21]:
    - paragraph [ref=e26]:
      - text: Do you enjoy this platform? ❤️
      - link "Buy us a coffee" [ref=e27] [cursor=pointer]:
        - /url: https://www.buymeacoffee.com/expandtesting
    - generic [ref=e28]:
      - insertion [ref=e30]:
        - generic [ref=e33]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e35]: Discover more
          - link "Upgrade Tech" [ref=e36] [cursor=pointer]
          - link "Try Dev Tools" [ref=e41] [cursor=pointer]
          - link "Try Cloud Tools" [ref=e46] [cursor=pointer]
          - link "Source Robotics" [ref=e51] [cursor=pointer]
          - link "Learn to Code" [ref=e56] [cursor=pointer]
          - link "Compare Browsers" [ref=e61] [cursor=pointer]
          - link "Learn Scripting" [ref=e66] [cursor=pointer]
          - link "Get Certified" [ref=e71] [cursor=pointer]
      - generic [ref=e78]:
        - navigation "breadcrumb mb-2" [ref=e79]:
          - list [ref=e80]:
            - listitem [ref=e81]:
              - link "Home" [ref=e82] [cursor=pointer]:
                - /url: /
            - listitem [ref=e83]: / Checkboxes
        - heading "Sample Checkboxes page for practice test automation" [level=1] [ref=e84]
        - generic [ref=e86]:
          - paragraph [ref=e87]: This page provides sample checkboxes for practice test automation. Checkboxes are commonly used in both web and mobile applications to allow users to enable or disable various options and features.
          - paragraph [ref=e88]:
            - text: You can use this checkboxes page for practicing test automation with Selenium or other tools like Playwright, Cypress, etc.
            - link "Upgrade Tech" [ref=e89] [cursor=pointer]
        - generic [ref=e93]:
          - checkbox "Checkbox 1" [checked] [active] [ref=e94]
          - generic [ref=e95]: Checkbox 1
        - generic [ref=e96]:
          - checkbox "Checkbox 2" [checked] [ref=e97]
          - generic [ref=e98]: Checkbox 2
      - insertion [ref=e100]:
        - generic [ref=e103]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e105]: Discover more
          - link "Automation practice website" [ref=e106] [cursor=pointer]
          - link "Software testing tools" [ref=e111] [cursor=pointer]
          - link "Automation testing courses" [ref=e116] [cursor=pointer]
          - link "API testing guide" [ref=e121] [cursor=pointer]
          - link "API examples library" [ref=e126] [cursor=pointer]
          - link "Selenium automation tutorials" [ref=e131] [cursor=pointer]
          - link "Playwright testing resources" [ref=e136] [cursor=pointer]
          - link "Cypress testing examples" [ref=e141] [cursor=pointer]
  - contentinfo [ref=e146]:
    - generic [ref=e151]:
      - heading "Practice Test Automation WebSite for Web UI and Rest API" [level=4] [ref=e152]
      - paragraph [ref=e153]:
        - text: "Version: caf1f917 | Copyright"
        - link "Expand Testing" [ref=e154] [cursor=pointer]:
          - /url: https://expandtesting.com/
        - text: "2026"
        - link "Try Cloud Tools" [ref=e155] [cursor=pointer]
  - generic [ref=e159] [cursor=pointer]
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
  13 | await page.waitForTimeout(5000);
  14 | 
> 15 | if(!(await page.locator('#checkbox21').isChecked())){
     |                                        ^ Error: locator.isChecked: Test timeout of 30000ms exceeded.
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