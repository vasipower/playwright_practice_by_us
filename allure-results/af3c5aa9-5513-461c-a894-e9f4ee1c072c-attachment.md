# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2etestflow.spec.js >> E2E flow test
- Location: tests/e2etestflow.spec.js:12:1

# Error details

```
ReferenceError: page is not defined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [active] [ref=e11]: standard_user
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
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
> 15 | await page.waitForTimeout(5000);
     |  ^ ReferenceError: page is not defined
  16 |   await this.passInput.fill(pass);
  17 | await page.waitForTimeout(5000);
  18 |     await this.loginBtn.click();
  19 | 
  20 | }
  21 | 
  22 | 
  23 | }
  24 | module.exports = { LoginPage };
```