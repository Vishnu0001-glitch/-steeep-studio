import { test, expect } from "@playwright/test";
import { projects, demoPath } from "../config/projects";
import { estates, north } from "../config/northline";
import { garments, shop } from "../config/stillform";

test("all 16 pages at the eight requested widths, with local links and image checks", async ({
  page,
}) => {
  test.setTimeout(240000);
  const failures: string[] = [];
  const routes = [
    "/",
    ...projects.map(demoPath),
    ...estates.map((p) => north + "/" + p.slug),
    ...garments.map((p) => shop + "/" + p.slug),
  ];
  page.on("pageerror", (e) => failures.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") failures.push(m.text());
  });
  page.on("response", (r) => {
    if (r.status() >= 400) failures.push(r.url());
  });
  for (const route of routes) {
    await test.step(route, async () => {
      await page.setViewportSize({ width: 320, height: 812 });
      expect((await page.goto(route))?.status()).toBe(200);
      await page.evaluate(() => document.fonts.ready);
      if (route === "/")
        await page.getByRole("button", { name: "View All Projects" }).click();
      for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
        await page.setViewportSize({ width, height: width > 1000 ? 920 : 812 });
        await page.waitForTimeout(180);
        const issues = await page.evaluate(
          async ({ width, routes }) => {
            await new Promise((r) =>
              requestAnimationFrame(() => requestAnimationFrame(r)),
            );
            const issues: string[] = [];
            if (document.documentElement.scrollWidth > width + 1)
              issues.push("overflow " + document.documentElement.scrollWidth);
            for (const el of document.querySelectorAll<HTMLElement>(
              "button,a,input,select,textarea,h1,h2,h3,.work-info,.scene-label",
            )) {
              const rect = el.getBoundingClientRect();
              if (
                !rect.width ||
                !rect.height ||
                el.closest('[aria-hidden="true"],.filters,.skip') ||
                getComputedStyle(el).visibility === "hidden"
              )
                continue;
              if (rect.right > width + 2 || rect.left < -2)
                issues.push(
                  "outside " +
                    el.tagName +
                    "." +
                    el.className +
                    " " +
                    el.textContent?.slice(0, 30),
                );
            }
            for (const a of document.links) {
              if (
                a.origin === location.origin &&
                (!routes.includes(a.pathname) ||
                  (a.pathname === location.pathname &&
                    a.hash &&
                    !document.getElementById(a.hash.slice(1))))
              )
                issues.push("broken target " + a.href);
            }
            for (const im of document.images)
              if (im.complete && !im.naturalWidth)
                issues.push("image " + im.src);
            const actions = document.querySelectorAll<HTMLElement>(
              ".hero-actions,.work-actions,.send-options,.showcase figcaption,.price-line",
            );
            for (const group of actions) {
              const nodes = Array.from(group.children)
                .map((el) => el.getBoundingClientRect())
                .filter((r) => r.width > 0);
              for (let i = 0; i < nodes.length; i++)
                for (const b of nodes.slice(i + 1)) {
                  const a = nodes[i];
                  if (
                    Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 &&
                    Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2
                  )
                    issues.push("overlap " + group.className);
                }
            }
            return issues;
          },
          { width, routes },
        );
        for (const issue of issues)
          failures.push(route + " " + width + " " + issue);
      }
    });
  }
  expect(failures).toEqual([]);
});
