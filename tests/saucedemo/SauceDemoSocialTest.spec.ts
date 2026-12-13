import { expect, test } from '../fixtures/saucedemo.fixture';
import { SauceSocialLinksPage, SocialNetwork } from '../../pages/saucedemo/SauceSocialLinksPage';

const SOCIAL_LINKS: { network: SocialNetwork; expectedHref: string; urlPattern: RegExp }[] = [
  {
    network: 'x',
    expectedHref: 'https://x.com/saucelabs',
    urlPattern: /(x\.com|twitter\.com)\/saucelabs/i,
  },
  {
    network: 'facebook',
    expectedHref: 'https://www.facebook.com/saucelabs',
    urlPattern: /facebook\.com\/saucelabs/i,
  },
  {
    network: 'linkedin',
    expectedHref: 'https://www.linkedin.com/company/sauce-labs/',
    urlPattern: /linkedin\.com\/company\/sauce-labs/i,
  },
];

test.describe('SauceDemo - Redes sociales en footer', () => {
  test('Verificar enlaces y apertura en nueva pestaña de X, Facebook y LinkedIn', async ({
    authenticatedInventoryPage,
  }) => {
    const page = authenticatedInventoryPage.page;
    const socialLinksPage = new SauceSocialLinksPage(page);

    await expect(socialLinksPage.footer).toBeVisible();

    for (const { network, expectedHref, urlPattern } of SOCIAL_LINKS) {
      await test.step(`Validar enlace de ${network.toUpperCase()}`, async () => {
        expect(await socialLinksPage.getLinkHref(network)).toBe(expectedHref);
        expect(await socialLinksPage.getTarget(network)).toBe('_blank');

        const newTab = await socialLinksPage.openSocialLink(network);
        await expect(newTab).toHaveURL(urlPattern);
        await newTab.close();

        await expect(page).toHaveURL(/inventory\.html/);
      });
    }
  });
});