import { test, expect } from "@playwright/test";
import { projects, demoPath } from "@/config/projects";
import { pricing } from "@/config/studio";
import { title, description } from "@/config/site";

test.beforeEach(async ({ page }) => {
  await page.goto("/?source=local");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Websites that turn visitors into customers.",
  );
});

test("studio metadata, available links, navigation, pricing and all FAQ rows", async ({
  page,
  isMobile,
}) => {
  test.setTimeout(120000);
  await expect(page).toHaveTitle(title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    description,
  );
  const schema = JSON.parse(
    await page.locator('script[type="application/ld+json"]').innerText(),
  );
  expect(schema.name).toBe("Steeep Studio");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    new URL(schema.url).origin,
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    schema.url + "share.jpg",
  );
  for (const asset of [
    "/robots.txt",
    "/sitemap.xml",
    "/share.jpg",
    "/icon.svg",
  ]) {
    const response = await page.request.get(asset);
    expect(response.ok()).toBe(true);
    if (asset.endsWith(".xml"))
      expect(await response.text()).toContain(schema.url);
  }
  const links = page.locator(
    "footer nav a, .hero-actions a,.mast > .pill,#about .text-link,footer .signature",
  );
  for (const a of await links.all()) {
    const target = await a.getAttribute("href");
    await a.click();
    await expect(page.locator(target!)).toBeInViewport();
    if (target?.startsWith("#services-"))
      await expect(page.locator(target + " button")).toHaveAttribute(
        "aria-expanded",
        "true",
      );
  }
  for (const label of ["Work", "Services", "Pricing", "About"]) {
    if (isMobile)
      await page.getByRole("button", { name: "Open navigation" }).click();
    await page
      .locator(".mast")
      .getByRole("link", { name: label, exact: true })
      .click();
    await expect(page.locator("#" + label.toLowerCase())).toBeInViewport();
  }
  for (const p of pricing) {
    await page.getByRole("link", { name: "Choose " + p.name }).click();
    await expect(page.getByLabel("Estimated budget")).toHaveValue(p.name);
    await expect(page.locator("#contact")).toBeInViewport();
  }
  const buttons = page.locator("#faq button");
  await expect(buttons).toHaveCount(12);
  for (const b of await buttons.all()) {
    await b.click();
    await expect(b).toHaveAttribute("aria-expanded", "true");
    await expect(
      page.locator("#" + (await b.getAttribute("aria-controls"))),
    ).toHaveAttribute("aria-hidden", "false");
  }
  await buttons.last().click();
  await expect(buttons.last()).toHaveAttribute("aria-expanded", "false");
});
test("every preview switches device, opens the right demo and selects the reference", async ({
  page,
  isMobile,
}) => {
  test.setTimeout(100000);
  const stage = page.locator(".stage");
  await stage.press("ArrowRight");
  await expect(stage).toHaveAttribute("href", demoPath(projects[1]));
  await stage.press("ArrowLeft");
  await expect(stage).toHaveAttribute("href", demoPath(projects[0]));
  if (!isMobile) {
    await page
      .getByRole("button", { name: "Pause scroll transitions" })
      .click();
    await page
      .getByRole("button", { name: "Resume scroll transitions" })
      .click();
  }
  await page.getByRole("button", { name: "View All Projects" }).click();
  for (const [i, p] of projects.entries()) {
    const project = page.locator(".project").nth(i);
    await project.getByRole("button", { name: "Preview " + p.name }).click();
    const modal = page.getByRole("dialog");
    for (const device of ["Mobile", "Desktop"]) {
      await modal.getByRole("button", { name: device }).click();
      const image = modal.locator("img");
      await expect(image).toHaveAttribute(
        "alt",
        p.name + " on " + device.toLowerCase(),
      );
      await expect
        .poll(() =>
          image.evaluate((el) => (el as HTMLImageElement).naturalWidth),
        )
        .toBeGreaterThan(0);
    }
    await expect(modal.getByRole("link")).toHaveAttribute("href", demoPath(p));
    await page.keyboard.press("Escape");
    await project.getByText("Get a Similar Website").click();
    await expect(page.locator("#contact")).toBeInViewport();
    await expect(page.getByLabel("Design reference")).toHaveValue(p.slug);
    await expect(page.getByLabel("Business category")).toHaveValue(p.kind);
    await page.getByRole("button", { name: "Remove", exact: true }).click();
    await expect(page.getByLabel("Business category")).toHaveValue("");
  }
  await page.getByRole("button", { name: "Show Less" }).click();
  await expect(page.locator(".project")).toHaveCount(4);
});
test("reference, history, manual inputs, validation and removal after refresh", async ({
  page,
}) => {
  const project = page.getByLabel("Design reference");
  const category = page.getByLabel("Business category");
  await page.getByRole("link", { name: "Choose Premium" }).click();
  await expect(page.locator("#contact")).toBeInViewport();
  await page.getByRole("button", { name: "WhatsApp enquiry" }).click();
  await expect(page.getByLabel("Your name")).toBeFocused();
  await page.getByLabel("Your name").fill("Visitor");
  await page.getByLabel("Business name").fill("Bakery");
  await project.selectOption(projects[1].slug);
  await expect(category).toHaveValue("Restaurant");
  await page.goBack();
  await expect(project).toHaveValue("");
  await expect(category).toHaveValue("");
  await page.goForward();
  await expect(project).toHaveValue(projects[1].slug);
  await category.selectOption("Bakery");
  await page.getByLabel("Project description").fill("Mobile catalogue");
  await page.getByText("Online store", { exact: true }).click();
  await page.getByRole("button", { name: "Remove", exact: true }).click();
  await expect(page).toHaveURL(/\/\?source=local#contact$/);
  await expect(project).toHaveValue("");
  await expect(category).toHaveValue("Bakery");
  await expect(page.getByLabel("Estimated budget")).toHaveValue("Premium");
  await page.getByLabel("Phone number").fill("invalid");
  await page.getByRole("button", { name: "WhatsApp enquiry" }).click();
  await expect(page.locator(".field-error")).toContainText("phone");
  await page.getByLabel("Phone number").fill("");
  await page.getByRole("button", { name: "WhatsApp enquiry" }).click();
  const draft = await page.getByLabel("Your message").inputValue();
  for (const term of [
    "Visitor",
    "Bakery",
    "Mobile catalogue",
    "Online store",
    "Design Reference — No preference",
  ])
    expect(draft).toContain(term);
  await page.keyboard.press("Escape");
  await page.reload();
  await expect(project).toHaveValue("");
  await expect(category).toHaveValue("");
  await page.goto("/?project=maison-muse&source=demo#contact");
  await expect(category).toHaveValue("Salon");
  await page.getByRole("button", { name: "Remove", exact: true }).click();
  await expect(page).toHaveURL(/\/\?source=demo#contact$/);
  await page.reload();
  await expect(project).toHaveValue("");
  await expect(category).toHaveValue("");
});
