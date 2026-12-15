# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: newelement.spec.js >> Handle hover 
- Location: tests/newelement.spec.js:6:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Close' })

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4] [cursor=pointer]:
      - /url: https://demoqa.com
  - generic [ref=e8]:
    - generic [ref=e11]:
      - generic [ref=e12]: Elements
      - generic [ref=e24]:
        - generic [ref=e25] [cursor=pointer]: Forms
        - list [ref=e38]:
          - listitem [ref=e39] [cursor=pointer]:
            - link "Practice Form" [ref=e40]:
              - /url: /automation-practice-form
      - generic [ref=e43]: Alerts, Frame & Windows
      - generic [ref=e55]: Widgets
      - generic [ref=e68]: Interactions
      - generic [ref=e80]: Book Store Application
    - generic [ref=e93]:
      - heading "Practice Form" [level=1] [ref=e94]
      - heading "Student Registration Form" [level=5] [ref=e95]
      - generic [ref=e96]:
        - generic [ref=e97]:
          - generic [ref=e98]: Name
          - textbox "First Name" [ref=e101]: Vasista
          - textbox "Last Name" [ref=e103]: TVN
        - generic [ref=e104]:
          - generic [ref=e105]: Email
          - textbox "name@example.com" [ref=e108]: TVN@gmail.com
        - generic [ref=e109]:
          - generic [ref=e110]: Gender
          - generic [ref=e111]:
            - generic [ref=e112]:
              - radio "Male" [checked] [ref=e113]
              - generic [ref=e114]: Male
            - generic [ref=e115]:
              - radio "Female" [ref=e116]
              - generic [ref=e117]: Female
            - generic [ref=e118]:
              - radio "Other" [ref=e119]
              - generic [ref=e120]: Other
        - generic [ref=e121]:
          - generic [ref=e122]: Mobile(10 Digits)
          - textbox "Mobile Number" [ref=e125]: "8892932010"
        - generic [ref=e126]:
          - generic [ref=e127]: Date of Birth
          - textbox [ref=e132]: 11 Dec 2026
        - generic [ref=e133]:
          - generic [ref=e134]: Subjects
          - generic [ref=e137]:
            - log [ref=e139]
            - combobox [ref=e143]
        - generic [ref=e146]:
          - generic [ref=e147]: Hobbies
          - generic [ref=e149]:
            - generic [ref=e150]:
              - checkbox "Sports" [checked] [ref=e151]
              - generic [ref=e152]: Sports
            - generic [ref=e153]:
              - checkbox "Reading" [checked] [ref=e154]
              - generic [ref=e155]: Reading
            - generic [ref=e156]:
              - checkbox "Music" [checked] [ref=e157]
              - generic [ref=e158]: Music
        - generic [ref=e159]:
          - generic [ref=e160]: Picture
          - button "Choose File" [ref=e163] [cursor=pointer]
        - generic [ref=e164]:
          - generic [ref=e165]: Current Address
          - textbox "Current Address" [ref=e168]: Bangalore
        - generic [ref=e169]:
          - generic [ref=e170]: State and City
          - generic [ref=e173]:
            - log [ref=e175]
            - generic [ref=e177]:
              - generic [ref=e178]: Select State
              - combobox [ref=e180]
          - generic [ref=e186]:
            - generic:
              - log
              - generic: Select City
        - button "Submit" [ref=e189] [cursor=pointer]
  - contentinfo [ref=e196]:
    - generic [ref=e197]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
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
  12 | await page.getByPlaceholder('name@example.com').fill('TVN@gmail.com');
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
  35 | //await expect(headingtxt).toBeVisible();
  36 | 
> 37 | await page.getByRole('button', {name:'Close'}).click({force:true});
     |                                                ^ Error: locator.click: Test timeout of 30000ms exceeded.
  38 | 
  39 | 
  40 | 
  41 | 
  42 | });
  43 | 
  44 | 
  45 | 
  46 | 
```