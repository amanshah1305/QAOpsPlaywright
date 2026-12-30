import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.getByRole('textbox', { name: 'Username:' }).click();
  await page.getByRole('textbox', { name: 'Username:' }).fill('rahulshettyacademy');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByText('(username is').click({
    clickCount: 3
  });
  await page.locator('body').press('ControlOrMeta+c');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).press('ControlOrMeta+c');
  await page.getByRole('textbox', { name: 'Password:' }).fill('(username is rahulshettyacademy and Password is Learning@830$3mK2)');
  await page.getByText('Incorrect username/password. Username: Password: Admin User Student Teacher').click();
  await page.getByRole('textbox', { name: 'Password:' }).fill(')');
  await page.getByRole('textbox', { name: 'Password:' }).press('ArrowDown');
  await page.getByRole('textbox', { name: 'Password:' }).fill('');
  await page.getByRole('textbox', { name: 'Username:' }).click({
    clickCount: 3
  });
  await page.getByRole('textbox', { name: 'Username:' }).fill('don@1234');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Username:' }).dblclick();
  await page.getByRole('textbox', { name: 'Username:' }).click();
  await page.getByRole('textbox', { name: 'Username:' }).dblclick();
  await page.getByRole('textbox', { name: 'Username:' }).fill('');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Free Access to InterviewQues/' }).click();
  const page1 = await page1Promise;
  await expect(page1.locator('#interview-material-container')).toContainText('mentor@rahulshettyacademy.com');
  await page1.getByRole('link', { name: 'JOIN NOW' }).click();
  await page1.getByTestId('name-input').click();
  await page1.getByTestId('name-input').fill('aman');
  await page1.getByTestId('email-input').click();
  await page1.getByTestId('email-input').fill('aman');
  await page1.getByText('Email', { exact: true }).click();
  await page1.getByTestId('email-input').click();
  await page1.getByTestId('email-input').fill('aman@gmail.com');
  await page1.getByTestId('allow-marketing-emails').check();
  await page1.getByTestId('btn-signup').click();
  await page1.getByTestId('email-input-error').click();
  await expect(page1.getByTestId('email-input-error')).toBeVisible();
  await page1.getByRole('button', { name: 'Already have an account? Log' }).click();
  await expect(page1.getByRole('button', { name: 'Already have an account? Log' })).toBeVisible();
});