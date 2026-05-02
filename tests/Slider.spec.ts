import { test } from '@playwright/test';
import { SliderPage } from '../pages/SliderPage';

test('DemoQA - Slider (Final)', async ({ page }) => {
  const sliderPage = new SliderPage(page);

  // Step 1: Navigate to page
  await sliderPage.navigateTo();

  // Step 2-3: Set slider value
  await sliderPage.setSliderValue('80');

  // Step 4: Validate slider value
  await sliderPage.verifySliderValue('80');

  // Step 5: Validate value box (linked input)
  await sliderPage.verifyValueBoxValue('80');

});