import { test, expect, Page } from "@playwright/test";
import { projects, demoPath } from "../config/projects";
import { garments, shop } from "../config/stillform";
import { estates, north } from "../config/northline";
import { owner } from "../config/studio";

const issues = new WeakMap<Page, string[]>();
test.beforeEach(({ page }) => {
  const errors: string[] = [];
  issues.set(page, errors);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error" && !msg.text().includes("404"))
      errors.push(msg.text());
  });
  page.on("request", (req) => {
    if (
      !req.url().startsWith("http://127.0.0.1") &&
      !req.url().startsWith("data:")
    )
      errors.push(req.url());
    if (req.method() === "POST")
      errors.push("Unexpected submission to " + req.url());
  });
});
test.afterEach(({ page }) => {
  expect(issues.get(page)).toEqual([]);
});
const click = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true }).first().click();
async function load(page: Page, url: string) {
  const res = await page.goto(url);
  expect(res?.status()).toBe(200);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("h1")).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      ),
    )
    .toBeLessThanOrEqual(1);
}
async function receipt(page: Page, submit: string, details?: string) {
  await click(page, submit);
  const done = page.getByRole("dialog");
  await expect(done).toContainText("Nothing was sent");
  if (details) await expect(done).toContainText(details);
  await click(page, "Done");
  await expect(done).toHaveCount(0);
}

test("studio hero, menu, accordion, pricing and contact", async ({
  page,
  isMobile,
}) => {
  await load(page, "/");
  if (!isMobile) await click(page, "Pause scroll transitions");
  await expect(page.locator(".work-link")).toHaveCount(4);
  await click(page, "View All Projects");
  for (const [i, p] of projects.entries()) {
    if (i) await click(page, "Next project");
    await expect(page.locator(".stage")).toHaveAttribute("href", demoPath(p));
    await expect(page.locator(".work-link").nth(i)).toHaveAttribute(
      "href",
      demoPath(p),
    );
  }
  await click(page, "Next project");
  await click(page, "Previous project");
  await expect(page.locator(".stage")).toHaveAttribute("href", north);
  if (isMobile) await click(page, "Open navigation");
  await page
    .locator(".mast")
    .getByRole("link", { name: "Services", exact: true })
    .click();
  await expect(page.locator("#services")).toBeInViewport();
  const services = page.locator("#services .service button");
  for (let i = 0; i < 7; i++) {
    await services.nth(i).click();
    await expect(services.nth(i)).toHaveAttribute("aria-expanded", "true");
  }
  await services.last().click();
  await page.getByRole("link", { name: "Choose Business" }).click();
  await expect(page.locator("#contact")).toBeInViewport();
  await page.getByLabel("Your name").fill("Test visitor");
  await page.getByLabel("Business name").fill("Hyderabad Books");
  await page.getByLabel("Business category").selectOption("Other");
  await page.getByText("Online store", { exact: true }).click();
  await page.getByLabel("Project description").fill("Local pickup");
  await click(page, "WhatsApp enquiry");
  const draft = page.getByLabel("Your message");
  const review = page.getByRole("dialog");
  await expect(review).toBeVisible();
  expect(
    await review.evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1);
  for (const word of [
    "Hyderabad Books",
    "Business",
    "9,999",
    "Online store",
    "Local pickup",
  ])
    expect(await draft.inputValue()).toContain(word);
  if (owner.whatsapp) {
    const chats = page.locator("a[href^='https://wa.me/']");
    await expect(chats).toHaveCount(3);
    for (const link of await chats.all()) {
      const url = new URL((await link.getAttribute("href"))!);
      expect(url.pathname).toBe("/" + owner.whatsapp);
      expect(url.searchParams.get("text")).toContain("Hello Steeep Studio!");
    }
    await expect(
      page.getByRole("button", { name: "Open WhatsApp" }),
    ).toBeVisible();
  } else {
    await expect(page.locator("a[href*='wa.me']")).toHaveCount(0);
  }
  await page.keyboard.press("Escape");
  await page.locator("input[name=email]").fill("visitor@example.test");
  await click(page, "Email enquiry");
  await expect(page.getByRole("dialog")).toContainText("Email enquiry");
  expect(
    await review.evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1);
  if (owner.email) {
    const emailLinks = page.locator(".direct a[href^='mailto:']");
    await expect(emailLinks).toHaveCount(2);
    for (const link of await emailLinks.all()) {
      await expect(link).toHaveAttribute("href", "mailto:" + owner.email);
    }
    await expect(
      page.getByRole("button", { name: "Open email app" }),
    ).toBeVisible();
    await expect(draft).toHaveValue(/visitor@example\.test/);
  }
  await click(page, "Close");
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect(page.locator(".mast")).toBeInViewport();
});
test("café menu, reservation, gallery and WhatsApp", async ({ page }) => {
  await load(page, demoPath(projects[0]));
  await click(page, "Reserve a table");
  await page.getByLabel("Guests").selectOption("4 guests");
  await receipt(page, "Preview reservation", "4 guests");
  await click(page, "Kitchen");
  await expect(page.locator(".drink")).toHaveCount(3);
  await click(page, "Iced");
  await expect(page.locator(".drink")).toHaveCount(2);
  await click(page, "Next photo");
  await expect(page.locator(".photo-slider")).toContainText("Brown sugar");
  await click(page, "Previous photo");
  await click(page, "WhatsApp enquiry");
  await receipt(page, "Preview message", "Pet-friendly");
});
test("restaurant dinner and private event", async ({ page }) => {
  await load(page, demoPath(projects[1]));
  await click(page, "Reserve a table");
  await receipt(page, "Preview reservation");
  for (const name of ["Mains", "Starters", "Desserts", "Signatures"]) {
    await click(page, name);
    await expect(page.locator("#dishes article").first()).toBeVisible();
  }
  await click(page, "Enquire about an event");
  await page.getByLabel("Occasion").selectOption("Business dinner");
  await receipt(page, "Preview event enquiry", "Business dinner");
});
test("bakery customisation, quantity, removal and order", async ({ page }) => {
  await load(page, demoPath(projects[2]));
  await click(page, "Build your cake");
  await page.getByLabel("Cake size").selectOption("1 kg");
  await page.getByLabel("Filling").selectOption("Hazelnut");
  await click(page, "Add to bag · ₹2,863");
  await click(page, "Increase Cherry on top");
  await expect(page.getByRole("dialog")).toContainText("₹5,726");
  await click(page, "Decrease Cherry on top");
  await click(page, "Continue shopping");
  await click(page, "Cookies");
  await click(page, "Add to bag");
  await click(page, "Remove Choc chunk cookies");
  await click(page, "Order enquiry");
  await receipt(page, "Preview order", "Hazelnut");
});
test("athletics schedules, plans, trial and calculation", async ({ page }) => {
  await load(page, demoPath(projects[3]));
  await click(page, "Book a trial");
  await receipt(page, "Preview trial booking");
  await click(page, "Sun");
  await click(page, "Try Recovery");
  await receipt(page, "Preview class booking", "Recovery");
  await page.locator("#plans button").last().click();
  await receipt(page, "Preview trial booking", "Personal");
  await page.getByLabel("Height (cm)").fill("180");
  await page.getByLabel("Weight (kg)").fill("81");
  await click(page, "Calculate");
  await expect(page.locator("output")).toHaveText("BMI 25.0 kg/m²");
});
test("salon services, compare hair, book a stylist", async ({ page }) => {
  await load(page, demoPath(projects[4]));
  await page.locator("#rituals button").nth(1).click();
  await receipt(page, "Preview appointment", "Balayage");
  const slider = page.getByRole("slider");
  await slider.press("ArrowRight");
  await expect(slider).toHaveValue("46");
  await page.locator(".artists button").last().click();
  await receipt(page, "Preview appointment", "Leena Shah");
});
test("fashion wishlist, size, bag and checkout", async ({ page }) => {
  await load(page, shop);
  await click(page, "Wishlist Drift shirt");
  await click(page, "View wishlist 1");
  await page.locator("dialog article a").click();
  await expect(page).toHaveURL(/drift-shirt/);
  await expect(page.getByRole("button", { name: "Add to bag" })).toBeDisabled();
  await click(page, "M");
  await click(page, "Add to bag");
  await click(page, "Continue shopping");
  await page.locator("article a").last().click();
  await expect(page).toHaveURL(/arc-tote/);
  await click(page, "Add to bag");
  await expect(page.getByRole("dialog")).toContainText("₹12,850");
  await click(page, "Checkout preview");
  await receipt(page, "Simulate checkout", "Bone · M");
});
test("real estate search, gallery and visit", async ({ page }) => {
  await load(page, north);
  await page.getByLabel("Property type").selectOption("Villa");
  await page.getByLabel("Budget").selectOption("6");
  await expect(page.locator(".estate-list a")).toHaveCount(1);
  await page.getByLabel("Search homes").fill("Kokapet");
  await expect(page.getByText(/No homes match/)).toBeVisible();
  await click(page, "Reset");
  await page.getByLabel("Search homes").fill("Jubilee");
  await page.locator(".estate-list a").first().click();
  await expect(page).toHaveURL(/courtyard-house/);
  await click(page, "Next photo");
  await expect(page.locator(".photo-slider")).toContainText("Courtyard lounge");
  await click(page, "Request a site visit");
  await receipt(page, "Preview enquiry", "Courtyard House");
  await page.locator(".demo-bar a").last().click();
  await expect(page.locator("#contact")).toBeInViewport();
  await expect(page.getByLabel("Business category")).toHaveValue("Real estate");
  await page.getByLabel("Your name").fill("Test visitor");
  await page.getByLabel("Business name").fill("Test estates");
  await click(page, "WhatsApp enquiry");
  await expect(page.getByLabel("Your message")).toHaveValue(
    /Northline Estates/,
  );
});
test("direct links and small screen layout", async ({ page }) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 320, height: 740 });
  const urls = [
    "/",
    ...projects.map(demoPath),
    ...estates.map((p) => north + "/" + p.slug),
    ...garments.map((g) => shop + "/" + g.slug),
  ];
  for (const url of urls) {
    await test.step(url, async () => {
      await load(page, url);
      if (url !== "/") {
        await expect(page.locator(".demo-bar a").first()).toHaveAttribute(
          "href",
          "/#work",
        );
        await expect(page.locator(".demo-bar a").last()).toHaveAttribute(
          "href",
          "/?project=" + url.split("/")[2] + "#contact",
        );
      }
      await expect(page.locator("img:visible").first()).toBeVisible();
      expect(
        await page.evaluate(() =>
          Array.from(document.images).every(
            (im) => !im.complete || im.naturalWidth > 0,
          ),
        ),
      ).toBe(true);
    });
  }
  await page.locator(".demo-bar a").first().click();
  await expect(page.locator("#work")).toBeInViewport();
});

test("browse from the studio and return by keyboard", async ({ page }) => {
  await load(page, "/");
  const stage = page.locator(".stage");
  await stage.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/ember-and-oak/);
  await click(page, "Reserve a table");
  const date = page.getByLabel("Visit date");
  await date.fill("2000-01-01");
  await click(page, "Preview reservation");
  await expect(date).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("link", { name: "Steeep Studio", exact: true }).click();
  await expect(page.locator("#work")).toBeInViewport();
  await click(page, "View All Projects");
  await page.getByRole("link", { name: "View Maison Muse live demo" }).click();
  await expect(page).toHaveURL(/maison-muse/);
  await expect(page.locator("header")).toBeInViewport();
  await page.locator(".demo-bar a").last().click();
  await expect(page.getByLabel("Business category")).toHaveValue("Salon");
});
test("mobile-style swipe advances the showcase and all mockups load", async ({
  page,
}) => {
  await load(page, "/");
  const stage = page.locator(".stage");
  await expect(stage.locator("img")).toHaveCount(1);
  await stage.dispatchEvent("touchstart", {
    touches: [{ identifier: 1, clientX: 290, clientY: 600 }],
    targetTouches: [{ identifier: 1, clientX: 290, clientY: 600 }],
    changedTouches: [{ identifier: 1, clientX: 290, clientY: 600 }],
  });
  await stage.dispatchEvent("touchend", {
    changedTouches: [{ identifier: 1, clientX: 60, clientY: 600 }],
  });
  await expect(stage).toHaveAttribute("href", demoPath(projects[1]));
  for (const project of projects.slice(1)) {
    await expect(stage.locator("img").last()).toHaveAttribute(
      "src",
      "/images/" + project.cover + ".webp",
    );
    await expect
      .poll(() =>
        stage
          .locator("img")
          .last()
          .evaluate((n) => (n as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThan(0);
    await click(page, "Next project");
  }
});
test("every concept has working section links, enquiry and return navigation", async ({
  page,
}) => {
  test.setTimeout(180000);
  for (const project of projects) {
    await test.step(project.name, async () => {
      await load(page, demoPath(project));
      const anchors = page.locator('a[href^="#"]:visible');
      for (const link of await anchors.all()) {
        const hash = await link.getAttribute("href");
        await link.click();
        await expect(page.locator(hash!)).toBeInViewport();
      }
      await page.locator(".demo-bar a").last().click();
      await expect(page.getByLabel("Design reference")).toHaveValue(
        project.slug,
      );
      await expect(page.getByLabel("Business category")).toHaveValue(
        project.kind,
      );
      await expect(page.locator("#contact")).toBeInViewport();
      await page.goBack();
      await expect(page).toHaveURL(new RegExp(demoPath(project)));
      await page.locator(".demo-bar a").first().click();
      await expect(page.locator("#work")).toBeInViewport();
    });
  }
});
