function dw_font_changeSize(factor) {
  // Mapping factor to predefined font sizes
  const fontMap = {
    1: 'font_sarabun_regular_10',
    2: 'font_sarabun_regular_20',
    3: 'font_sarabun_regular_30',
    4: 'font_sarabun_regular_40',
    5: 'font_sarabun_regular_50',
    6: 'font_sarabun_regular_60'
  };
  
  if (fontMap[factor]) {
    return fontMap[factor];
  } else {
    // Default to size 20 if invalid factor
    console.warn('Invalid font size factor. Using default size 20.');
    return fontMap[2];
  }
}

// Example usage:
// const currentFont = dw_font_changeSize(3); // Returns 'font_sarabun_regular_30'
// 
// Or for direct integration with SSD1306 driver:
// display.setFont(dw_font_changeSize(2));