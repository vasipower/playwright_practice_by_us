# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2etestflow.spec.js >> E2E flow test
- Location: tests/e2etestflow.spec.js:31:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#password')
    - locator resolved to <input id="password" type="password" name="password" autocorrect="off" data-test="password" value="secret_sauce" aria-label="Password" autocapitalize="none" placeholder="Password" class="input_error form_input"/>
    - fill("secret_sauce")
  - attempting fill action
    - waiting for element to be visible, enabled and editable
  - element was detached from the DOM, retrying

```

# Test source

```ts
  1  | class LoginPage{
  2  | 
  3  | constructor(page){
  4  | 
  5  | this.page=page;
  6  | this.userNameInput=page.locator('#user-name');
  7  | this.passInput=page.locator('#password');
  8  | this.loginBtn=page.locator('#login-button');
  9  | }
  10 | 
  11 | 
  12 | async loginMethod(user,pass){
  13 | 
  14 |     await this.userNameInput.fill(user);
  15 | 
> 16 |   await this.passInput.fill(pass);
     |                        ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  17 | 
  18 |     await this.loginBtn.click();
  19 | 
  20 | }
  21 | 
  22 | 
  23 | }
  24 | module.exports = { LoginPage };
```