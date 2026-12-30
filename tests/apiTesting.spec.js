const { test, expect, request } = require('@playwright/test');

const payLoad = { userEmail: "don1232@gmail.com", userPassword: "Don@1234" };

test('login API should work', async () => {
    const apiContext = await request.newContext();

    const loginResponse = await apiContext.post(
        "https://rahulshettyacademy.com/client/auth/login",
        { data: payLoad }
    );

    console.log('Status:', loginResponse.status());
    //console.log('Content-Type:', loginResponse.headers()['content-type']);

    const responseText = await loginResponse.text();
    //console.log('Response body:', responseText);

    expect(loginResponse.ok()).toBeTruthy();

    if (responseText.trim().startsWith('{') || responseText.trim().startsWith('[')) {
        const loginResponseBody = JSON.parse(responseText);
        //console.log('Login response:', loginResponseBody);
        const token = loginResponseBody.token;
        console.log('Token:', token);
        expect(token).toBeTruthy();
    }
});