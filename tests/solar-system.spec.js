const { test, expect } = require('@playwright/test');

test('页面加载测试', async ({ page }) => {
  await page.goto('http://localhost:53005');
  await expect(page).toHaveTitle('太阳系模拟器 - 太阳、地球、月亮运动');
  await expect(page.locator('.title')).toHaveText('太阳系模拟器');
});

test('天体存在测试', async ({ page }) => {
  await page.goto('http://localhost:53005');
  await expect(page.locator('.sun')).toBeVisible();
  await expect(page.locator('.earth')).toBeVisible();
  await expect(page.locator('.moon')).toBeVisible();
  await expect(page.locator('.earth-orbit')).toBeVisible();
  await expect(page.locator('.moon-orbit')).toBeVisible();
});

test('速度控制测试', async ({ page }) => {
  await page.goto('http://localhost:53005');
  const speedSlider = page.locator('#speed-slider');
  const speedValue = page.locator('#speed-value');
  
  await expect(speedValue).toHaveText('1.0x');
  
  await speedSlider.fill('5');
  await expect(speedValue).toHaveText('5.0x');
  
  await speedSlider.fill('0');
  await expect(speedValue).toHaveText('0.0x');
});

test('太阳悬停信息测试', async ({ page }) => {
  await page.goto('http://localhost:53005');
  const sun = page.locator('.sun');
  const infoPanel = page.locator('.info-panel');
  
  await sun.hover();
  await expect(infoPanel).toBeVisible();
  await expect(infoPanel.locator('#info-name')).toHaveText('太阳');
  await expect(infoPanel.locator('#info-desc')).toContainText('太阳系的中心天体');
  
  await sun.mouseleave();
  await expect(infoPanel).not.toBeVisible();
});

test('地球悬停信息测试', async ({ page }) => {
  await page.goto('http://localhost:53005');
  const earth = page.locator('.earth');
  const infoPanel = page.locator('.info-panel');
  
  await earth.hover();
  await expect(infoPanel).toBeVisible();
  await expect(infoPanel.locator('#info-name')).toHaveText('地球');
  await expect(infoPanel.locator('#info-desc')).toContainText('表面有液态水');
});

test('月球悬停信息测试', async ({ page }) => {
  await page.goto('http://localhost:53005');
  const moon = page.locator('.moon');
  const infoPanel = page.locator('.info-panel');
  
  await moon.hover();
  await expect(infoPanel).toBeVisible();
  await expect(infoPanel.locator('#info-name')).toHaveText('月球');
  await expect(infoPanel.locator('#info-desc')).toContainText('地球唯一的天然卫星');
});