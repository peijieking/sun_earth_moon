const { test, expect } = require('@playwright/test');

test('页面加载并显示标题', async ({ page }) => {
  await page.goto('http://localhost:35349');
  await expect(page).toHaveTitle('太阳、地球、月亮运动模拟');
});

test('画布元素存在', async ({ page }) => {
  await page.goto('http://localhost:35349');
  const canvas = await page.locator('#universeCanvas');
  await expect(canvas).toBeVisible();
});

test('速度控制滑块存在且默认值正确', async ({ page }) => {
  await page.goto('http://localhost:35349');
  const slider = await page.locator('#speedSlider');
  await expect(slider).toBeVisible();
  await expect(slider).toHaveValue('50');
  
  const speedValue = await page.locator('#speedValue');
  await expect(speedValue).toHaveText('50%');
});

test('信息框初始隐藏', async ({ page }) => {
  await page.goto('http://localhost:35349');
  const infoBox = await page.locator('#infoBox');
  await expect(infoBox).not.toHaveClass(/show/);
});