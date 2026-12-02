const { I } = inject();
import config from '../config/index';
import { routes } from '../config/routes';

export default {
  storeCard: (storeSlug: string) => `a[href*="/store/${storeSlug}"]`,
  categoryFilter: (category: string) =>
    `//label[contains(., "${category}")] | //span[contains(., "${category}")]`,
  maxPriceInput: 'input[name="maxPrice"]',
  ratingFilterButton: (stars: number) => `(//button[contains(., "& above")])[${stars === 4 ? 1 : 2}]`,
  sizeVariantOption: (size: string) => `(//span[contains(., "${size}")])[1]`,
  addToCartButton: '//button[contains(., "Add to cart") or contains(., "Add to Cart")]',

  async navigateToBrowseStores() {
    await I.amOnPage(routes.stores.browse);
    await I.waitForAppReady();
    await I.see('Browse stores');
    await I.waitForVisible('a[href*="/store/"]', config.timeoutsSec.default);
  },

  async openSellerStorefront(storeName: string, storeSlug: string) {
    const storeSelector = this.storeCard(storeSlug);
    await I.waitForVisible(storeSelector, config.timeoutsSec.default);
    await I.scrollTo(storeSelector);
    await I.click(storeSelector);
    await I.waitInUrl(`/store/${storeSlug}`, config.timeoutsSec.navigation);
    await I.waitForAppReady();
    await I.waitForVisible('a[href*="/product/"]', config.timeoutsSec.default);
    I.say(`Opened storefront: ${storeName} (/store/${storeSlug})`);
  },

  async applyFilters(filters: { category?: string; maxPrice?: number; minRating?: number }) {
    await I.dismissDailyModal();
    if (filters.category) {
      await I.waitForVisible(this.categoryFilter(filters.category), config.timeoutsSec.default);
      await I.click(this.categoryFilter(filters.category));
      await I.wait(1.5);
    }
    if (filters.maxPrice) {
      await I.waitForVisible(this.maxPriceInput, config.timeoutsSec.default);
      await I.fillField(this.maxPriceInput, filters.maxPrice.toString());
      await I.wait(1);
    }
    if (filters.minRating) {
      await I.waitForVisible(this.ratingFilterButton(filters.minRating), config.timeoutsSec.default);
      await I.click(this.ratingFilterButton(filters.minRating));
      await I.wait(1.5);
    }
    await I.waitForVisible('a[href*="/product/"]', config.timeoutsSec.default);
  },

  async selectProductAndVariant(
    productName: string,
    productSlug: string,
    variant: { color: string; size: string; sku: string }
  ) {
    const productLink = `a[href*="/product/${productSlug}"]`;
    const visibleCount = await I.grabNumberOfVisibleElements(productLink);
    if (visibleCount > 0) {
      await I.scrollTo(productLink);
      await I.click(productLink);
      await I.waitInUrl(`/product/${productSlug}`, config.timeoutsSec.navigation);
    } else {
      await I.amOnPage(routes.products.details(productSlug));
    }
    await I.waitForAppReady();
    await I.waitForVisible(this.addToCartButton, config.timeoutsSec.default);
    await I.see(productName);
    await I.see(variant.sku);

    // Select size variant to resolve exact SKU price and stock
    const sizeLocator = this.sizeVariantOption(variant.size);
    const sizeCount = await I.grabNumberOfVisibleElements(sizeLocator);
    if (sizeCount > 0) {
      await I.click(sizeLocator);
      await I.wait(1);
    }
    await I.seeElement(this.addToCartButton);
  },

  async addProductToCart() {
    await I.dismissDailyModal();
    await I.waitForVisible(this.addToCartButton, config.timeoutsSec.default);
    await I.click(this.addToCartButton);
    await I.wait(2);
  }
};
