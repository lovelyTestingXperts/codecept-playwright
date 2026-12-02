import config from '../config/index';
import { generateGoCartData } from '../data/gocartData';
import { returnStatuses } from '../config/constants';

Feature('GoCart Multi-Vendor E-Commerce Platform - End-to-End Workflow [40 Steps]');

Scenario(
  'Execute complete 40-step multi-vendor lifecycle: discovery, cart calculations, checkout, seller fulfillment, customer return & admin reconciliation',
  async ({
    I,
    homePage,
    authPage,
    storefrontPage,
    cartPage,
    checkoutPage,
    sellerOrderPage,
    customerOrderPage,
    adminDashboardPage
  }) => {
    const data = generateGoCartData();

    // =========================================================================
    // PHASE 1: Customer authentication and product discovery (Steps 1–8)
    // =========================================================================
    I.say('--- PHASE 1: Customer authentication and product discovery ---');

    // Step 1: Navigate to the GoCart application
    I.say('Step 1: Navigate to the GoCart application');
    await homePage.navigateToHome();

    // Step 2: Verify homepage elements, categories and navigation
    I.say('Step 2: Verify homepage elements, categories and navigation');
    await homePage.verifyHomepageElements();

    // Step 3: Navigate to Sign In
    I.say('Step 3: Navigate to Sign In');
    await authPage.navigateToSignIn();

    // Step 4: Login using customer credentials
    I.say('Step 4: Login using customer credentials');
    await authPage.login(data.customer.email, data.customer.password, 'Customer');
    await authPage.verifyCustomerAuthenticated();

    // Ensure shared demo customer cart starts empty for deterministic calculations
    await cartPage.clearCartIfNotEmpty();

    // Step 5: Navigate to Browse Stores
    I.say('Step 5: Navigate to Browse Stores');
    await storefrontPage.navigateToBrowseStores();

    // Step 6: Open Seller A's storefront
    I.say("Step 6: Open Seller A's storefront");
    await storefrontPage.openSellerStorefront(data.sellerA.name, data.sellerA.storeSlug);

    // Step 7: Apply category, price and rating filters
    I.say('Step 7: Apply category, price and rating filters');
    await storefrontPage.applyFilters({
      category: data.filters.category,
      maxPrice: data.filters.maxPrice,
      minRating: data.filters.minRating
    });

    // Step 8: Open a product and select a size or colour variant
    I.say('Step 8: Open a product and select a size or colour variant');
    await storefrontPage.selectProductAndVariant(
      data.sellerA.product.name,
      data.sellerA.product.productSlug,
      data.sellerA.product.variant
    );

    // =========================================================================
    // PHASE 2: Multi-vendor shopping cart (Steps 9–15)
    // =========================================================================
    I.say('--- PHASE 2: Multi-vendor shopping cart ---');

    // Step 9: Add the selected product from Seller A to the cart
    I.say("Step 9: Add the selected product from Seller A to the cart");
    await storefrontPage.addProductToCart();

    // Step 10: Navigate to Seller B's storefront
    I.say("Step 10: Navigate to Seller B's storefront");
    await storefrontPage.navigateToBrowseStores();
    await storefrontPage.openSellerStorefront(data.sellerB.name, data.sellerB.storeSlug);

    // Step 11: Select another product with a different variant
    I.say("Step 11: Select another product with a different variant");
    await storefrontPage.selectProductAndVariant(
      data.sellerB.product.name,
      data.sellerB.product.productSlug,
      data.sellerB.product.variant
    );

    // Step 12: Add Seller B's product to the cart
    I.say("Step 12: Add Seller B's product to the cart");
    await storefrontPage.addProductToCart();

    // Step 13: Open the shopping cart
    I.say('Step 13: Open the shopping cart');
    await cartPage.openCart();
    await cartPage.verifyMultiVendorItems(data.sellerA.product.name, data.sellerB.product.name);

    // Step 14: Increase quantity of Seller A's product
    I.say("Step 14: Increase quantity of Seller A's product");
    await cartPage.increaseQuantity(
      data.sellerA.product.name,
      data.sellerA.product.updatedQuantity || 2
    );

    // Step 15: Verify cart total, seller-specific grouping, fees and shipping breakdown
    I.say('Step 15: Verify cart total, seller-specific grouping, fees and shipping breakdown');
    await cartPage.validateCartCalculations(data.sellerA.product.name, data.sellerB.product.name);

    // =========================================================================
    // PHASE 3: Checkout and external payment integration (Steps 16–24)
    // =========================================================================
    I.say('--- PHASE 3: Checkout and external payment integration ---');

    // Step 16: Proceed to checkout
    I.say('Step 16: Proceed to checkout');
    await checkoutPage.proceedToCheckout();

    // Step 17: Select or add a delivery address
    I.say('Step 17: Select or add a delivery address');
    await checkoutPage.selectOrAddDeliveryAddress(data.deliveryAddress);

    // Step 18: Verify shipping options and charges
    I.say('Step 18: Verify shipping options and charges');
    await checkoutPage.verifyShippingOptions();

    // Step 19: Apply an available coupon or loyalty discount & place order
    I.say('Step 19: Apply an available coupon or loyalty discount');
    const placedOrder = await checkoutPage.applyCouponOrLoyaltyDiscount(data.coupon.code);

    // Step 20: Select Stripe as the payment method
    I.say('Step 20: Select Stripe as the payment method');
    await checkoutPage.selectStripePayment();

    // Step 21: Verify payment amount and currency
    I.say('Step 21: Verify payment amount and currency');
    await checkoutPage.verifyPaymentAmountAndCurrency(placedOrder.totalAmount, 'USD');

    // Step 22: Enter Stripe test card details
    I.say('Step 22: Enter Stripe test card details');
    await checkoutPage.enterStripeCardDetails(data.payment);

    // Step 23: Complete the payment
    I.say('Step 23: Complete the payment');
    await checkoutPage.completePayment();

    // Step 24: Verify order confirmation and payment status
    I.say('Step 24: Verify order confirmation and payment status');
    await checkoutPage.verifyOrderConfirmation();

    // =========================================================================
    // PHASE 4: Seller-side order fulfilment (Steps 25–31)
    // =========================================================================
    I.say('--- PHASE 4: Seller-side order fulfilment ---');

    // Step 25: Logout from customer account
    I.say('Step 25: Logout from customer account');
    await authPage.logout();

    // Step 26: Login using Seller A credentials
    I.say('Step 26: Login using Seller A credentials');
    await authPage.login(data.sellerA.email, data.sellerA.password, 'Seller');
    await sellerOrderPage.navigateToSellerDashboard(data.sellerA.storeSlug);

    // Step 27: Navigate to seller order management
    I.say('Step 27: Navigate to seller order management');
    await sellerOrderPage.navigateToSellerOrders(data.sellerA.storeSlug);
    await sellerOrderPage.verifySellerOrderVisible(placedOrder.orderCode);

    // Step 28: Open the newly generated order
    I.say('Step 28: Open the newly generated order');
    await sellerOrderPage.openOrder(
      placedOrder.orderCode,
      data.sellerA.product.name,
      data.sellerB.product.name
    );

    // Step 29: Update order status to Processing
    I.say('Step 29: Update order status to Processing');
    await sellerOrderPage.updateStatusToProcessing();

    // Step 30 & 31: Add shipping/handoff details, mark Shipped/Handed off, & cross-role validation
    I.say('Step 30-31: Hand off package for shipment and verify cross-role store isolation');
    await sellerOrderPage.markOrderAsHandedOffForShipment();
    await sellerOrderPage.validateCrossRoleIsolation(data.sellerB.unownedStoreSlug);

    // Advance carrier shipment logistics via Admin hub so live tracking events & delivery complete
    await authPage.logout();
    await authPage.login(config.admin.email, config.admin.password, 'Admin');
    await adminDashboardPage.advanceShipmentTrackingToDelivered(placedOrder.orderCode, data.sellerA.name);

    // =========================================================================
    // PHASE 5: Customer return and refund lifecycle (Steps 32–36)
    // =========================================================================
    I.say('--- PHASE 5: Customer return and refund lifecycle ---');

    // Step 32: Login as customer
    I.say('Step 32: Logout and Login as customer');
    await authPage.logout();
    await authPage.login(data.customer.email, data.customer.password, 'Customer');

    // Step 33: Navigate to My Orders
    I.say('Step 33: Navigate to My Orders');
    await customerOrderPage.navigateToMyOrders();
    await customerOrderPage.verifyOrderInList(placedOrder.orderCode);

    // Step 34: Open order details and verify tracking status
    I.say('Step 34: Open order details and verify tracking status');
    await customerOrderPage.openOrderDetails(placedOrder.orderId, placedOrder.orderCode);
    await customerOrderPage.verifyTrackingStatus(data.tracking.carrier);

    // Step 35: Request a return for only Seller A's purchased item
    I.say("Step 35: Request a return for only Seller A's purchased item");
    await customerOrderPage.requestReturnForSellerItem(
      data.sellerA.product.name,
      data.sellerB.product.name,
      data.returnRequest
    );

    // Step 36: Verify return request status and refund information
    I.say('Step 36: Verify return request status and refund information');
    const submittedReturn = await customerOrderPage.verifyReturnRequestStatus(returnStatuses.requested);

    // =========================================================================
    // PHASE 6: Admin verification and financial reconciliation (Steps 37–40)
    // =========================================================================
    I.say('--- PHASE 6: Admin verification and financial reconciliation ---');

    // Step 37: Login as Admin and open the admin dashboard
    I.say('Step 37: Logout customer and Login as Admin');
    await authPage.logout();
    await authPage.login(config.admin.email, config.admin.password, 'Admin');
    await adminDashboardPage.navigateToAdminDashboard();

    // Step 38: Locate the customer order and inspect its payment and refund records
    I.say('Step 38: Locate the customer order and inspect its payment and refund records');
    await adminDashboardPage.locateCustomerOrder(placedOrder.orderCode, data.customer.email);
    await adminDashboardPage.approveReturnForShipment(submittedReturn.returnCode);

    // Complete Customer return shipment handoff, then Admin processes final refund
    await authPage.logout();
    await authPage.login(data.customer.email, data.customer.password, 'Customer');
    await customerOrderPage.markReturnAsShipped(submittedReturn.returnUrl);

    // Step 39: Approve or process the return/refund according to the available workflow
    I.say('Step 39: Login as Admin and process return through to Refunded');
    await authPage.logout();
    await authPage.login(config.admin.email, config.admin.password, 'Admin');
    await adminDashboardPage.processReturnToRefunded(submittedReturn.returnCode);

    // Step 40: Verify the settlement ledger, seller earnings and refund adjustment
    I.say('Step 40: Verify the settlement ledger, seller earnings and refund adjustment');
    await adminDashboardPage.verifyFinancialSettlementLedger(data.sellerA.sellerId, data.sellerA.name);
  }
);
