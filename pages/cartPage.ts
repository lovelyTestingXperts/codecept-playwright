const { I } = inject();
import config from '../config/index';
import { routes } from '../config/routes';

export interface CartLiveSummary {
  subtotal: number;
  shipping: number;
  taxes: number;
  total: number;
  itemCount: number;
}

export default {
  trashIconDesktop: '//div[contains(@class, "sm:flex")]//span[.//*[contains(@class, "lucide-trash")]]',
  plusButtonForProduct: (productName: string) =>
    `//a[contains(., "${productName}")]/ancestor::div[contains(@class, "relative")][1]//div[contains(@class, "cursor-pointer")][.//*[contains(@class, "lucide-plus")]]`,
  qtyInputForProduct: (productName: string) =>
    `//a[contains(., "${productName}")]/ancestor::div[contains(@class, "relative")][1]//input[@type="text"]`,
  checkoutButton: '//button[contains(., "Checkout")]',

  async openCart() {
    await I.amOnPage(routes.cart);
    await I.waitForAppReady();
  },

  async clearCartIfNotEmpty() {
    await this.openCart();
    for (let attempt = 0; attempt < 15; attempt++) {
      const count = await I.grabNumberOfVisibleElements(this.trashIconDesktop);
      if (count === 0) break;
      await I.click(`(${this.trashIconDesktop})[1]`);
      await I.wait(1.2);
    }
    I.say('Ensured shopping cart starts in a clean empty state.');
  },

  async verifyMultiVendorItems(productAName: string, productBName: string) {
    await I.waitForVisible(`//a[contains(., "${productAName}")]`, config.timeoutsSec.default);
    await I.waitForVisible(`//a[contains(., "${productBName}")]`, config.timeoutsSec.default);
    await I.see(productAName);
    await I.see(productBName);
  },

  async increaseQuantity(productName: string, targetQuantity: number = 2) {
    const qtyLocator = this.qtyInputForProduct(productName);
    const plusLocator = this.plusButtonForProduct(productName);

    await I.waitForVisible(qtyLocator, config.timeoutsSec.default);
    let currentQty = Number(await I.grabValueFrom(qtyLocator));

    while (currentQty < targetQuantity) {
      await I.click(plusLocator);
      await I.wait(1.5);
      currentQty = Number(await I.grabValueFrom(qtyLocator));
    }

    if (currentQty !== targetQuantity) {
      throw new Error(`Expected quantity ${targetQuantity} for "${productName}", got ${currentQty}`);
    }
    I.say(`Updated quantity of "${productName}" to ${currentQty} and triggered subtotal recalculation.`);
  },

  async validateCartCalculations(productAName: string, productBName: string): Promise<CartLiveSummary> {
    await I.wait(1);
    const breakdown = await I.executeScript((args: { prodA: string; prodB: string }) => {
      const text = document.body.innerText;
      const parseMoney = (label: string): number => {
        const regex = new RegExp(`(?:^|\\n)\\s*${label}\\b[\\s\\n:]*[+-]?\\$?([0-9,]+\\.\\d{2})`, 'i');
        const m = text.match(regex);
        return m ? parseFloat(m[1].replace(/,/g, '')) : 0;
      };

      const getLineAmount = (name: string): { unit: number; qty: number; lineTotal: number } => {
        const link = Array.from(document.querySelectorAll('a')).find(a => a.innerText.includes(name));
        let card: Element | null = link || null;
        for (let i = 0; i < 4 && card?.parentElement; i++) card = card.parentElement;
        const cardText = (card as HTMLElement)?.innerText || '';
        const m = cardText.match(/\$([0-9,]+\.\d{2})\s*x\s*(\d+)\s*=\s*\$([0-9,]+\.\d{2})/);
        if (!m) return { unit: 0, qty: 0, lineTotal: 0 };
        return {
          unit: parseFloat(m[1].replace(/,/g, '')),
          qty: parseInt(m[2], 10),
          lineTotal: parseFloat(m[3].replace(/,/g, ''))
        };
      };

      return {
        sellerALine: getLineAmount(args.prodA),
        sellerBLine: getLineAmount(args.prodB),
        subtotal: parseMoney('Subtotal'),
        shipping: parseMoney('Shipping Fees'),
        taxes: parseMoney('Taxes'),
        total: parseMoney('Total')
      };
    }, { prodA: productAName, prodB: productBName });

    const round2 = (n: number) => Math.round(n * 100) / 100;
    const expectedLineA = round2(breakdown.sellerALine.unit * breakdown.sellerALine.qty);
    const expectedLineB = round2(breakdown.sellerBLine.unit * breakdown.sellerBLine.qty);

    if (Math.abs(expectedLineA - breakdown.sellerALine.lineTotal) > 0.02) {
      throw new Error(
        `Seller A line calculation mismatch: ${breakdown.sellerALine.unit} x ${breakdown.sellerALine.qty} != ${breakdown.sellerALine.lineTotal}`
      );
    }
    if (Math.abs(expectedLineB - breakdown.sellerBLine.lineTotal) > 0.02) {
      throw new Error(
        `Seller B line calculation mismatch: ${breakdown.sellerBLine.unit} x ${breakdown.sellerBLine.qty} != ${breakdown.sellerBLine.lineTotal}`
      );
    }

    const expectedSubtotal = round2(breakdown.sellerALine.lineTotal + breakdown.sellerBLine.lineTotal);
    if (Math.abs(expectedSubtotal - breakdown.subtotal) > 0.02) {
      throw new Error(
        `Cart subtotal mismatch: Seller A ($${breakdown.sellerALine.lineTotal}) + Seller B ($${breakdown.sellerBLine.lineTotal}) != Subtotal ($${breakdown.subtotal})`
      );
    }

    const expectedTotal = round2(breakdown.subtotal + breakdown.shipping + breakdown.taxes);
    if (Math.abs(expectedTotal - breakdown.total) > 0.02) {
      throw new Error(
        `Cart total mismatch: Subtotal ($${breakdown.subtotal}) + Shipping ($${breakdown.shipping}) + Taxes ($${breakdown.taxes}) != Total ($${breakdown.total})`
      );
    }

    I.say(
      `Verified live multi-vendor cart math -> Seller A ($${breakdown.sellerALine.unit.toFixed(2)} x ${breakdown.sellerALine.qty} = $${breakdown.sellerALine.lineTotal.toFixed(2)}) + Seller B ($${breakdown.sellerBLine.unit.toFixed(2)} x ${breakdown.sellerBLine.qty} = $${breakdown.sellerBLine.lineTotal.toFixed(2)}) = Subtotal $${breakdown.subtotal.toFixed(2)} | Shipping +$${breakdown.shipping.toFixed(2)} | Taxes +$${breakdown.taxes.toFixed(2)} | Final Total $${breakdown.total.toFixed(2)}`
    );

    return {
      subtotal: breakdown.subtotal,
      shipping: breakdown.shipping,
      taxes: breakdown.taxes,
      total: breakdown.total,
      itemCount: breakdown.sellerALine.qty + breakdown.sellerBLine.qty
    };
  }
};
