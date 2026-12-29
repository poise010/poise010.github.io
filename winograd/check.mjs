import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch()
try {
  for (const width of [375, 768, 1024, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 860 } })
    for (const path of ['/', '/book', '/privacy', '/terms', '/missing', '/demo']) {
      await page.goto('http://localhost:3000' + path)
      await page.evaluate(() => document.fonts.ready)
      if (path === '/') {
        await page.locator('details').evaluateAll((nodes) => nodes.forEach((n) => (n.open = true)))
        const overflows = await page
          .locator('main > section')
          .evaluateAll((sections) =>
            sections
              .filter(
                (s) =>
                  (s.scrollHeight > s.clientHeight + 1 && s.id !== 'hero') ||
                  (s.firstElementChild.getBoundingClientRect().bottom >
                    s.getBoundingClientRect().bottom + 1 &&
                    s.id !== 'hero'),
              )
              .map((s) => s.id),
          )
        assert.deepEqual(overflows, [], 'Section overflow at ' + width)
      }
      assert.equal(await page.locator('h1').count(), 1)
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        width + path,
      )
    }
    for (const [label, value] of Object.entries({
      Year: '2024',
      Make: 'Audi',
      Model: 'S5',
      Name: 'Test',
      Phone: '2125550123',
    }))
      await page.getByLabel(label, { exact: true }).fill(value)
    await page.getByText('Request sample quote').click()
    await page.getByText('Sample request complete.').waitFor()
    await page.close()
  }
} finally {
  await browser.close()
}
