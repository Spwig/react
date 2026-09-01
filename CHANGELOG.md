# Changelog

## 2.4.0 (2026-08-31)

Tracks `@spwig/sdk` 2.4.0 and the Spwig **1.8.0** release (Campaign Studio).
Requires `@spwig/sdk` `^2.4.0`.

Purely additive — no breaking changes in the React layer or the SDK. This
version also subsumes SDK 2.3.0 (responsive image `srcset` ladders): those were
new optional fields on existing payload types, so they flow through the hooks
unchanged with no new API.

### Added

- **`useAdminAttribution(params?)`** — query hook for Campaign Studio revenue
  attribution (`admin.analytics.getAttribution`). Returns `totals` (attributed
  revenue, orders, average touches) for the window plus per-campaign and
  per-journey breakdowns, under the selected attribution `model` and `period`
  preset.
- **`useAdminAdjustWallet()`** — mutation hook wrapping
  `admin.wallets.adjust(walletId, { amount, direction, description, … })`, a
  signed staff balance correction. Invalidates the affected wallet detail and
  the transactions list on success.

## 2.2.0 (2026-08-06)

Tracks `@spwig/sdk` 2.2.0 and the Spwig **1.7.1** release. Requires
`@spwig/sdk` `^2.2.0`.

**⚠️ This minor carries breaking changes** inherited from `@spwig/sdk` 2.2.0
(sale-pricing, region availability, subscription tokens). It ships as a minor
deliberately. There are **no breaking changes in the React layer itself**: every hook re-uses the SDK's payload types, so the breaks surface as SDK type changes, not renamed or
removed hooks. See the `@spwig/sdk` 2.2.0 changelog for the field-level detail
and migration steps.

### Added

- **`useSetRegion()`** — mutation wrapping `store.setRegion(country)`. Sets the
  shopper's ship-to region and invalidates catalog (product `ships_to_region` /
  regional stock), cart (regional pricing), and currency.
- **`useBeginSubscriptionTokenSetup()`** — mutation wrapping
  `subscriptions.beginTokenSetup()`. Begins provider-agnostic setup for a
  reusable subscription payment method; the returned bundle mints a token you
  then bind with `useAttachSubscriptionToken()`.
- **`useAttachSubscriptionToken()`** — mutation wrapping
  `cart.attachSubscriptionToken()`. Binds a PaymentToken to a subscription cart
  line and invalidates the cart. Requires an authenticated shopper.

### Changed

- **Inherited breaking type changes from `@spwig/sdk` 2.2.0** (no hook renamed or
  removed): `Product.compare_at_price_amount` is now null-off-sale (use the new
  `effective_price_amount` + `is_on_sale`); `Product.is_in_stock` includes
  pre-order/backorder; `CreatePaymentIntentInput.checkout_session_id` is a
  `number`; the `admin` attribute-assign payload, branding update, and bulk
  price/sale bounds changed. Consumers of `useCatalog`/`useProduct`,
  `useCreatePaymentIntent`, and the affected admin hooks should re-typecheck and
  follow the SDK migration notes.
- `CartItem` now carries sale + subscription fields (`is_on_sale`,
  `regular_total`, `pricing_tier_details`, `subscription_billing_display`,
  `subscription_unit_price`); the `useAddToCart` optimistic placeholder was
  updated to populate them.

## 2.1.0 (2026-07-26)

Tracks `@spwig/sdk` 2.1.0 and the wider Spwig **1.7.0** release. Additive.
Requires `@spwig/sdk` `^2.1.0`.

### Added

- **`useSetContact()`** — mutation wrapping `checkout.setContact()`. Records
  the customer's email/name (optionally creating and signing in an account
  when a `password` is given) and invalidates the checkout session. Required
  before completing digital-only / booking-only carts, which skip the shipping
  step where an email would otherwise be captured.
- **`useAdminTraffic(params?)`** — query wrapping
  `admin.analytics.getTraffic()`: visitor overview, daily trends, top pages,
  geographic distribution, and referrers. Reachable by a merchant API token
  holding the `analytics.traffic` scope.

### Fixed

- Exported the checkout tender hooks — `useCheckoutTenders`,
  `useAddGiftCardTender`, `useAddWalletTender`, `useRemoveTender`. They shipped
  in 2.0.0 but were never re-exported from the package root, so they could not
  be imported from `@spwig/react`.
