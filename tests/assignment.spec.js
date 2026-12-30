//We can use any one from below  
	// • System: ES Modules (ESM), which is the modern JavaScript standard.
	// • Behavior: It statically imports the test object from the Playwright test runner.

import {test,page, expect} from '@playwright/test'; 

	// • System: CommonJS (CJS), which is the legacy Node.js module system.
	// • Behavior: It dynamically loads the module at runtime.

//const {test,page} = require('@playwright/test');

test('EventHub', async({page})=>{
    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    await page.getByPlaceholder("you@email.com").fill("aman@gmail.com");
    await page.getByLabel("Password").fill("Rahul@1234");
    await page.locator("#login-btn").click();
    const text = await page.getByRole('link', { name: /Browse Events →/i }).first().allTextContents();
    //expect(text).toBeVisible();
    //const option = await page.getByRole('button',{name:'Admin'}).click();
    await page.locator('a').filter({ hasText: 'Manage Events' }).first().click();
    await page.locator("#event-title-input").fill("Garba Ras");
    await page.getByPlaceholder("Describe the event…").fill("Come and enjoy with your family or friends");
    const dp = page.locator("select");
    await dp.selectOption("Concert");
    await page.getByLabel("City").fill("Indore");
    await page.getByLabel("Venue").fill("Holker Stadium Indore");
    await page.locator("#event-date-\\&-time").fill("2026-10-31T11:32",{delay:5000});

    await page.getByLabel("Price ($)").fill("1078");
    await page.getByLabel("Total Seats").fill("237");
    await page.locator("#add-event-btn").click();
    
    await page.getByRole('link',{name:'Events'}).first().click();
    const title = "Garba Ras";
    const matchText = await expect(page.getByText("Garba Ras")).toHaveText(title,{delay:5000});
    //const seatsBeforeBooking = parseInt(await page.getByText('237 seats available').getByText('seat').last().innerText());
    const seatElement = page.locator('.seat-availability-class').first(); // or a precise locator
    const seatText = await seatElement.innerText();
    const seatsBeforeBooking = parseInt(seatText);
    console.log(seatsBeforeBooking);
    if(title==matchText){
    await page.locator("#book-now-btn").click();
    
    
    await page.getByPlaceholder("Your full name").fill("Aman");
    await page.getByPlaceholder("you@email.com").fill("aman@gmail.com");
    await page.getByPlaceholder("+91 98765 43210").fill("9926345789");
    await page.locator(".confirm-booking-btn").click();

    const textContain = await page.locator(".text-xl").allTextContents();
    expect(textContain).toEqual("Booking Confirmed! 🎉");
    const seatsAfterBooking = parseInt(await page.getByText("236 / 237 seats").getByText('seat').first().innerText());
    expect((seatsAfterBooking)===(seatsBeforeBooking-1)).toBeTruthy();
    }
})