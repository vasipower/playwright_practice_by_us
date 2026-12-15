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

# Page snapshot

```yaml
- generic [ref=e1]:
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
            - textbox "First Name" [ref=e101]: vasista
            - textbox "Last Name" [ref=e103]: TVN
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
                - checkbox "Sports" [ref=e159]
                - generic [ref=e160]: Sports
              - generic [ref=e161]:
                - checkbox "Reading" [ref=e162]
                - generic [ref=e163]: Reading
              - generic [ref=e164]:
                - checkbox "Music" [ref=e165]
                - generic [ref=e166]: Music
          - generic [ref=e167]:
            - generic [ref=e168]: Picture
            - button "Choose File" [ref=e171] [cursor=pointer]
          - generic [ref=e172]:
            - generic [ref=e173]: Current Address
            - textbox "Current Address" [ref=e176]: welcome to automation
          - generic [ref=e177]:
            - generic [ref=e178]: State and City
            - generic [ref=e181]:
              - log [ref=e183]
              - generic [ref=e185]:
                - generic [ref=e186]: NCR
                - combobox [ref=e188]
            - generic [ref=e195]:
              - log [ref=e197]
              - generic [ref=e199]:
                - generic [ref=e200]: Gurgaon
                - combobox [ref=e202]
          - button "Submit" [ref=e210] [cursor=pointer]
    - contentinfo [ref=e217]:
      - generic [ref=e218]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
  - dialog "Thanks for submitting the form" [active] [ref=e220]:
    - generic [ref=e221]:
      - generic [ref=e222]: Thanks for submitting the form
      - table [ref=e226]:
        - rowgroup [ref=e227]:
          - row [ref=e228]:
            - columnheader "Label" [ref=e229]
            - columnheader "Values" [ref=e230]
        - rowgroup [ref=e231]:
          - row [ref=e232]:
            - cell "Student Name" [ref=e233]
            - cell "vasista TVN" [ref=e234]
          - row [ref=e235]:
            - cell "Student Email" [ref=e236]
            - cell "vasista@gmail.com" [ref=e237]
          - row [ref=e238]:
            - cell "Gender" [ref=e239]
            - cell "Male" [ref=e240]
          - row [ref=e241]:
            - cell "Mobile" [ref=e242]
            - cell "8892932010" [ref=e243]
          - row [ref=e244]:
            - cell "Date of Birth" [ref=e245]
            - cell "15 December,2026" [ref=e246]
          - row [ref=e247]:
            - cell "Subjects" [ref=e248]
            - cell "Maths" [ref=e249]
          - row [ref=e250]:
            - cell "Hobbies" [ref=e251]
            - cell [ref=e252]
          - row [ref=e253]:
            - cell "Picture" [ref=e254]
            - cell [ref=e255]
          - row [ref=e256]:
            - cell "Address" [ref=e257]
            - cell "welcome to automation" [ref=e258]
          - row [ref=e259]:
            - cell "State and City" [ref=e260]
            - cell "NCR Gurgaon" [ref=e261]
      - button "Close" [ref=e263] [cursor=pointer]
```