# @spwig/react v1.3.6

React hooks for the Spwig headless SDK, built on TanStack Query v5. Aligns with `@spwig/sdk` v1.3.6 and shop platform v1.3.6.

This release adds **25 new storefront hooks** across 4 modules and **95 new admin hooks** across 6 modules — bringing the total to **375 hooks** across **43 hook files**.

## New Storefront Hooks

### Vouchers & Gift Cards (10 hooks)
Validate discount codes, check gift card balances, redeem cards, and view applied vouchers.

```tsx
const validate = useValidateVoucher();
const { data: applied } = useAppliedVouchers();
const { data: giftCards } = useGiftCards();
const redeem = useRedeemGiftCard();

// Validate a code before applying
validate.mutate({ code: 'SUMMER20', cartTotal: '99.00' });
```

| Hook | Type | Description |
|------|------|-------------|
| `useValidateVoucher` | mutation | Validate a voucher code against a cart total |
| `useVoucher` | query | Fetch a voucher by ID |
| `useVouchers` | query | List available vouchers |
| `useCheckGiftCardBalanceMutation` | mutation | Check gift card balance by code |
| `useGiftCards` | query | List customer's gift cards |
| `useGiftCard` | query | Get a specific gift card |
| `useRedeemGiftCard` | mutation | Redeem a gift card (invalidates gift card cache) |
| `useAppliedVouchers` | query | Get vouchers applied to the current cart |
| `useCheckVoucherEligibility` | mutation | Check if a voucher is eligible for the cart |
| `useCalculateVoucherDiscount` | mutation | Preview the discount amount |

### Shipping & Tracking (6 hooks)
Track shipments, view carriers, and poll for real-time tracking updates.

```tsx
const { data: shipments } = useOrderShipments(orderId);
const { data: events } = useShipmentTracking(shipmentId);
// ↑ Auto-polls every 60s for live tracking updates
```

| Hook | Type | Description |
|------|------|-------------|
| `useShipments` | query | List customer's shipments |
| `useShipment` | query | Get a shipment by ID |
| `useOrderShipments` | query | Get shipments for a specific order |
| `useShipmentTracking` | query | Get tracking events (polls every 60s) |
| `useCarriers` | query | List shipping carriers (5m stale time) |
| `useCarrier` | query | Get a carrier by ID |

### Tax (5 hooks)
Tax rates, presets, and real-time tax calculation by address.

```tsx
const calculate = useCalculateTax();
const { data: presets } = useTaxPresets();

calculate.mutate({
  country: 'DE',
  items: [{ product_id: 42, quantity: 2, price: '29.99' }],
});
```

| Hook | Type | Description |
|------|------|-------------|
| `useTaxRates` | query | List tax rates with filtering |
| `useTaxRate` | query | Get a tax rate by ID |
| `useCalculateTax` | mutation | Calculate tax for items + address |
| `useTaxRatesByCountry` | query | Tax rates grouped by country |
| `useTaxPresets` | query | Available presets (EU VAT, US Sales Tax, etc.) |

### Health (4 hooks)
Backend availability checks and Kubernetes probes for monitoring dashboards.

```tsx
const { data: health } = useHealthCheck();
const { data: detailed } = useDetailedHealth(); // staff only
```

| Hook | Type | Description |
|------|------|-------------|
| `useHealthCheck` | query | Basic health check (10s stale) |
| `useDetailedHealth` | query | DB, cache, celery, storage status (staff auth) |
| `useLivenessProbe` | query | K8s liveness (5s stale) |
| `useReadinessProbe` | query | K8s readiness (5s stale) |

## New Admin Hooks

### Admin Vouchers (10 hooks)
Full voucher and gift card management for the admin panel.

```tsx
const { data: vouchers } = useAdminVouchers({ is_active: true });
const bulkGenerate = useAdminBulkGenerateVouchers();

bulkGenerate.mutate({ prefix: 'BF', count: 100, discount_type: 'percentage', discount_value: '25' });
```

| Hook | Type | Description |
|------|------|-------------|
| `useAdminVouchers` | query | List vouchers with filtering |
| `useAdminVoucher` | query | Get voucher detail |
| `useAdminCreateVoucher` | mutation | Create a voucher |
| `useAdminVoucherUsageStats` | query | Usage statistics for a voucher |
| `useAdminBulkGenerateVouchers` | mutation | Bulk generate voucher codes |
| `useAdminVoucherUsage` | query | List usage records |
| `useAdminGiftCards` | query | List gift cards |
| `useAdminGiftCard` | query | Get gift card detail |
| `useAdminCreateGiftCard` | mutation | Create a gift card |
| `useAdminVoucherRestrictions` | query | List voucher restrictions |

### Admin Shipping (13 hooks)
Carrier management, shipment lifecycle, provider accounts, and document downloads.

| Hook | Type | Description |
|------|------|-------------|
| `useAdminCarriers` | query | List carriers |
| `useAdminCarrier` | query | Get carrier detail |
| `useAdminCreateCarrier` | mutation | Create a carrier |
| `useAdminUpdateCarrier` | mutation | Update a carrier |
| `useAdminDeleteCarrier` | mutation | Delete a carrier |
| `useAdminShipments` | query | List shipments |
| `useAdminShipment` | query | Get shipment detail |
| `useAdminCreateShipment` | mutation | Create a shipment |
| `useAdminUpdateShipment` | mutation | Update a shipment |
| `useAdminShipmentTracking` | query | Get tracking events |
| `useAdminShippingProviders` | query | List provider accounts |
| `useAdminCreateShippingProvider` | mutation | Create a provider account |
| `useAdminTestShippingProvider` | mutation | Test provider connection |

### Admin Page Builder (17 hooks)
Full page builder control — elements, versions, settings, visibility rules.

```tsx
const { data: page } = useAdminPage(pageId);
const publish = useAdminPublishPage();
const revert = useAdminRevertPage();

publish.mutate(pageId); // Invalidates both page detail and version list
```

| Hook | Type | Description |
|------|------|-------------|
| `useAdminPage` | query | Get page with elements |
| `useAdminPageSettings` | query | Get page settings (SEO, CSS, JS) |
| `useAdminUpdatePageSettings` | mutation | Update page settings |
| `useAdminCapturePageThumbnail` | mutation | Capture page thumbnail |
| `useAdminPageElements` | query | List elements |
| `useAdminPageElement` | query | Get element detail |
| `useAdminElementConfig` | query | Element type schema (5m stale) |
| `useAdminCreatePageElement` | mutation | Create an element |
| `useAdminUpdatePageElement` | mutation | Update an element |
| `useAdminDeletePageElement` | mutation | Delete an element |
| `useAdminReorderPageElements` | mutation | Reorder elements |
| `useAdminPageVersions` | query | List page versions |
| `useAdminSavePageDraft` | mutation | Save draft |
| `useAdminPublishPage` | mutation | Publish draft |
| `useAdminRevertPage` | mutation | Revert to version |
| `useAdminVisibilityRules` | query | List visibility rules |
| `useAdminRuleGroups` | query | List rule groups |

### Admin Media Library (13 hooks)
Asset management with folders, tags, and processing job tracking.

```tsx
const upload = useAdminUploadMediaAsset();
upload.mutate({ file: selectedFile, data: { folder_id: 'abc', alt_text: 'Hero banner' } });
```

| Hook | Type | Description |
|------|------|-------------|
| `useAdminMediaAssets` | query | List assets with filtering |
| `useAdminMediaAsset` | query | Get asset detail |
| `useAdminUploadMediaAsset` | mutation | Upload an asset (File + metadata) |
| `useAdminUpdateMediaAsset` | mutation | Update asset metadata |
| `useAdminDeleteMediaAsset` | mutation | Delete an asset |
| `useAdminMediaFolders` | query | List folders |
| `useAdminMediaFolder` | query | Get folder detail |
| `useAdminCreateMediaFolder` | mutation | Create a folder |
| `useAdminUpdateMediaFolder` | mutation | Update a folder |
| `useAdminDeleteMediaFolder` | mutation | Delete a folder |
| `useAdminMediaTags` | query | List tags |
| `useAdminMediaJobs` | query | List processing jobs |
| `useAdminMediaJob` | query | Get job detail |

### Admin Menus (15 hooks)
Menu CRUD, item tree management, drag-and-drop reorder, quick-add sources.

```tsx
const { data: menu } = useAdminMenu(menuId); // Returns full item tree
const reorder = useAdminReorderMenuItems();
reorder.mutate([{ id: 1, order: 0 }, { id: 2, order: 1, parent_id: 1 }]);
```

| Hook | Type | Description |
|------|------|-------------|
| `useAdminMenus` | query | List menus |
| `useAdminMenu` | query | Get menu with item tree |
| `useAdminCreateMenu` | mutation | Create a menu |
| `useAdminUpdateMenu` | mutation | Update a menu |
| `useAdminDeleteMenu` | mutation | Delete a menu |
| `useAdminMenuPreview` | query | Preview menu (on-demand, `enabled: false`) |
| `useAdminSaveMenuStructure` | mutation | Save full item structure (batch) |
| `useAdminMenuItems` | query | List items (flat) |
| `useAdminMenuItem` | query | Get item detail |
| `useAdminCreateMenuItem` | mutation | Create an item |
| `useAdminUpdateMenuItem` | mutation | Update an item |
| `useAdminDeleteMenuItem` | mutation | Delete an item |
| `useAdminReorderMenuItems` | mutation | Reorder items (drag-and-drop) |
| `useAdminMenuSources` | query | Quick-add sources (pages, categories) |
| `useAdminMenuTokens` | query | Menu design tokens |

### Admin Currencies (7 hooks)
Activate/deactivate currencies, reorder, and configure display settings.

```tsx
const activate = useAdminActivateCurrencies();
activate.mutate(['EUR', 'GBP', 'JPY']);
```

| Hook | Type | Description |
|------|------|-------------|
| `useAdminCurrencies` | query | List all currencies (inc. inactive) |
| `useAdminActiveCurrencies` | query | List active currencies only |
| `useAdminActivateCurrencies` | mutation | Activate by codes |
| `useAdminDeactivateCurrencies` | mutation | Deactivate by codes |
| `useAdminReorderCurrencies` | mutation | Reorder active currencies |
| `useAdminUpdateCurrency` | mutation | Update currency display settings |
| `useAdminBulkUpdateCurrencies` | mutation | Bulk update multiple currencies |

## Query Key Design

All new hooks use the `spwigKeys` factory, with hierarchical keys for targeted invalidation:

```typescript
spwigKeys.vouchers.giftCards.detail(id)  // ['vouchers', 'gift-cards', 'detail', 42]
spwigKeys.admin.shipping.carriers.all     // ['admin', 'shipping', 'carriers']
spwigKeys.admin.pages.versions(pageId)    // ['admin', 'pages', 'versions', 7]
```

Mutations invalidate parent keys so list queries refetch automatically — for example, `useAdminCreateCarrier` invalidates `spwigKeys.admin.shipping.carriers.all`, which covers both list and detail queries.

## Stats

| Metric | v1.0.0 | v1.3.6 |
|--------|--------|--------|
| Hook files | 19 | **43** (+24) |
| Storefront hooks | 158 | **183** (+25) |
| Admin hooks | 0 | **192** (+192) |
| Total hooks | 158 | **375** |
| Query key namespaces | 22 | **33** (+11) |

## Breaking Changes

None. All new hooks are additive.

## Requirements

- `@spwig/sdk` >= 1.3.6
- `@tanstack/react-query` >= 5.0.0
- React >= 18.0.0
