import { expect, test } from '@playwright/test';

test('unprefixed addresses go to French', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/fr$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
});

for (const lang of ['fr', 'en']) {
  test(`${lang}: loads without errors, fits the screen, passes its own checks`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.goto(`/${lang}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Youssef Sahih');
    await expect(page.locator('.score')).toHaveAttribute('data-state', 'passed', { timeout: 15_000 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test('both CVs download', async ({ request }) => {
  for (const f of ['/cv.pdf', '/resume.pdf']) {
    const res = await request.get(f);
    expect(res.headers()['content-type']).toContain('pdf');
  }
});

test('an altered quote is rejected, the exact one is accepted', async ({ page }) => {
  await page.goto('/en');
  const demo = page.locator('#sentinel .demo');
  await expect(demo.getByRole('status')).toContainText('Rejected');
  await demo.getByRole('button', { name: 'Exact' }).click();
  await expect(demo.getByRole('status')).toContainText('Verified');
  await expect(demo.locator('mark')).toHaveText('the SLO is breached');
});

test('the n8n workflow acts only on an approval', async ({ page }) => {
  await page.goto('/en');
  const demo = page.locator('#automation .demo');
  await expect(demo.locator('.now-on')).toContainText('Wait for decision');
  await demo.getByRole('button', { name: 'Don’t answer' }).click();
  await expect(demo.getByRole('status')).toContainText('the workflow rejected it');
  await demo.getByRole('button', { name: 'Run it again' }).click();
  await demo.getByRole('button', { name: 'Approve' }).click();
  await expect(demo.getByRole('status')).toHaveText('Alert created, because you approved it.');
});

test('inserting first leaves exactly one invoice', async ({ page }) => {
  await page.goto('/en');
  const demo = page.locator('#billing .demo');
  await expect(demo.getByRole('status')).toContainText('billed several times');
  await demo.getByText('Insert first').click();
  await expect(demo.getByRole('status')).toHaveText(/^1 invoice recorded/);
  await demo.getByText('Crash the first delivery').click();
  await expect(demo.getByRole('status')).toHaveText(/^1 invoice recorded/);
});

test('the shell reports a syntax error', async ({ page }) => {
  await page.goto('/en');
  await page.getByLabel('Type a command line').fill('ls | | wc');
  await expect(page.locator('#sash').getByRole('status')).toContainText('syntax error near unexpected token');
});

test('the maze can be driven from the keyboard', async ({ page, isMobile }) => {
  test.skip(isMobile, 'keyboard only');
  await page.goto('/en');
  await page.getByRole('button', { name: 'Take the controls' }).click();
  const me = page.locator('.map .me');
  const before = await me.getAttribute('transform');
  await page.keyboard.down('ArrowRight');
  await page.waitForTimeout(500);
  await page.keyboard.up('ArrowRight');
  expect(await me.getAttribute('transform')).not.toBe(before);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Take the controls' })).toBeVisible();
});

test('the theme choice survives a reload', async ({ page }) => {
  await page.goto('/en');
  await page.getByRole('button', { name: /light and dark/ }).click();
  const theme = await page.locator('html').getAttribute('data-theme');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', theme!);
});

test('an unknown address gives a 404 page', async ({ page }) => {
  const res = await page.goto('/en/nope');
  expect(res!.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Dead end');
});
