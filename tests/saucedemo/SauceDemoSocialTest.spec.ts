import { test, expect } from '@playwright/test';
import { SauceLoginPage } from '../../pages/saucedemo/SauceLoginPage';
import { SauceSocialLinksPage, SocialNetwork } from '../../pages/saucedemo/SauceSocialLinksPage';

test.describe('SauceDemo - Redes sociales en footer #social', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new SauceLoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.waitForInventoryPage();
  });

  test('Verificar enlaces y apertura en nueva pestaña de X, Facebook y LinkedIn #social #redes-sociales', async ({ page }) => {
    const socialLinksPage = new SauceSocialLinksPage(page);

    const socialNetworks: { network: SocialNetwork; urlPattern: RegExp }[] = [
      {
        network: 'x',
        urlPattern: /(twitter\.com|x\.com)\/.*saucelabs/i,
      },
      {
        network: 'facebook',
        urlPattern: /facebook\.com\/(saucelabs|login\/\?next=.*saucelabs)/i,
      },
      {
        network: 'linkedin',
        urlPattern: /linkedin\.com\/.*sauce-labs/i,
      },
    ];

    for (const { network, urlPattern } of socialNetworks) {
      await test.step(`Validar enlace de ${network}`, async () => {
        const linkLocator = socialLinksPage.page.locator(`[data-test="social-${network}"]`);
        await expect(linkLocator).toBeVisible();
        await expect(linkLocator).toBeEnabled();
        expect(await socialLinksPage.getLinkHref(network)).toBeTruthy();
        expect(await socialLinksPage.getTarget(network)).toBe('_blank');

        const newTab = await socialLinksPage.openSocialLink(network);
        await newTab.waitForLoadState('domcontentloaded');
        await expect(newTab).toHaveURL(urlPattern);
        await newTab.close();

        await expect(page).toHaveURL(/inventory\.html/);
      });
    }
  });
});