# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: withoutlogin.spec.js >> login flow
- Location: tests/withoutlogin.spec.js:6:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.add-to-cart')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('.add-to-cart') with timeout 5000ms
  - waiting for locator('.add-to-cart')

```

```yaml
- text: Swag Labs
- main:
  - form "Login":
    - textbox "Username"
    - textbox "Password"
    - button "Login"
  - heading "Accepted usernames are:" [level=4]
  - text: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
  - heading "Password for all users:" [level=4]
  - text: secret_sauce
```

# Test source

```ts
  1  | const {test, expect} =require('@playwright/test')
  2  | 
  3  | 
  4  | 
  5  | 
  6  | test('login flow',async({ page }) => {
  7  |     
  8  | 
  9  |   await page.waitForTimeout(5000);
  10 |   await page.goto('https://www.saucedemo.com/');
  11 | 
  12 |   await page.waitForTimeout(5000);
  13 | 
> 14 |   await expect(page.locator('.add-to-cart')).toBeVisible();
     |                                              ^ Error: expect(locator).toBeVisible() failed
  15 | 
  16 | });
```