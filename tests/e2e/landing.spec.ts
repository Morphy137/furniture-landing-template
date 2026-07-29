import { expect, test } from "@playwright/test";

test("presents the image-led template and demo form", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Forma Studio/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /opengraph-image/,
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    "content",
    /twitter-image/,
  );
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Lorem ipsum");
  await expect(page.getByRole("heading", { name: "Lorem ipsum gallery" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Lorem ipsum contact" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Lorem ipsum" })).toBeVisible();
  await expect(page.getByTestId("hero-background")).toHaveCount(1);
  await expect(page.getByTestId("hero-focus-window")).toHaveCount(1);
  const heroSources = await page.locator(".focus-hero img").evaluateAll((images) =>
    images.map((image) => (image as HTMLImageElement).currentSrc),
  );
  expect(heroSources).toHaveLength(2);
  expect(heroSources[0]).toContain("study-hero.svg");
  expect(heroSources[1]).toContain("study-hero.svg");
  await expect(page.locator(".inspiration-card")).toHaveCount(3);
  await expect(page.locator(".process-list li")).toHaveCount(4);
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await expect(page.getByRole("contentinfo").getByRole("link", { name: "Lorem link" }))
    .toHaveAttribute("href", "#inicio");
});

test("expands and closes an inspiration with shared layout", async ({ page }) => {
  await page.goto("/");

  const firstCard = page.locator(".inspiration-card").first();
  await firstCard.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Lorem ipsum alpha" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(firstCard).toBeFocused();
});

test("opens FAQ answers accessibly", async ({ page }) => {
  await page.goto("/#preguntas");

  const question = page.getByRole("button", { name: /Consectetur adipiscing elit/ });
  await expect(question).toHaveAttribute("aria-expanded", "false");
  await expect(question).not.toHaveAttribute("aria-controls", /.+/);
  await question.click();
  await expect(question).toHaveAttribute("aria-expanded", "true");
  await expect(question).toHaveAttribute("aria-controls", "faq-answer-1");
  await expect(page.locator("#faq-answer-1")).toHaveCount(1);
  await expect(page.locator("#faq-answer-1").getByText(/Aenean lacinia bibendum nulla/)).toBeVisible();
});

test("keeps the URL clean when navigating between sections", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("link", { name: "Lorem ipsum" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { name: "Lorem ipsum contact" })).toBeInViewport();
});

test("toggles the navigation menu and closes it after selecting a section", async ({ page }) => {
  await page.goto("/");

  const trigger = page.getByRole("button", { name: "Abrir menú de navegación" });
  await trigger.click();
  await expect(page.getByRole("navigation", { name: "Navegación principal" })).toBeVisible();

  await page.getByRole("button", { name: "Cerrar menú de navegación" }).click();
  await expect(page.getByRole("navigation", { name: "Navegación principal" })).toHaveCount(0);

  await trigger.click();
  await page.getByRole("navigation").getByRole("link", { name: /Lorem one/ }).click();
  await expect(page.getByRole("navigation", { name: "Navegación principal" })).toHaveCount(0);
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { name: "Lorem ipsum dolor", exact: true })).toBeInViewport();
});

test("allows manual scrolling to interrupt section navigation", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Lorem ipsum" }).click();
  await page.waitForTimeout(80);

  const result = await page.evaluate(async () => {
    window.dispatchEvent(new WheelEvent("wheel", { deltaY: -250 }));
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollBy(0, -250);
    root.style.scrollBehavior = previousScrollBehavior;
    const interruptedPosition = window.scrollY;
    await new Promise((resolve) => setTimeout(resolve, 900));
    return { interruptedPosition, finalPosition: window.scrollY };
  });

  expect(Math.abs(result.finalPosition - result.interruptedPosition)).toBeLessThan(2);
});

test("respects reduced motion preferences", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  await expect(page.getByTestId("hero-focus-window")).toBeVisible();
  const scrollBehavior = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
  expect(scrollBehavior).toBe("auto");
});

test("keeps the hero composed in a short landscape viewport", async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("/");

  const composition = await page.evaluate(() => {
    const focus = document.querySelector(".focus-window-position")?.getBoundingClientRect();
    const heading = document.querySelector("h1")?.getBoundingClientRect();
    return {
      focusVisible: Boolean(focus && focus.top < innerHeight && focus.bottom > 0),
      headingVisible: Boolean(heading && heading.top < innerHeight && heading.bottom > 0),
      overlap: Boolean(
        focus && heading &&
        focus.left < heading.right && focus.right > heading.left &&
        focus.top < heading.bottom && focus.bottom > heading.top
      ),
      overflow: document.documentElement.scrollWidth - innerWidth,
    };
  });

  expect(composition.focusVisible).toBe(true);
  expect(composition.headingVisible).toBe(true);
  expect(composition.overlap).toBe(false);
  expect(composition.overflow).toBeLessThanOrEqual(1);

  await page.getByRole("button", { name: "Abrir menú de navegación" }).click();
  await expect(page.getByRole("navigation", { name: "Navegación principal" })).toBeVisible();
  const menuGap = await page.evaluate(() => {
    const header = document.querySelector(".site-header")?.getBoundingClientRect();
    const navigation = document.getElementById("site-navigation")?.getBoundingClientRect();
    return header && navigation ? navigation.top - header.bottom : Number.POSITIVE_INFINITY;
  });
  expect(Math.abs(menuGap)).toBeLessThan(1);
});

test("submits the demonstration form without an external request", async ({ page }) => {
  await page.goto("/#contacto");

  await page.getByLabel("Lorem name").fill("Demo User");
  await page.getByLabel("Lorem category").selectOption({ label: "Lorem alpha" });
  await page.getByLabel("Lorem location").fill("Demo City");
  await page.getByLabel(/Lorem reference/).fill("100 x 100");
  await page.getByLabel(/Lorem range/).selectOption({ label: "Lorem medium" });
  await page.getByLabel("Lorem message").fill("Lorem ipsum dolor sit amet, consectetur adipiscing elit.");

  const landingUrl = page.url();
  await page.getByRole("button", { name: "Lorem submit" }).click();
  await expect(page).toHaveURL(landingUrl);
  await expect(page.getByRole("button", { name: "Demo submitted" })).toBeVisible();
});

for (const width of [320, 375, 414, 768]) {
  test(`has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);

    const headingsOutsideViewport = await page.locator("h1, h2, h3").evaluateAll((headings) =>
      headings.filter((heading) => {
        const rect = heading.getBoundingClientRect();
        return rect.left < -1 || rect.right > window.innerWidth + 1;
      }).length,
    );
    expect(headingsOutsideViewport).toBe(0);
  });
}
