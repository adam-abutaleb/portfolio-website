import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { content } from "@/content";

const sectionHeadings = [
  "Story",
  "Projects",
  "Experience",
  "Education",
  "Skills",
  "Connect",
];

function slider(page: Page) {
  return page.getByRole("slider", { name: "Depth" });
}

test.describe("landing", () => {
  test("shows the name and the four choices", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: content.site.name }),
    ).toBeVisible();

    const choices = page.getByRole("navigation", { name: "Primary choices" });
    await expect(choices.getByRole("link")).toHaveCount(4);

    await expect(
      choices.getByRole("link", { name: /^Continue on the site/ }),
    ).toHaveAttribute("href", "/home");
    await expect(
      choices.getByRole("link", { name: /^Resume/ }),
    ).toHaveAttribute("href", content.site.resumePath);

    const external = [
      { name: /^GitHub/, href: content.site.github },
      { name: /^LinkedIn/, href: content.site.linkedin },
      { name: /^Resume/, href: content.site.resumePath },
    ];
    for (const { name, href } of external) {
      const link = choices.getByRole("link", { name });
      await expect(link).toHaveAttribute("href", href);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
    }
    await expect(
      choices.getByRole("link", { name: /^Resume/ }),
    ).not.toHaveAttribute("download", /.*/);
  });

  test("Continue lands on /home with all six sections", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /^Continue on the site/ }).click();
    await expect(page).toHaveURL(/\/home$/);
    const headings = page.getByRole("main").getByRole("heading", { level: 2 });
    await expect(headings).toHaveText(sectionHeadings);
  });
});

test("resume.pdf is served as a PDF", async ({ request }) => {
  const response = await request.get("/resume.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
});

test.describe("keyboard", () => {
  test("the skip link is the first tab stop and moves focus to main", async ({
    page,
  }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
    await expect(page.locator("main")).toBeFocused();
  });

  test("the depth slider responds to the keyboard and persists", async ({
    page,
  }) => {
    await page.goto("/");
    const control = slider(page);
    await control.focus();

    await control.press("Home");
    await expect(control).toHaveAttribute("aria-valuenow", "0");
    await control.press("ArrowRight");
    await expect(control).toHaveAttribute("aria-valuenow", "1");
    await control.press("End");
    await expect(control).toHaveAttribute("aria-valuenow", "4");
    await control.press("Home");
    await control.press("ArrowRight");
    await control.press("ArrowRight");
    await expect(control).toHaveAttribute("aria-valuenow", "2");
    await expect(page.locator("html")).toHaveAttribute("data-depth", "2");

    await page.reload();
    await expect(slider(page)).toHaveAttribute("aria-valuenow", "2");
    await expect(page.locator("html")).toHaveAttribute("data-depth", "2");
  });
});

for (const path of ["/", "/home"]) {
  for (const depth of [0, 4]) {
    test(`axe: no violations on ${path} at depth ${depth}`, async ({
      page,
    }) => {
      await page.addInitScript((value) => {
        window.localStorage.setItem("depth", String(value));
      }, depth);
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute(
        "data-depth",
        String(depth),
      );
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }
}

test.describe("narrow viewport", () => {
  test.use({ viewport: { width: 375, height: 667 } });

  for (const path of ["/", "/home"]) {
    test(`no horizontal scroll on ${path} at 375px`, async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

test.describe("depth slider overlay", () => {
  for (const viewport of [
    { width: 375, height: 667 },
    { width: 1280, height: 800 },
  ]) {
    test(`keyboard focus is never hidden under the slider at ${viewport.width}px`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await page.goto("/home");
      const hidden: string[] = [];
      for (let i = 0; i < 80; i += 1) {
        await page.keyboard.press("Tab");
        const result = await page.evaluate(() => {
          const el = document.activeElement;
          const pill = document
            .querySelector('[role="slider"]')
            ?.parentElement?.getBoundingClientRect();
          if (!el || el === document.body || !pill) return null;
          if (el.closest("[data-no-ripple]")) return null;
          const r = el.getBoundingClientRect();
          const overlaps =
            r.width > 0 &&
            r.left < pill.right &&
            r.right > pill.left &&
            r.top < pill.bottom &&
            r.bottom > pill.top;
          return overlaps
            ? `${el.tagName} ${(el.textContent ?? "").trim().slice(0, 30)}`
            : null;
        });
        if (result) hidden.push(result);
      }
      expect(hidden).toEqual([]);
    });
  }
});

test.describe("redesign", () => {
  test("/home lists the four projects in content order", async ({ page }) => {
    await page.goto("/home");
    const rows = page
      .getByRole("region", { name: "Projects" })
      .getByRole("article");
    await expect(rows).toHaveCount(4);
    const titles = await rows
      .getByRole("heading", { level: 3 })
      .allTextContents();
    expect(titles.map((title) => title.replace("↗", "").trim())).toEqual(
      content.projects.map((project) => project.title),
    );
  });

  test("the D shortcut changes the depth and Shift+D reverses it", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem("depth", "0");
    });
    await page.goto("/home");
    const root = page.locator("html");
    await expect(root).toHaveAttribute("data-depth", "0");

    await page.keyboard.press("d");
    await expect(root).toHaveAttribute("data-depth", "1");
    await page.keyboard.press("d");
    await expect(root).toHaveAttribute("data-depth", "2");
    await page.keyboard.press("Shift+D");
    await expect(root).toHaveAttribute("data-depth", "1");
    await expect(slider(page)).toHaveAttribute("aria-valuenow", "1");
  });
});
