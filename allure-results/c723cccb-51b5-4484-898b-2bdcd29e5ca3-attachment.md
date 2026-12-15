# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: newelement.spec.js >> Handle hover 
- Location: tests/newelement.spec.js:6:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Thanks for submitting the form' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Thanks for submitting the form' }) with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Thanks for submitting the form' })

```

```yaml
- banner:
  - link:
    - /url: https://demoqa.com
    - img
- img
- text: Elements
- img
- img
- text: Forms
- img
- list:
  - listitem:
    - link "Practice Form":
      - /url: /automation-practice-form
      - img
      - text: Practice Form
- img
- text: Alerts, Frame & Windows
- img
- img
- text: Widgets
- img
- img
- text: Interactions
- img
- img
- text: Book Store Application
- img
- heading "Practice Form" [level=1]
- heading "Student Registration Form" [level=5]
- text: Name
- textbox "First Name": Vasista
- textbox "Last Name": TVN
- text: Email
- textbox "name@example.com": TVN
- text: Gender
- radio "Male" [checked]
- text: Male
- radio "Female"
- text: Female
- radio "Other"
- text: Other Mobile(10 Digits)
- textbox "Mobile Number": "8892932010"
- text: Date of Birth
- textbox: 11 Dec 2026
- text: Subjects
- log
- combobox
- text: Hobbies
- checkbox "Sports" [checked]
- text: Sports
- checkbox "Reading" [checked]
- text: Reading
- checkbox "Music" [checked]
- text: Music Picture
- button "Choose File"
- text: Current Address
- textbox "Current Address": Bangalore
- text: State and City
- log
- text: Select State
- combobox
- log
- text: Select City
- button "Submit"
- iframe
- contentinfo: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | const {test, expect} =require('@playwright/test')
  2  | 
  3  | 
  4  | 
  5  | 
  6  | test('Handle hover ',async({ page }) => {
  7  |     
  8  | await page.goto("https://demoqa.com/automation-practice-form");
  9  | 
  10 | await page.getByPlaceholder('First Name').fill('Vasista');
  11 | await page.getByPlaceholder('Last Name').fill('TVN');
  12 | await page.getByPlaceholder('name@example.com').fill('TVN');
  13 | await page.getByPlaceholder('Mobile Number').fill('8892932010');
  14 | await page.getByPlaceholder('Current Address').fill('Bangalore');
  15 | await page.waitForTimeout(5000);
  16 | await page.waitForTimeout(5000);
  17 | 
  18 | 
  19 | await page.getByLabel('Male',{exact:true}).click({force:true});
  20 | await page.getByLabel('Sports',{exact:true}).click({force:true});
  21 | 
  22 | await page.waitForTimeout(5000);
  23 | 
  24 | 
  25 | await page.getByRole('checkbox',{name:'Reading'}).check({force:true})
  26 | await page.getByRole('checkbox',{name:'Music'}).check({force:true})
  27 | 
  28 | 
  29 | 
  30 | 
  31 | await page.getByRole('button', {name:'Submit'}).click({force:true});
  32 | 
  33 | 
  34 | const headingtxt= page.getByRole('heading', {name:'Thanks for submitting the form'});
> 35 | await expect(headingtxt).toBeVisible();
     |                          ^ Error: expect(locator).toBeVisible() failed
  36 | });
  37 | 
  38 | 
  39 | 
  40 | 
```