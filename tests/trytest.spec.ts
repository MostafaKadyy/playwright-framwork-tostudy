import {test , expect} from '@playwright/test';

test('first test', async({page})=>{
await page.goto('http://testmuai.com/selenium-playground/select-dropdown-demo/');
await expect.soft(page).toHaveURL(/google/i);


let optins : Array <String>;
await page.locator('#multi-select').selectOption([{value:'California'},{value:'Florida'},{value:'New York'}]);
//console.log(await page.locator('#multi-select option:checked').allTextContents());

});