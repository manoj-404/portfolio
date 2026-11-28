import { test, expect } from '@playwright/test';

// ─── API ───────────────────────────────────────────────────────────────────────
test('API health returns 200 ok', async ({ request }) => {
  const res = await request.get('http://localhost:5000/api/health');
  expect(res.ok()).toBeTruthy();
  const body = await res.json();
  expect(body.status).toBe('ok');
  expect(body.timestamp).toBeTruthy();
});

// ─── Page load ────────────────────────────────────────────────────────────────
test.describe('Homepage — Desktop 1440×900', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('page loads with dark background and no console errors', async ({ page }) => {
    const errors = [];
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Dark background (not white)
    const bg = await page.evaluate(() =>
      window.getComputedStyle(document.body).backgroundColor
    );
    expect(bg).not.toBe('rgb(255, 255, 255)');

    await page.screenshot({ path: 'e2e/screenshots/desktop-home.png', fullPage: false });
    expect(errors.filter(e => !e.includes('favicon'))).toHaveLength(0);
  });
});

// ─── Navbar ───────────────────────────────────────────────────────────────────
test.describe('Navigation bar', () => {
  test('renders all 6 chapter nav links', async ({ page }) => {
    await page.goto('/');
    for (const label of ['Explore', 'Universe', 'Builds', 'Arsenal', 'Journey', 'Connect']) {
      await expect(page.locator('.desktop-nav').getByRole('button', { name: label })).toBeVisible();
    }
  });

  test('each nav link scrolls to its chapter', async ({ page }) => {
    await page.goto('/');
    for (const [id, label] of [
      ['universe', 'Universe'], ['builds', 'Builds'], ['arsenal', 'Arsenal'],
      ['journey', 'Journey'], ['connect', 'Connect'],
    ]) {
      await page.locator('.desktop-nav').getByRole('button', { name: label }).click();
      await page.waitForTimeout(600);
      const section = page.locator(`#${id}`);
      await expect(section).toBeInViewport({ ratio: 0.1 });
    }
  });
});

// ─── Hero ─────────────────────────────────────────────────────────────────────
test.describe('Hero section', () => {
  test('shows portrait landing screen and accessible heading', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#explore h1')).toContainText('Manoj Kumar');
    await expect(page.locator('#explore img[alt="Manoj Kumar"]')).toBeVisible();
  });

  test('"Universe" nav button scrolls to universe section', async ({ page }) => {
    await page.goto('/');
    await page.locator('.desktop-nav').getByRole('button', { name: 'Universe' }).click();
    await page.waitForTimeout(700);
    await expect(page.locator('#universe')).toBeInViewport({ ratio: 0.1 });
  });

  test('"Let\'s Connect" button scrolls to connect section', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /Let's Connect/i }).click();
    await page.waitForTimeout(700);
    await expect(page.locator('#connect')).toBeInViewport({ ratio: 0.1 });
  });
});

// ─── Sections visible ─────────────────────────────────────────────────────────
test.describe('Content sections', () => {
  test('Universe chapter has text content and stats', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#universe')).toBeVisible();
    await expect(page.locator('#universe .stats')).toBeVisible();
  });

  test('Journey chapter shows education and milestones', async ({ page }) => {
    await page.goto('/');
    const cards = page.locator('#journey .timeline-card');
    await expect(cards.first()).toBeVisible();
    await expect(cards.first()).toContainText('Bachelor');
  });

  test('Arsenal chapter shows category cards', async ({ page }) => {
    await page.goto('/');
    const cards = page.locator('#arsenal .skill-card');
    expect(await cards.count()).toBeGreaterThanOrEqual(1);
    await expect(cards.first()).toBeVisible();
  });

  test('Builds chapter shows only active projects', async ({ page }) => {
    await page.goto('/');
    const cards = page.locator('#builds .project-card');
    const count = await cards.count();
    expect(count).toBe(5); // 5 active projects in portfolio.js
    await expect(cards.first()).toContainText('Locara');
    await expect(cards.nth(1)).toContainText('Digital Twin');
  });
});

// ─── Contact form validation ───────────────────────────────────────────────────
test.describe('Contact form — validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('#connect').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
  });

  test('empty submit shows error', async ({ page }) => {
    await page.locator('.contact-form button[type="submit"]').click();
    await expect(page.locator('.alert.error')).toBeVisible();
  });

  test('invalid email shows error', async ({ page }) => {
    await page.fill('[name="name"]', 'Test User');
    await page.fill('[name="email"]', 'notanemail');
    await page.fill('[name="subject"]', 'Hello subject');
    await page.fill('[name="message"]', 'This is a valid message text');
    await page.locator('.contact-form button[type="submit"]').click();
    await expect(page.locator('.alert.error')).toBeVisible();
    await expect(page.locator('.alert.error')).toContainText('email');
  });

  test('message under 10 chars shows error', async ({ page }) => {
    await page.fill('[name="name"]', 'Test User');
    await page.fill('[name="email"]', 'test@example.com');
    await page.fill('[name="subject"]', 'Hello subject');
    await page.fill('[name="message"]', 'Short');
    await page.locator('.contact-form button[type="submit"]').click();
    await expect(page.locator('.alert.error')).toBeVisible();
    await expect(page.locator('.alert.error')).toContainText('10');
  });

  test('whitespace-only name shows error', async ({ page }) => {
    await page.fill('[name="name"]', '   ');
    await page.fill('[name="email"]', 'test@example.com');
    await page.fill('[name="subject"]', 'Hello subject');
    await page.fill('[name="message"]', 'This is a valid message text');
    await page.locator('.contact-form button[type="submit"]').click();
    await expect(page.locator('.alert.error')).toBeVisible();
  });
});

// ─── Contact form — success ────────────────────────────────────────────────────
test('Contact form — valid submission shows success and clears form', async ({ page }) => {
  await page.goto('/');
  await page.locator('#connect').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);

  await page.fill('[name="name"]', 'Playwright Tester');
  await page.fill('[name="email"]', 'playwright@test.com');
  await page.fill('[name="subject"]', 'Automated Test');
  await page.fill('[name="message"]', 'This is an automated Playwright end-to-end test message.');

  await page.locator('.contact-form button[type="submit"]').click();

  // Wait for async response
  await expect(page.locator('.alert.success')).toBeVisible({ timeout: 10000 });
  await expect(page.locator('.alert.success')).toContainText('message');

  // Form should be cleared
  await expect(page.locator('[name="name"]')).toHaveValue('');
  await expect(page.locator('[name="email"]')).toHaveValue('');

  await page.screenshot({ path: 'e2e/screenshots/contact-success.png' });
});

// ─── Mobile layout ────────────────────────────────────────────────────────────
test.describe('Mobile layout — 390×844', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('hamburger menu opens and closes', async ({ page }) => {
    await page.goto('/');

    // Desktop nav hidden, hamburger visible
    const desktopNav = page.locator('.desktop-nav');
    const menuBtn = page.locator('.menu-button');
    await expect(menuBtn).toBeVisible();

    // Open mobile menu
    await menuBtn.click();
    const mobileNav = page.locator('.mobile-nav');
    await expect(mobileNav).toBeVisible();

    // All 6 items in mobile nav
    for (const label of ['Explore', 'Universe', 'Builds', 'Arsenal', 'Journey', 'Connect']) {
      await expect(mobileNav.getByRole('button', { name: label })).toBeVisible();
    }

    // Click a link closes menu
    await mobileNav.getByRole('button', { name: 'Universe' }).click();
    await page.waitForTimeout(500);
    await expect(page.locator('.mobile-nav')).not.toBeVisible();

    await page.screenshot({ path: 'e2e/screenshots/mobile-layout.png' });
  });

  test('hero section readable on mobile', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#explore h1')).toBeVisible();
    await expect(page.locator('#explore h1')).toContainText('Manoj Kumar');
  });
});

