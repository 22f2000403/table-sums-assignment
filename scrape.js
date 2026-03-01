const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  let grandTotal = 0;

  const urls = [
    'https://sanand0.github.io/tdsdata/js_table/?seed=35',
    'https://sanand0.github.io/tdsdata/js_table/?seed=36',
    'https://sanand0.github.io/tdsdata/js_table/?seed=37',
    'https://sanand0.github.io/tdsdata/js_table/?seed=38',
    'https://sanand0.github.io/tdsdata/js_table/?seed=39',
    'https://sanand0.github.io/tdsdata/js_table/?seed=40',
    'https://sanand0.github.io/tdsdata/js_table/?seed=41',
    'https://sanand0.github.io/tdsdata/js_table/?seed=42',
    'https://sanand0.github.io/tdsdata/js_table/?seed=43',
    'https://sanand0.github.io/tdsdata/js_table/?seed=44'
  ];

  for (const url of urls) {
    console.log(`Scraping ${url}`);
    await page.goto(url, { waitUntil: 'networkidle' });
    
    // Extract all text from table cells, filter numbers
    const numbers = await page.evaluate(() => {
      const tds = document.querySelectorAll('table td');
      return Array.from(tds)
        .map(td => parseFloat(td.textContent.trim()))
        .filter(n => !isNaN(n));
    });
    
    const sum = numbers.reduce((acc, n) => acc + n, 0);
    grandTotal += sum;
    console.log(`Sum for ${url}: ${sum}`);
  }

  console.log(`\nGRAND TOTAL SUM OF ALL TABLES: ${grandTotal}`);
  await browser.close();
})();
