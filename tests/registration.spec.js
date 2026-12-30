const {test, expect} = require('@playwright/test');
test('Registration', async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator(".btn1").click();
    await page.locator("#firstName").fill("Sam");
    await page.locator("#lastName").fill("Karan");
    await page.locator("#userEmail").fill("sam@gmail.com");
    await page.locator("#userMobile").fill("9178789734");
//option[value *= 'Stude']
    const option = page.locator("select");
    await option.selectOption("Student");
    await page.locator("input[value='Male']").click();
    await page.locator("#userPassword").pressSequentially("Sam@12345");
     await page.locator("#confirmPassword").pressSequentially("Sam@12345");
     await page.locator("input[type='checkbox']").click();
     await page.locator("#login").click();
     


});

test('CHeckout', async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").pressSequentially("don1232@gmail.com");
    await page.locator("#userPassword").fill("Don@1234");
    await page.locator("#login").click();
    const blinkText =  page.locator(".blinkingText");
    await expect(blinkText).toHaveAttribute("class","blinkingText");
     const products = await page.locator(".card").first();
     const count = await page.locator(".card").count();
     for(let i=0;i<count;i++){
     const prodName = await page.locator(".card").nth(i).allTextContents();
     
    //console.log(prodName);
    if(prodName=="ZARA COAT 3$ 11500 View Add To Cart"){
       console.log( await page.locator(".card").nth(i).allTextContents());
      await page.locator(".btn.w-10.rounded").nth(i).click();
        break;
    }
     
     }
     await page.locator(".btn.btn-custom[routerlink='/dashboard/cart']").click();
     //I have to go through again
    // const itemNumber = await page.locator(".itemNumber").allTextContents();
     //await expect( page.locator(".itemNumber")).toContain("#6960eac0c941646b7a8b3e68");
     await page.locator('button:has-text("Checkout")').click();
     //4542 9931 9292 2293
     await page.locator("input[value ='4542 9931 9292 2293']").clear();
     await page.locator("input[value ='4542 9931 9292 2293']").pressSequentially("4542 9931 9292 2293");
    //  const option = page.locator("select[class = 'input ddl']");
    //  console.log(await option.selectOption("07"));
    await page.getByPlaceholder('Select Country').pressSequentially('ind',{delay:150});
     const dropDown = page.locator(".ta-results");
     await dropDown.waitFor();
     const optionsCount = await dropDown.locator("button").count();
     console.log(optionsCount);
     for(let i=0;i<optionsCount;++i){
        const text = await dropDown.locator("button").nth(i).textContent();
        console.log(text);
        if(text===' India'){
            await dropDown.locator("button").nth(i).click();
            break;
        }
     }
     
    await page.locator("a:has-text('Place Order ')").click();
})