import { test, expect } from "@playwright/test";
test("home, playlist and gate", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.locator("nav button")).toHaveCount(5);
  await page.click(".sound button:last-child");
  await expect(page.locator(".mix-list button")).toHaveCount(81);
  await page.keyboard.press("Escape");
  await page.click("nav button:nth-child(2)");
  await expect(page.locator("dialog[open] input[name=key]")).toBeVisible();
  expect(errors).toEqual([]);
});
import { gatePasswords } from "../src/keys";
test("studio interactions", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.click(".reel-mode");
  await expect(page.locator("main video")).toHaveJSProperty("loop", false);
  await page.click(".deadline");
  await page.click(".orbit-face");
  await page.click(".clockpop .digits");
  await expect(page.locator(".clockpop .digits span")).toHaveCount(5);
  await page.keyboard.press("Escape");
  await page.click(".sound button:last-child");
  await page.click(".mode-switch");
  await expect(page.locator(".mode-switch")).toHaveText("单曲");
  await page.click(".mix-controls button:last-child");
  await expect(page.locator(".mix-art strong")).toHaveText("Moon");
  await page.keyboard.press("Escape");
  await page.click("nav button:nth-child(2)");
  await page.click(".show-key");
  await page.fill(".pass input", gatePasswords.fans);
  await page.click(".enter-pass");
  await page
    .locator(".eyes button")
    .click({ timeout: 1300 })
    .catch(() => {});
  await page.click(".auto-roll");
  await page.click(".bands button:nth-child(3)");
  await page.click(".draw-card");
  await page.click(".chapters button:nth-child(2)");
  await page.click(".marquee button");
  await expect(page.locator(".shelf")).toBeHidden();
  await page.click(".chapters button:nth-child(3)");
  await page.click(".favorite .effect");
  await expect(page.locator(".card-back")).toBeVisible();
  await page.click(".page>.tabs button:nth-child(3)");
  await page.click(".manga .effect");
  await page.click(".page>.tabs button:nth-child(4)");
  await page.click(".arena .effect");
  await page.click(".chapters button:nth-child(4)");
  await page.click(".letter summary");
  await page.click(".folio>button");
  await page.click("nav button:nth-child(3)");
  await page.fill(".pass input", gatePasswords.works);
  await page.press(".pass input", "Enter");
  await expect(page.locator("input[type=file]")).toHaveCount(0);
  await page.click(".prints button:last-child");
  await expect(page.locator(".print-view img")).toHaveAttribute(
    "src",
    "./tape/roll25.webp",
  );
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".print-view img")).toHaveAttribute(
    "src",
    "./tape/roll13.webp",
  );
  await page.waitForTimeout(900);
  expect(errors).toEqual([]);
});
test("visitor layout at narrow, landscape and wide sizes", async ({ page }) => {
  await page.goto("/");
  for (const [width, height] of [
    [320, 568],
    [375, 812],
    [812, 375],
    [1707, 932],
  ]) {
    await page.setViewportSize({ width, height });
    await page.click("header button");
    const dialog = page.locator(".pass");
    await expect(dialog).toBeVisible();
    await page.fill(".pass input", "test-not-a-password");
    await page.click(".enter-pass");
    await expect(dialog.locator("[role=status]")).toContainText("2");
    await page.waitForTimeout(550);
    expect(
      await dialog.evaluate((el) => {
        el.scrollLeft = 500;
        const box = el.getBoundingClientRect();
        return (
          el.scrollWidth <= el.clientWidth &&
          el.scrollLeft === 0 &&
          [...el.querySelectorAll("button,input,h2")].every((n) => {
            const r = n.getBoundingClientRect();
            return r.left >= box.left && r.right <= box.right;
          })
        );
      }),
    ).toBeTruthy();
    await page.keyboard.press("Escape");
  }
  await page.click("nav button:nth-child(2)");
  await page.fill(".pass input", gatePasswords.fans);
  await page.press(".pass input", "Enter");
  await page
    .locator(".eyes button")
    .click({ timeout: 1600 })
    .catch(() => {});
  await page.click(".chapters button:nth-child(3)");
  for (const width of [1707, 375, 320]) {
    await page.setViewportSize({ width, height: 850 });
    await expect(page.locator(".folio")).toBeVisible();
    expect(
      await page
        .locator(".folio")
        .evaluate(
          (el) => el.offsetWidth === document.documentElement.clientWidth,
        ),
    ).toBeTruthy();
    await page.click(".page>.tabs button:nth-child(2)");
    expect(
      await page
        .locator(".roster")
        .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
    ).toBeTruthy();
    await page.click(".page>.tabs button:nth-child(4)");
    await page.click(".roster button:last-child");
    expect(
      await page
        .locator(".liner h3")
        .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
    ).toBeTruthy();
  }
});
