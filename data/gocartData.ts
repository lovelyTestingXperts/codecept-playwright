import config from '../config/index';
import { stripeTestCard } from '../config/constants';

export interface ProductItem {
  sellerName: string;
  storeSlug: string;
  name: string;
  productSlug: string;
  category: string;
  unitPrice: number;
  variant: {
    color: string;
    size: string;
    sku: string;
  };
  quantity: number;
  updatedQuantity?: number;
}

export interface Address {
  fullName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  country: string;
}

export interface CouponDetails {
  code: string;
  discountPercent: number;
}

export interface TrackingDetails {
  carrier: string;
  trackingNumber: string;
  notes: string;
}

export interface ReturnDetails {
  resolution: 'Refund' | 'Exchange';
  reason: string;
  notes: string;
}

export interface GoCartWorkflowData {
  customer: {
    email: string;
    password: string;
    name: string;
  };
  sellerA: {
    name: string;
    storeSlug: string;
    sellerId: string;
    email: string;
    password: string;
    product: ProductItem;
  };
  sellerB: {
    name: string;
    storeSlug: string;
    unownedStoreSlug: string;
    email: string;
    password: string;
    product: ProductItem;
  };
  filters: {
    category: string;
    maxPrice: number;
    minRating: number;
  };
  deliveryAddress: Address;
  coupon: CouponDetails;
  payment: {
    cardNumber: string;
    expiry: string;
    cvc: string;
    zip: string;
  };
  tracking: TrackingDetails;
  returnRequest: ReturnDetails;
}

export function generateGoCartData(): GoCartWorkflowData {
  return {
    customer: {
      email: config.customer.email,
      password: config.customer.password,
      name: 'Rakib Hasan'
    },
    sellerA: {
      name: config.sellerA.storeName,
      storeSlug: config.sellerA.storeSlug,
      sellerId: config.sellerA.sellerId,
      email: config.sellerA.email,
      password: config.sellerA.password,
      product: {
        sellerName: config.sellerA.storeName,
        storeSlug: config.sellerA.storeSlug,
        name: 'Keychron Q1 Pro Wireless Mechanical Keyboard',
        productSlug: 'keychron-q1-pro-wireless-mechanical-keyboard',
        category: 'Electronics & Gadgets',
        unitPrice: 165.17,
        variant: {
          color: 'Carbon Black',
          size: 'Red Linear Switch',
          sku: 'KEYCHRON-V1'
        },
        quantity: 1,
        updatedQuantity: 2
      }
    },
    sellerB: {
      name: config.sellerB.storeName,
      storeSlug: config.sellerB.storeSlug,
      unownedStoreSlug: config.sellerB.unownedStoreSlug,
      email: config.sellerB.email,
      password: config.sellerB.password,
      product: {
        sellerName: config.sellerB.storeName,
        storeSlug: config.sellerB.storeSlug,
        name: 'BROWSEROS-CRUD-1003B-Item',
        productSlug: 'browseros-crud-1003b-item',
        category: 'BROWSEROS-CRUD-1003B-Cat-Edited',
        unitPrice: 35.0,
        variant: {
          color: 'Standard Edition',
          size: 'Standard',
          sku: 'CRUD-1003B-LAW-V1'
        },
        quantity: 1
      }
    },
    filters: {
      category: 'Electronics & Gadgets',
      maxPrice: 200,
      minRating: 4
    },
    deliveryAddress: {
      fullName: 'Rakib Hasan',
      street: 'D and S Trailer Ranch Rd, Gallup, NM 87301, USA',
      city: 'dhaka',
      state: 'NM',
      zipCode: '1219',
      phone: '+8801760169982',
      country: 'Bangladesh'
    },
    coupon: {
      code: 'WELCOME',
      discountPercent: 40
    },
    payment: {
      cardNumber: config.stripe.cardNumber || stripeTestCard.number,
      expiry: config.stripe.expiry || stripeTestCard.expiry,
      cvc: config.stripe.cvc || stripeTestCard.cvc,
      zip: config.stripe.zip || stripeTestCard.zip
    },
    tracking: {
      carrier: 'Srank Bangladesh Delivery',
      trackingNumber: 'Standard carrier',
      notes: 'Package handed off to logistics hub and delivered with receipt confirmation.'
    },
    returnRequest: {
      resolution: 'Refund',
      reason: 'Wrong item received',
      notes: 'Requesting partial refund for Seller A item only. Keyboard switch variant differs from expected.'
    }
  };
}

export const gocartRecordSets: GoCartWorkflowData[] = [
  generateGoCartData()
];
