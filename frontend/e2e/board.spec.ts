import { expect, test, type Page } from "@playwright/test";

async function openBoard(page: Page) {
  await page.goto("/");
  await expect(page.getByTestId("board")).toBeVisible();
  await expect(page.getByTestId("column-title-col-backlog")).toBeVisible();
}

test.describe("Kanban board", () => {
  test("loads with five columns and dummy cards", async ({ page }) => {
    await openBoard(page);

    await expect(page.getByRole("heading", { name: "Kanban" })).toBeVisible();

    await expect(page.getByTestId("column-col-backlog")).toBeVisible();
    await expect(page.getByTestId("column-col-ready")).toBeVisible();
    await expect(page.getByTestId("column-col-progress")).toBeVisible();
    await expect(page.getByTestId("column-col-review")).toBeVisible();
    await expect(page.getByTestId("column-col-done")).toBeVisible();

    await expect(page.getByTestId("column-title-col-backlog")).toHaveText(
      "Backlog",
    );
    await expect(page.getByTestId("column-title-col-ready")).toHaveText(
      "Ready",
    );
    await expect(page.getByTestId("column-title-col-progress")).toHaveText(
      "In Progress",
    );
    await expect(page.getByTestId("column-title-col-review")).toHaveText(
      "Review",
    );
    await expect(page.getByTestId("column-title-col-done")).toHaveText("Done");

    await expect(page.getByTestId("card-card-1")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Define MVP scope" }),
    ).toBeVisible();
  });

  test("renames a column", async ({ page }) => {
    await openBoard(page);

    await page.getByTestId("column-title-col-backlog").click();
    const input = page.getByTestId("column-title-input-col-backlog");
    await expect(input).toBeVisible();
    await input.fill("Ideas");
    await input.press("Enter");

    await expect(page.getByTestId("column-title-col-backlog")).toHaveText(
      "Ideas",
    );
  });

  test("adds a card to a column", async ({ page }) => {
    await openBoard(page);

    await page.getByTestId("add-card-open-col-ready").click();
    await expect(page.getByTestId("add-card-title-col-ready")).toBeVisible();
    await page.getByTestId("add-card-title-col-ready").fill("Ship docs");
    await page
      .getByTestId("add-card-details-col-ready")
      .fill("Write a short README");
    await page.getByTestId("add-card-submit-col-ready").click();

    await expect(page.getByText("Ship docs")).toBeVisible();
    await expect(page.getByText("Write a short README")).toBeVisible();
  });

  test("deletes a card", async ({ page }) => {
    await openBoard(page);

    const card = page.getByTestId("card-card-7");
    await expect(card).toBeVisible();
    await page.getByTestId("delete-card-7").click();
    await expect(card).toHaveCount(0);
  });

  test("drags a card to another column", async ({ page }) => {
    await openBoard(page);

    const handle = page.getByTestId("drag-card-1");
    const target = page.getByTestId("column-drop-col-done");

    await expect(handle).toBeVisible();
    const handleBox = await handle.boundingBox();
    const targetBox = await target.boundingBox();
    if (!handleBox || !targetBox) {
      throw new Error("Missing drag coordinates");
    }

    await page.mouse.move(
      handleBox.x + handleBox.width / 2,
      handleBox.y + handleBox.height / 2,
    );
    await page.mouse.down();
    await page.mouse.move(
      targetBox.x + targetBox.width / 2,
      targetBox.y + Math.min(40, targetBox.height / 2),
      { steps: 20 },
    );
    await page.mouse.up();

    await expect(
      page.getByTestId("column-col-done").getByTestId("card-card-1"),
    ).toBeVisible();
    await expect(
      page.getByTestId("column-col-backlog").getByTestId("card-card-1"),
    ).toHaveCount(0);
  });
});
