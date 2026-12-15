# playwright_practice_by_us


// @ts-check
import { defineConfig, devices } from '@playwright/test';


export default defineConfig({
  testDir: './tests',
  use: {

trace: 'on',
  },

  
  projects: [

    {
name :'setup',
testMatch: /login\.setup\.js/

    },
    {
      name: 'chromium',
     use:{
  storageState: 'playwright/.auth/user.json',

     },
       dependencies: ['setup'],
    },

    
  ],


});

