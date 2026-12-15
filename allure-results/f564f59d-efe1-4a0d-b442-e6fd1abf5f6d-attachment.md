# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test-1.spec.ts >> test
- Location: tests/test-1.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('option', { name: 'Panipat' })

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
          - textbox "First Name" [ref=e101]: tvn
          - textbox "Last Name" [ref=e103]: vasista
        - generic [ref=e104]:
          - generic [ref=e105]: Email
          - textbox "name@example.com" [ref=e108]: vasista@gmail.com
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
          - textbox [ref=e132]: 15 Dec 2026
        - generic [ref=e133]:
          - generic [ref=e134]: Subjects
          - generic [ref=e137]:
            - log [ref=e139]
            - generic [ref=e141]:
              - generic [ref=e142]:
                - generic [ref=e143]: Maths
                - button "Remove Maths" [ref=e144] [cursor=pointer]
              - combobox [ref=e148]
        - generic [ref=e154]:
          - generic [ref=e155]: Hobbies
          - generic [ref=e157]:
            - generic [ref=e158]:
              - checkbox "Sports" [checked] [ref=e159]
              - generic [ref=e160]: Sports
            - generic [ref=e161]:
              - checkbox "Reading" [checked] [ref=e162]
              - generic [ref=e163]: Reading
            - generic [ref=e164]:
              - checkbox "Music" [checked] [ref=e165]
              - generic [ref=e166]: Music
        - generic [ref=e167]:
          - generic [ref=e168]: Picture
          - button "Choose File" [ref=e171] [cursor=pointer]
        - generic [ref=e172]:
          - generic [ref=e173]: Current Address
          - textbox "Current Address" [ref=e176]: we,come to india
        - generic [ref=e177]:
          - generic [ref=e178]: State and City
          - generic [ref=e181]:
            - log [ref=e183]: option Haryana, selected.4 results available.Use Up and Down to choose options, press Enter to select the currently focused option, press Escape to exit the menu, press Tab to select the option and exit the menu.
            - generic [ref=e185]:
              - generic [ref=e186]: Haryana
              - combobox [expanded] [active] [ref=e188]
            - listbox [ref=e195]:
              - option "NCR" [ref=e196]
              - option "Uttar Pradesh" [ref=e197]
              - option "Haryana" [selected] [ref=e198]
              - option "Rajasthan" [ref=e199]
          - generic [ref=e201]:
            - log [ref=e203]
            - generic [ref=e205]:
              - generic [ref=e206]: Select City
              - combobox [ref=e208]
        - button "Submit" [ref=e216] [cursor=pointer]
  - contentinfo [ref=e223]:
    - generic [ref=e224]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('test', async ({ page }) => {
  4  |   await page.goto('https://demoqa.com/automation-practice-form');
  5  |   await page.getByRole('textbox', { name: 'First Name' }).click();
  6  |   await page.getByRole('textbox', { name: 'First Name' }).fill('tvn');
  7  |   await page.getByRole('textbox', { name: 'Last Name' }).click();
  8  |   await page.getByRole('textbox', { name: 'Last Name' }).fill('vasista');
  9  |   await page.getByRole('textbox', { name: 'name@example.com' }).click();
  10 |   await page.getByRole('textbox', { name: 'name@example.com' }).fill('vasista@gmail.com');
  11 |   await page.getByText('MaleFemaleOther').click();
  12 |   await page.getByText('Male', { exact: true }).click();
  13 |   await page.getByRole('radio', { name: 'Male', exact: true }).check();
  14 |   await page.getByRole('textbox', { name: 'Mobile Number' }).click();
  15 |   await page.getByRole('textbox', { name: 'Mobile Number' }).fill('8892932010');
  16 |   await page.locator('.subjects-auto-complete__input-container').click();
  17 |   await page.locator('#subjectsInput').fill('maths');
  18 |   await page.getByRole('option', { name: 'Maths' }).click();
  19 |   await page.getByText('Sports').click();
  20 |   await page.getByRole('checkbox', { name: 'Sports' }).check();
  21 |   await page.getByText('Reading').click();
  22 |   await page.getByRole('checkbox', { name: 'Reading' }).check();
  23 |   await page.getByText('Music').click();
  24 |   await page.getByRole('checkbox', { name: 'Music' }).check();
  25 |   await page.getByRole('textbox', { name: 'Current Address' }).click();
  26 |   await page.getByRole('textbox', { name: 'Current Address' }).fill('we,come to india');
  27 |   await page.locator('#react-select-3-input').click();
  28 |   await page.getByRole('option', { name: 'Haryana' }).click();
  29 |   await page.locator('.css-t3ipsp-control > .css-hlgwow > .css-19bb58m').click();
> 30 |   await page.getByRole('option', { name: 'Panipat' }).click();
     |                                                       ^ Error: locator.click: Test timeout of 30000ms exceeded.
  31 |   await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  32 |   await expect(page.locator('h5')).toContainText('Student Registration Form');
  33 | });
```