import { Page, Locator } from '@playwright/test';

export type SocialNetwork = 'x' | 'facebook' | 'linkedin';

export class SauceSocialLinksPage {
  readonly page: Page;
  readonly footer: Locator;
  readonly xLink: Locator;
  readonly facebookLink: Locator;
  readonly linkedinLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.footer = page.locator('[data-test="footer"]');
    this.xLink = page.locator('[data-test="social-x"]');
    this.facebookLink = page.locator('[data-test="social-facebook"]');
    this.linkedinLink = page.locator('[data-test="social-linkedin"]');
  }

  private getLinkLocator(network: SocialNetwork): Locator {
    switch (network) {
      case 'x':
        return this.xLink;
      case 'facebook':
        return this.facebookLink;
      case 'linkedin':
        return this.linkedinLink;
    }
  }

  async getLinkHref(network: SocialNetwork): Promise<string | null> {
    return await this.getLinkLocator(network).getAttribute('href');
  }

  async getTarget(network: SocialNetwork): Promise<string | null> {
    return await this.getLinkLocator(network).getAttribute('target');
  }

  async openSocialLink(network: SocialNetwork): Promise<Page> {
    const link = this.getLinkLocator(network);
    const popupPromise = this.page.waitForEvent('popup');
    await link.click();
    const newTab = await popupPromise;
    return newTab;
  }
}