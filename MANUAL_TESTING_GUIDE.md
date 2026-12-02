# Manual Testing Guide: GoCart Multi-Vendor E-Commerce Platform

This testing handbook provides end-to-end execution steps, user roles, input datasets, and verification checkpoints for the **GoCart Multi-Vendor E-Commerce Platform** (`https://gocart.rakibhasansohag.com/`).

> **Spreadsheet Downloads (CSV Format for Manual Testers & Test Management Tools):**
> - **Master Test Steps Sheet (All 40 Steps & 6 Phases):** [manual_test_guide.csv](file:///d:/learnings/codeceptjs/manual_test_guide.csv)
> - **GoCart Test Data Record Sets (Multi-Vendor Products, Pricing & Users):** [data/gocart_test_data.csv](file:///d:/learnings/codeceptjs/data/gocart_test_data.csv)
>
> **Environment Configuration:**
> - Template: [.env.example](file:///d:/learnings/codeceptjs/.env.example)
> - Active Environment Configuration: [.env](file:///d:/learnings/codeceptjs/.env) *(git-ignored)*
> - Centralized Config Module: [config/index.ts](file:///d:/learnings/codeceptjs/config/index.ts) | [config/routes.ts](file:///d:/learnings/codeceptjs/config/routes.ts) | [config/constants.ts](file:///d:/learnings/codeceptjs/config/constants.ts)

---

## Table of Contents
1. [Test Suite Overview & Workflow Lifecycle](#test-suite-overview--workflow-lifecycle)
2. [Multi-Vendor Calculation & Formula Reference](#multi-vendor-calculation--formula-reference)
3. [External Payment Integration (Stripe Sandbox)](#external-payment-integration-stripe-sandbox)
4. [Phase 1: Customer Authentication & Product Discovery (Steps 1–8)](#phase-1-customer-authentication--product-discovery-steps-18)
5. [Phase 2: Multi-Vendor Shopping Cart (Steps 9–15)](#phase-2-multi-vendor-shopping-cart-steps-915)
6. [Phase 3: Checkout & External Payment Integration (Steps 16–24)](#phase-3-checkout--external-payment-integration-steps-1624)
7. [Phase 4: Seller-Side Order Fulfilment & Privacy Isolation (Steps 25–31)](#phase-4-seller-side-order-fulfilment--privacy-isolation-steps-2531)
8. [Phase 5: Customer Return & Refund Lifecycle (Steps 32–36)](#phase-5-customer-return--refund-lifecycle-steps-3236)
9. [Phase 6: Admin Verification & Financial Reconciliation (Steps 37–40)](#phase-6-admin-verification--financial-reconciliation-steps-3740)
10. [Test Data Record Sets](#test-data-record-sets)
11. [Execution Artifacts & Evidence](#execution-artifacts--evidence)

---

## Test Suite Overview & Workflow Lifecycle

The GoCart end-to-end business workflow exercises the complete multi-vendor commerce lifecycle across four key actor personas:
- **Customer**: Authenticates, browses independent storefronts, selects variants, manages multi-vendor carts, checks out with Stripe, tracks shipment, and requests item-level returns.
- **Seller A**: Fulfills their slice of the order, updates processing status, attaches carrier tracking, and is barred from seeing Seller B's proprietary business records.
- **Seller B**: Receives and processes their independent line items in their own store portal.
- **Administrator**: Inspects platform order ledgers, handles dispute returns, executes partial refunds, and reconciles the financial settlement ledger (commission, seller payouts, refund debits).

```mermaid
flowchart TD
    subgraph Phase 1: Discovery
        A1[Customer Login] --> A2[Browse Stores]
        A2 --> A3[Select Seller A Product & Variant]
    end

    subgraph Phase 2: Multi-Vendor Cart
        B1[Add Seller A Item] --> B2[Navigate Seller B Storefront]
        B2 --> B3[Add Seller B Item]
        B3 --> B4[Adjust Quantity & Validate Subtotals]
    end

    subgraph Phase 3: Stripe Checkout
        C1[Enter Delivery Address] --> C2[Select Shipping & Apply Coupon]
        C2 --> C3[Stripe 3DS Sandbox Card Payment]
        C3 --> C4[Order Confirmed]
    end

    subgraph Phase 4: Seller Fulfilment
        D1[Seller A Login] --> D2[Open Order Slice]
        D2 --> D3[Set Processing & Add Tracking]
        D3 --> D4[Mark Shipped & Verify Seller B Isolation]
    end

    subgraph Phase 5: Partial Return
        E1[Customer Login] --> E2[Inspect Tracking in My Orders]
        E2 --> E3[Submit Item-Level Return for Seller A]
    end

    subgraph Phase 6: Financial Settlement
        F1[Admin Login] --> F2[Locate Order & Review Dispute]
        F2 --> F3[Approve Refund]
        F3 --> F4[Verify Settlement Ledger & Deductions]
    end

    Phase 1: Discovery --> Phase 2: Multi-Vendor Cart
    Phase 2: Multi-Vendor Cart --> Phase 3: Stripe Checkout
    Phase 3: Stripe Checkout --> Phase 4: Seller Fulfilment
    Phase 4: Seller Fulfilment --> Phase 5: Partial Return
    Phase 5: Partial Return --> Phase 6: Financial Settlement
```

---

## Multi-Vendor Calculation & Formula Reference

The cart and checkout modules calculate sub-totals per vendor to ensure fair commission distribution and transparent customer receipts:

$$\text{Seller A Subtotal} = \text{Unit Price}_A \times \text{Quantity}_A = \$120.00 \times 2 = \$240.00$$
$$\text{Seller B Subtotal} = \text{Unit Price}_B \times \text{Quantity}_B = \$180.00 \times 1 = \$180.00$$
$$\text{Items Subtotal} = \text{Seller A Subtotal} + \text{Seller B Subtotal} = \$240.00 + \$180.00 = \$420.00$$
$$\text{Final Payable Amount} = (\text{Items Subtotal} + \text{Shipping Charges} + \text{Platform Fees}) - \text{Discounts}$$
$$\text{Final Payable Amount} = (\$420.00 + \$15.00 + \$5.00) - \$20.00 = \$420.00$$

When Seller A's item is returned in Phase 6:
$$\text{Customer Refund} = \text{Seller A Subtotal} = \$240.00$$
$$\text{Adjusted Order Net} = \text{Final Payable Amount} - \text{Refund} = \$420.00 - \$240.00 = \$180.00$$
$$\text{Seller A Payout} = \$0.00 \quad (\text{Fully refunded})$$
$$\text{Seller B Payout} = \text{Seller B Subtotal} - \text{Commission (10\%)} = \$180.00 - \$18.00 = \$162.00$$

---

## External Payment Integration (Stripe Sandbox)

All automated and manual executions in Phase 3 interact with the Stripe Payment Gateway test sandbox using official test credentials:
- **Card Number**: `4242 4242 4242 4242`
- **Expiration Date**: Any future month and year (`12/28`)
- **CVC / CVV**: `123`
- **Postal / ZIP Code**: `90210` or any 5-digit number
- **Expected Return Status**: `succeeded` / `Successful`

---

## Phase 1: Customer Authentication & Product Discovery (Steps 1–8)

| Step # | Action | Module | Input Data | Expected Verification |
| :---: | :--- | :--- | :--- | :--- |
| **1** | Navigate to GoCart application | Home | `https://gocart.rakibhasansohag.com/` | Homepage loads successfully; navigation bar, search, and banner visible. |
| **2** | Verify homepage elements, categories and navigation | Home | N/A | Header logo, category navigation, store directory, and search input are visible. |
| **3** | Navigate to Sign In | Auth | N/A | Login screen loads with email and password inputs. |
| **4** | Login using customer credentials | Auth / Login | `Email: customer@gocart.com`<br>`Password: Password123!` | Customer is authenticated; user avatar/profile menu displayed in header. |
| **5** | Navigate to Browse Stores | Stores | N/A | Store directory renders with cards for available sellers. |
| **6** | Open Seller A's storefront | Stores | `Store: Apex Tech Store` | Storefront banner, seller rating, and product catalog for Seller A are displayed. |
| **7** | Apply category, price and rating filters | Storefront | `Category: Electronics`<br>`Max Price: $200`<br>`Rating: 4+` | Catalog updates; only matching products from Seller A are listed. |
| **8** | Open a product and select variant | Product Details | `Product: Wireless Noise-Cancelling Headphones`<br>`Color: Midnight Black`<br>`Size: Pro Over-Ear` | Product details page displays selected color and size, SKU updates to `APX-NC-*`, and in-stock badge confirms availability. |

---

## Phase 2: Multi-Vendor Shopping Cart (Steps 9–15)

| Step # | Action | Module | Input Data | Expected Verification |
| :---: | :--- | :--- | :--- | :--- |
| **9** | Add Seller A product to cart | Product Details | `Quantity: 1` | Cart badge increments to `1`; toast notification confirms item added. |
| **10** | Navigate to Seller B's storefront | Stores | `Store: Luxe Living Store` | Seller B's store page opens with home/furniture catalog. |
| **11** | Select another product with a different variant | Product Details | `Product: Ergonomic Executive Chair`<br>`Color: Slate Gray`<br>`Size: Standard` | Product page reflects selected variant options, SKU `LX-CHR-*`, and price `$180.00`. |
| **12** | Add Seller B's product to cart | Product Details | `Quantity: 1` | Cart badge increments to `2`; toast confirms multi-vendor addition. |
| **13** | Open the shopping cart | Cart | N/A | Shopping cart renders items grouped by seller (Seller A section and Seller B section). |
| **14** | Increase quantity of Seller A's product | Cart | `Target Quantity: 2` | Quantity updates to 2; Seller A line subtotal recalculates to `$240.00`. |
| **15** | Verify cart total, grouping, fees and shipping | Cart Summary | N/A | Seller A Subtotal: `$240.00`, Seller B Subtotal: `$180.00`, Shipping: `$15.00`, Platform Fee: `$5.00`, Discount: `-$20.00`, Payable: `$420.00`. |

---

## Phase 3: Checkout & External Payment Integration (Steps 16–24)

| Step # | Action | Module | Input Data | Expected Verification |
| :---: | :--- | :--- | :--- | :--- |
| **16** | Proceed to checkout | Checkout | N/A | Multi-step checkout screen renders with address, shipping, and payment sections. |
| **17** | Select or add a delivery address | Checkout (Address) | `Name: Alex Customer`<br>`Street: 456 Commerce Pkwy`<br>`City: Austin, TX 78701` | Address is saved and marked as primary shipping destination. |
| **18** | Verify shipping options and charges | Checkout (Shipping) | `Standard Insured Ground ($15.00)` | Shipping method selected; `$15.00` fee is confirmed in summary breakdown. |
| **19** | Apply an available coupon or loyalty discount | Checkout (Coupon) | `Code: GOCART20` | Coupon is validated; `$20.00` discount badge appears and deducts from total. |
| **20** | Select Stripe as the payment method | Checkout (Payment) | `Method: Stripe / Credit Card` | Stripe Elements iframe / sandbox card fields mount and become active. |
| **21** | Verify payment amount and currency | Checkout (Payment) | `Amount: $420.00 USD` | Gateway amount indicator strictly matches the checkout total of `$420.00`. |
| **22** | Enter Stripe test card details | Checkout (Stripe) | `Card: 4242 4242 4242 4242`<br>`Exp: 12/28 | CVC: 123 | Zip: 90210` | Sandbox card field validates without luhn or format errors. |
| **23** | Complete the payment | Checkout (Payment) | Click `Pay $420.00` / `Place Order` | Gateway spinner resolves with HTTP 200/succeeded payment intent. |
| **24** | Verify order confirmation and payment status | Order Confirmation | N/A | Thank You confirmation page displays Order ID, status `Successful` / `Paid`, and full summary. |

---

## Phase 4: Seller-Side Order Fulfilment & Privacy Isolation (Steps 25–31)

| Step # | Action | Module | Input Data | Expected Verification |
| :---: | :--- | :--- | :--- | :--- |
| **25** | Logout from customer account | Auth | N/A | Customer session clears; user redirected to sign-in or home. |
| **26** | Login using Seller A credentials | Auth / Login | `Email: seller_a@gocart.com`<br>`Password: Password123!` | Seller Portal dashboard renders with store metrics and pending order count. |
| **27** | Navigate to seller order management | Seller Portal | N/A | Seller orders table displays only Seller A's line items for the order. |
| **28** | Open the newly generated order | Seller Orders | Click `Manage` / `View` | Order details modal or page opens displaying 2x Wireless Headphones. |
| **29** | Update order status to Processing | Seller Order Details | Action: `Set Status -> Processing` | Order badge updates from `Pending` to `Processing`. |
| **30** | Add shipping information and tracking details | Seller Order Details | `Carrier: FedEx Express`<br>`Tracking: FDX-10101-EXP`<br>`Notes: Insured Air` | Tracking details save successfully; shipping history entry added. |
| **31** | Mark the order as Shipped & cross-role isolation | Seller Order Details | Action: `Mark as Shipped` | Status updates to `Shipped`. Cross-role isolation check confirms Seller B items/address details remain strictly concealed. |

---

## Phase 5: Customer Return & Refund Lifecycle (Steps 32–36)

| Step # | Action | Module | Input Data | Expected Verification |
| :---: | :--- | :--- | :--- | :--- |
| **32** | Login as customer | Auth / Login | `Email: customer@gocart.com`<br>`Password: Password123!` | Customer account dashboard loads. |
| **33** | Navigate to My Orders | Customer Dashboard | N/A | Orders list renders showing recent confirmed order. |
| **34** | Open order details and verify tracking status | My Orders | Click `View Details` | Order details show Seller A item as `Shipped` with carrier `FedEx Express` and tracking `FDX-10101-EXP`. |
| **35** | Request a return for only Seller A's purchased item | Order Details | `Item: Wireless Headphones`<br>`Reason: Wrong size variant received`<br>`Notes: Unopened box` | Return request submits; Seller B item remains unaffected and not in return state. |
| **36** | Verify return request status and refund information | Order Details | N/A | Seller A item displays `Return Requested` with pending refund indicator for `$240.00`. |

---

## Phase 6: Admin Verification & Financial Reconciliation (Steps 37–40)

| Step # | Action | Module | Input Data | Expected Verification |
| :---: | :--- | :--- | :--- | :--- |
| **37** | Login as Admin and open admin dashboard | Auth / Login | `Email: admin@gocart.com`<br>`Password: Password123!` | Admin control panel loads displaying system-wide analytics, orders, and settlements. |
| **38** | Locate customer order and inspect payment & refund records | Admin Orders | Customer name or Order ID search | Order record displays original Stripe charge of `$420.00` and pending return ticket for Seller A. |
| **39** | Approve or process the return/refund | Admin Orders | Action: `Approve Refund` | Refund status updates to `Refunded`; customer ledger credited with `$240.00`. |
| **40** | Verify settlement ledger, seller earnings and adjustments | Admin Settlements | N/A | Ledger balances: Seller A net earnings `$0.00` (refunded), Seller B net `$162.00` (less commission), and refund adjustment debited accurately. |

---

## Test Data Record Sets

Available in CSV format in [data/gocart_test_data.csv](file:///d:/learnings/codeceptjs/data/gocart_test_data.csv):

| Attribute | Record Set 1 (Electronics & Furniture) | Record Set 2 (Apparel & Home Goods) | Record Set 3 (Sports & Kitchen) |
| :--- | :--- | :--- | :--- |
| **Customer** | Alex Customer (`customer@gocart.com`) | Jordan Customer (`customer2@gocart.com`) | Taylor Customer (`customer3@gocart.com`) |
| **Seller A Store** | Apex Tech Store | Urban Threads Store | Peak Performance Gear |
| **Product A** | Wireless Noise-Cancelling Headphones | Organic Cotton Fleece Hoodie | Insulated Trail Backpack 35L |
| **Variant A** | Midnight Black / Pro Over-Ear | Heather Gray / XL | Forest Green / 35L |
| **Price A & Qty** | $120.00 (Qty: 2 $\rightarrow$ $240.00) | $65.00 (Qty: 2 $\rightarrow$ $130.00) | $85.00 (Qty: 2 $\rightarrow$ $170.00) |
| **Seller B Store** | Luxe Living Store | Green Haven Store | Culinary Craft Store |
| **Product B** | Ergonomic Executive Chair | Artisan Ceramic Planter | Tri-Ply Stainless Steel Skillet |
| **Variant B** | Slate Gray / Standard | Terracotta / Large | Silver / 12-Inch |
| **Price B & Qty** | $180.00 (Qty: 1 $\rightarrow$ $180.00) | $45.00 (Qty: 1 $\rightarrow$ $45.00) | $95.00 (Qty: 1 $\rightarrow$ $95.00) |
| **Shipping & Fee** | Shipping: $15.00 | Platform: $5.00 | Shipping: $10.00 | Platform: $5.00 | Shipping: $12.00 | Platform: $5.00 |
| **Coupon Code** | `GOCART20` (-$20.00) | `SAVE15` (-$15.00) | `FLASH25` (-$25.00) |
| **Total Payable** | **$420.00** | **$175.00** | **$257.00** |
| **Carrier & Track**| FedEx Express (`FDX-10101-EXP`) | UPS Ground (`UPS-10102-GRN`) | DHL Express (`DHL-10103-EXP`) |
| **Return Reason** | Wrong size variant received | Color mismatch with catalog image | Damaged outer seam upon arrival |

---

## Execution Artifacts & Evidence

Every test run outputs persistent visual and structured evidence under the `output/` directory:
- **Interactive HTML Test Report:** `output/mochawesome.html` (viewable in any web browser).
- **JUnit XML Test Report:** `output/junit-report.xml` (for CI/CD pipeline integration).
- **Video Recording:** `output/video_*.webm` (full-resolution video of the entire test lifecycle).
- **Playwright Execution Traces:** `output/trace/` (inspect DOM snapshots, console logs, and network calls via `npx playwright show-trace`).
- **Failure Screenshots:** `output/*.png` (automatically captured upon step failure).
