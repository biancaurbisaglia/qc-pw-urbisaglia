import { test, expect } from '@playwright/test';
import { SauceLoginPage } from '../../pages/saucedemo/SauceLoginPage';
import { SauceSocialLinksPage, SocialNetwork } from '../../pages/saucedemo/SauceSocialLinksPage';

test.describe('SauceDemo - Redes sociales en footer', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new SauceLoginPage(page);
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('Verificar enlaces y apertura en nueva pestaña de X, Facebook y LinkedIn', async ({ page }) => {
    const socialLinksPage = new SauceSocialLinksPage(page);

    const socialNetworks: { network: SocialNetwork; urlPattern: RegExp }[] = [
      {
        network: 'X',
        urlPattern: /(twitter\.com|x\.com)\/.*saucelabs/i,
      },
      {
        network: 'FACEBOOK',
        urlPattern: /facebook\.com\/(saucelabs|login\/\?next=.*saucelabs)/i,
      },
      {
        network: 'LINKEDIN',
        urlPattern: /linkedin\.com\/.*sauce-labs/i,
      },
    ];

    for (const { network, urlPattern } of socialNetworks) {
      await test.step(`Validar enlace de ${network}`, async () => {
        await socialLinksPage.verifySocialLinkVisibleAndEnabled(network);

        const newTab = await socialLinksPage.openSocialLink(network);
        await expect(newTab).toHaveURL(urlPattern);
        await newTab.close();

        await expect(page).toHaveURL(/inventory\.html/);
      });
    }
  });
});