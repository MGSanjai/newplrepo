import {test} from '@playwright/test';
   test('task',async ({page})=>{
   await page.goto( 'https://demoqa.com/automation-practice-form');
       await page.waitForTimeout(1000);
   await page.locator('#firstName').type('Sanjai');
     await page.waitForTimeout(1000);
   await page.locator('#lastName').type('MG');  
       await page.waitForTimeout(1000);
   await page.locator('#userEmail').type('sanjaimg07@gmail.com');
        await page.waitForTimeout(1000);
   await page.locator('//input[@id="gender-radio-1"]').click();   
        await page.waitForTimeout(1000);
   await page.locator('#userNumber').type('8248547469');
           await page.waitForTimeout(1000);
   await page.locator('#dateOfBirthInput').fill('07 Dec 2000');

   await page.locator('//div[@class="subjects-auto-complete__multi-value__label css-9jq23d"]').();
           await page.waitForTimeout(1000);
    await page.locator ('//input[@id="hobbies-checkbox-3"]').click();      
           await page.waitForTimeout(1000);
    await page.locator('//input[@id="uploadPicture"]').setInputFiles('C:/Users/mgsan/Downloads/playwright_notes.txt');
           await page.waitForTimeout(1000);
    await page.locator('//textarea[@id="currentAddress"]').type('4,MGR street, kallakurichi,606206');
           await page.waitForTimeout(1000);
    await page.locator('//button[@id="submit"]').click();
           await page.waitForTimeout(4000);

});