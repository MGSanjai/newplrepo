import {test} from '@playwright/test';
   test('task',async ({page})=>{
   await page.goto( 'https://demoqa.com/automation-practice-form');
       await page.waitForTimeout(1000);
   await page.locator('#firstName').fill('Sanjai');
     await page.waitForTimeout(1000);
   await page.locator('#lastName').fill('MG');  
       await page.waitForTimeout(1000);
   await page.locator('#userEmail').fill('mgsanjai2000@gmail.com');
        await page.waitForTimeout(1000);
   await page.locator('//input[@id="gender-radio-1"]').click();   
        await page.waitForTimeout(1000);
   await page.locator('#userNumber').fill('8248547469');
           await page.waitForTimeout(1000);
   await page.locator('#dateOfBirthInput').click();
           await page.waitForTimeout(1000);
    await page.locator ('//input[@id="hobbies-checkbox-3"]').click();      
           await page.waitForTimeout(1000);
    await page.locator('//textarea[@id="currentAddress"]').fill('4,MGR street, kallakurichi,606206');
           await page.waitForTimeout(1000);
    await page.locator('//button[@id="submit"]').click();
           await page.waitForTimeout(4000);

});