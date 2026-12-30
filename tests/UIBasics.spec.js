const {test, expect, chromium} = require('@playwright/test');
const { promises } = require('node:dns');

test('First Test Case', async ({browser}) =>{
    //write you test script here
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
    await page.locator('#username').fill('rahulshettyacademy23');
    await page.locator('#password').fill('Learning@830$3mK2');
    await page.locator('#signInBtn').click();
    await expect(page.locator("[style*='block']")).toContainText('Incorrect username/pa');

    //Here i am initializing variable and store the locators and perform action on it
    const allProducts = page.locator(".card-body a");
    const userName = page.locator('#username');
    const passWord = page.locator('#password');
    const logIn = page.locator('#signInBtn');
    await userName.fill("");
    await userName.fill('rahulshettyacademy');
    await passWord.fill("");
    await passWord.fill('Learning@830$3mK2');
    await logIn.click();
    await page.locator(".card-body a").nth(0).textContent();
    //const list = await page.locator(".card-body a").allTextContents();
    const list = await allProducts.allTextContents();
    console.log(list);
    await page.locator('.btn btn-info').click();
    
},
test('login', async ({page})=>{
     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
    await page.locator('#username').fill('rahulshettyacademy23');
    await page.locator('#password').fill('Learning@830$3mK2');
    const radio = await page.locator('.radiotextsty').last().click();
    console.log(await page.locator('.radiotextsty').last().isChecked());
    await expect(radio).toBeFalsy();
    await page.locator('#okayBtn').click();
    const dropDown = page.locator("select.form-control");
    await dropDown.selectOption("consult");
    const blinkingText = page.locator("[href*='documents-request']");
    await expect(blinkingText).toHaveAttribute("class","blinkingText");
    page.pause();
    await page.locator('#terms').click();
    
    expect(await page.locator('#terms').isChecked()).toBeTruthy();
    await page.locator('#signInBtn').click();
    //page.pause();
    
}),

test('windowHandling', async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    const blink = await page.locator("[href*='documents-request']");
    const [newPage] =await  Promise.all([
     context.waitForEvent('page'),
     blink.click(),
    ]);
    
    newPage.pause();
}),

);