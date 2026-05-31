import { withFramework } from "#app/test-utils/preview.ts";

withFramework(import.meta.dirname, async ({ test }) => {
  test("supports structured overflow padding", async ({ page }) => {
    const wrapper = page.locator("#popover-wrapper");

    await test.expect(wrapper).toBeVisible();
    await test.expect
      .poll(() =>
        wrapper.evaluate((element) =>
          element.style.getPropertyValue("--popover-overflow-padding"),
        ),
      )
      .toBe("8px");

    await page.getByRole("button", { name: "Use structured padding" }).click();

    await test.expect
      .poll(() =>
        wrapper.evaluate((element) =>
          element.style.getPropertyValue("--popover-overflow-padding"),
        ),
      )
      .toBe("");

    await page.getByRole("combobox", { name: "Search" }).click();
    await test.expect(page.getByRole("listbox")).toBeVisible();
    await test.expect
      .poll(() => wrapper.evaluate((element) => element.style.transform))
      .toMatch(/^translate3d/);
  });
});
