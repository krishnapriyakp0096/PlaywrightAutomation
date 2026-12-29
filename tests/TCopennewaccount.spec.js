import {test,expect} from  '@playwright/test';
test('open account test case', async ({ page }) => {
  console.log('open account tc')
    await page.waitForTimeout(2000)
});