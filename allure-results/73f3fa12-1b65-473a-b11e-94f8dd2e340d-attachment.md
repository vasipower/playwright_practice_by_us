# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: handlingHTTPError.spec.js >> handlingHTTPErrors
- Location: tests/handlingHTTPError.spec.js:6:6

# Error details

```
Error: page.goto: net::ERR_CERT_DATE_INVALID at https://expired.badssl.com/
Call log:
  - navigating to "https://expired.badssl.com/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e5]:
    - heading "Your connection is not private" [level=1] [ref=e6]
    - paragraph [ref=e7]:
      - text: Attackers might be trying to steal your information from
      - strong [ref=e8]: expired.badssl.com
      - text: (for example, passwords, messages or credit cards).
      - link "Learn more about this warning" [ref=e9] [cursor=pointer]:
        - /url: "#"
  - generic [ref=e10]:
    - button "Back to safety" [ref=e11] [cursor=pointer]
    - button "Advanced" [ref=e12] [cursor=pointer]
```

# Test source

```ts
  1  | const {test, expect} =require('@playwright/test')
  2  | 
  3  | 
  4  | 
  5  | 
  6  | test.only('handlingHTTPErrors',async({ page }) => {
  7  |     
> 8  | await page.goto("https://expired.badssl.com/");
     |            ^ Error: page.goto: net::ERR_CERT_DATE_INVALID at https://expired.badssl.com/
  9  | await page.waitForTimeout(5000);
  10 | await page.locator('#checkbox1').click();
  11 | await page.waitForTimeout(5000);
  12 | 
  13 | 
  14 | });
  15 | 
  16 | 
  17 | 
  18 | 
  19 | 
  20 | 
  21 | 
```