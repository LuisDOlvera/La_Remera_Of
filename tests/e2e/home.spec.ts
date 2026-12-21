import { expect, test } from "@playwright/test";

test("la portada carga en español y no se indexa antes del lanzamiento", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es-MX");
  await expect(
    page.getByRole("heading", { level: 1, name: "Falta la tuya." }),
  ).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
});

test("la imagen elegida aparece sobre la playera", async ({ page }) => {
  await page.goto("/");
  const archivo = page.getByLabel("Elegir imagen");
  await archivo.setInputFiles({
    name: "notas.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("hola"),
  });
  await expect(page.getByText("no es una imagen")).toBeVisible();
  await archivo.setInputFiles("public/logo.webp");
  await expect(page.getByAltText("Tu imagen sobre una playera")).toBeVisible();
  await expect(page.getByText("Así se vería tu idea.")).toBeVisible();
});

test("la portada no se desborda a lo ancho", async ({ page }) => {
  for (const width of [320, 360, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const sobra = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(sobra, `ancho ${width}`).toBeLessThanOrEqual(0);
  }
});

test("el video se reproduce y se puede pausar", async ({ page }) => {
  await page.goto("/");
  await page.locator("video").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Pausar video" }).click();
  await expect(
    page.getByRole("button", { name: "Reproducir video" }),
  ).toBeVisible();
});

test("el video no arranca si se prefiere menos movimiento", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator("video").scrollIntoViewIfNeeded();
  await expect(
    page.getByRole("button", { name: "Reproducir video" }),
  ).toBeVisible();
  expect(
    await page.locator("video").evaluate((v: HTMLVideoElement) => v.paused),
  ).toBe(true);
});
