import { expect, test } from '@microsoft/fast-test-harness';

test.describe('Menu Item', () => {
  test.use({
    tagName: 'fluent-menu-item',
    innerHTML: 'Menu Item',
  });

  test('should create with document.createElement()', async ({ page, fastPage }) => {
    await fastPage.setTemplate('');

    let hasError = false;

    page.on('pageerror', () => {
      hasError = true;
    });

    await page.evaluate(() => {
      document.createElement('fluent-menu-item');
    });

    expect(hasError).toBe(false);
  });

  test('should render on the page', async ({ fastPage }) => {
    const { element } = fastPage;

    await fastPage.setTemplate();

    await expect(element).toBeAttached();

    await expect(element).toContainText('Menu Item');
  });

  test("should have a default role of 'menuitem'", async ({ fastPage }) => {
    const { element } = fastPage;

    await fastPage.setTemplate();

    await expect(element).toHaveAttribute('role', 'menuitem');
  });
});
