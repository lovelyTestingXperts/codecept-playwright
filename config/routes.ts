export const routes = {
  home: '/',
  auth: {
    login: '/sign-in',
    signIn: '/sign-in',
    signUp: '/sign-up',
    register: '/sign-up'
  },
  stores: {
    browse: '/stores',
    storefront: (storeSlug: string) => `/store/${storeSlug}`
  },
  products: {
    details: (productSlug: string) => `/product/${productSlug}`
  },
  cart: '/cart',
  checkout: '/checkout',
  order: {
    details: (orderId: string) => `/order/${orderId}`
  },
  customer: {
    account: '/profile',
    orders: '/profile/orders',
    returns: '/profile/returns',
    returnDetails: (returnId: string) => `/profile/returns/${returnId}`
  },
  seller: {
    dashboard: (storeSlug: string = 'srank') => `/dashboard/seller/stores/${storeSlug}`,
    orders: (storeSlug: string = 'srank') => `/dashboard/seller/stores/${storeSlug}/orders`,
    returns: (storeSlug: string = 'srank') => `/dashboard/seller/stores/${storeSlug}/returns`,
    earnings: (storeSlug: string = 'srank') => `/dashboard/seller/stores/${storeSlug}/earnings`
  },
  admin: {
    dashboard: '/dashboard/admin',
    orders: '/dashboard/admin/orders',
    returns: '/dashboard/admin/returns',
    sellers: '/dashboard/admin/sellers',
    sellerProfile: (sellerId: string) => `/dashboard/admin/sellers/${sellerId}`,
    settlements: '/dashboard/admin/settlements',
    coupons: '/dashboard/admin/coupons'
  }
};

export const modules = {
  home: 'GoCart',
  stores: 'Browse stores',
  cart: 'Cart',
  checkout: 'Checkout',
  customerOrders: 'Orders',
  sellerOrders: 'Orders',
  adminDashboard: 'Admin Dashboard'
};
