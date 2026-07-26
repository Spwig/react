# @spwig/react

[![Installs](https://spwig.com/badges/installs.svg)](https://spwig.com)
[![Live stores](https://spwig.com/badges/stores.svg)](https://spwig.com)
[![Clones (14d)](https://spwig.com/badges/clones.svg)](https://github.com/Spwig/commerce)

React hooks for the [Spwig](https://spwig.io) headless eCommerce SDK. Built on [TanStack Query v5](https://tanstack.com/query/latest) for automatic caching, background refetching, and optimistic updates.

## Installation

```bash
npm install @spwig/react @spwig/sdk @tanstack/react-query react react-dom
```

## Quick Start

```tsx
import { SpwigProvider } from '@spwig/react';

function App() {
  return (
    <SpwigProvider config={{ baseUrl: 'https://your-store.com' }}>
      <Shop />
    </SpwigProvider>
  );
}
```

```tsx
import { useProducts, useCart, useAddToCart } from '@spwig/react';

function Shop() {
  const { data: products, isLoading } = useProducts();
  const { data: cart } = useCart();
  const addToCart = useAddToCart();

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <p>Cart: {cart?.items.length ?? 0} items</p>
      {products?.results.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <button
            onClick={() => addToCart.mutate({ product: product.id, quantity: 1 })}
            disabled={addToCart.isPending}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
```

## Provider

`SpwigProvider` wraps your app with both the SDK client and a TanStack Query client.

```tsx
import { SpwigClient } from '@spwig/sdk';
import { QueryClient } from '@tanstack/react-query';
import { SpwigProvider } from '@spwig/react';

// Option A: Pass config (creates client internally)
<SpwigProvider config={{ baseUrl: 'https://your-store.com' }}>

// Option B: Pass an existing client
const client = new SpwigClient({ baseUrl: 'https://your-store.com' });
<SpwigProvider client={client}>

// Option C: Bring your own QueryClient
const queryClient = new QueryClient();
<SpwigProvider config={{ baseUrl: '...' }} queryClient={queryClient}>
```

## Hooks

All hooks follow a consistent pattern:

- **Query hooks** return TanStack Query's `UseQueryResult` with `data`, `isLoading`, `error`, etc.
- **Mutation hooks** return `UseMutationResult` with `mutate`, `mutateAsync`, `isPending`, etc.
- Every hook accepts an optional `options` parameter to override TanStack Query defaults.

### Catalog

```tsx
import {
  useProducts,
  useProduct,
  useInfiniteProducts,
  useCategories,
  useCategory,
  useBrands,
  useCollections,
  useProductReviews,
  useSubmitReview,
  useProductFilters,
  useRecommendations,
} from '@spwig/react';

// Product listing with filters
const { data } = useProducts({ category: 'shoes', ordering: '-price' });

// Single product by slug
const { data: product } = useProduct('blue-sneakers');

// Infinite scroll
const { data, fetchNextPage, hasNextPage } = useInfiniteProducts({ page_size: 20 });

// Submit a review
const submitReview = useSubmitReview();
submitReview.mutate({ product: 1, rating: 5, comment: 'Great!' });
```

### Cart

Cart mutations include **optimistic updates** for instant UI feedback.

```tsx
import {
  useCart,
  useCartSummary,
  useAddToCart,
  useUpdateCartItem,
  useRemoveCartItem,
  useClearCart,
  useApplyVoucher,
  useRemoveVoucher,
} from '@spwig/react';

const { data: cart } = useCart();
const addToCart = useAddToCart();
const updateItem = useUpdateCartItem();
const removeItem = useRemoveCartItem();

// Add item (optimistically updates cart)
addToCart.mutate({ product: 42, quantity: 2 });

// Update quantity
updateItem.mutate({ itemId: 1, data: { quantity: 3 } });

// Remove item (optimistically removes from UI)
removeItem.mutate(1);

// Vouchers
const applyVoucher = useApplyVoucher();
applyVoucher.mutate('SAVE20');
```

### Authentication

```tsx
import {
  useLogin,
  useRegister,
  useLogout,
  useRequestPasswordReset,
  useConfirmPasswordReset,
  useSocialProviders,
} from '@spwig/react';

const login = useLogin();
login.mutate(
  { email: 'user@example.com', password: 'secret' },
  { onSuccess: () => router.push('/account') },
);

const register = useRegister();
register.mutate({ email: 'user@example.com', password: 'secret', first_name: 'Jane' });
```

Login and register automatically set the auth token and invalidate user-related queries.

### Checkout

```tsx
import {
  useCheckoutSession,
  useSetShippingAddress,
  useSetBillingAddress,
  useShippingMethods,
  useSetShippingMethod,
  useCompleteCheckout,
} from '@spwig/react';

const { data: session } = useCheckoutSession();
const setShipping = useSetShippingAddress();
const complete = useCompleteCheckout();

setShipping.mutate({ address_line_1: '123 Main St', city: 'Portland', ... });
complete.mutate({ payment_method: 'stripe', payment_token: 'tok_xxx' });
```

### Search

```tsx
import { useSearch, useAutocomplete, useTrending } from '@spwig/react';

// Full search (enabled when query >= 2 chars)
const { data } = useSearch({ q: searchTerm });

// Autocomplete (enabled when query >= 2 chars)
const { data: suggestions } = useAutocomplete(inputValue);

// Trending searches
const { data: trending } = useTrending();
```

### Account

```tsx
import {
  useProfile,
  useUpdateProfile,
  useAddresses,
  useCreateAddress,
  useUpdateAddress,
  useDeleteAddress,
  useChangePassword,
} from '@spwig/react';

const { data: profile } = useProfile();
const updateProfile = useUpdateProfile();
updateProfile.mutate({ first_name: 'Jane', last_name: 'Doe' });
```

### Orders & Wishlist

```tsx
import { useOrders, useOrder, useWishlist, useAddToWishlist, useRemoveFromWishlist } from '@spwig/react';

const { data: orders } = useOrders();
const { data: order } = useOrder(123);

const { data: wishlist } = useWishlist();
const addToWishlist = useAddToWishlist();
addToWishlist.mutate(productId);
```

### Store Info

```tsx
import { useStoreInfo, useCurrencies, useSocialLinks } from '@spwig/react';

const { data: store } = useStoreInfo();   // staleTime: 10 min
const { data: currencies } = useCurrencies();
```

### Additional Modules

The package includes hooks for all SDK modules:

| Module | Hooks |
|--------|-------|
| **Loyalty** | `useLoyaltyStatus`, `useLoyaltyTiers`, `useLoyaltyRewards`, `useRedeemReward`, ... |
| **Blog** | `useBlogPosts`, `useInfiniteBlogPosts`, `useBlogPost`, `useBlogCategories`, ... |
| **Pages** | `useLegalPages`, `usePageByType`, `usePageBySlug` |
| **Forms** | `useForm`, `useSubmitForm`, `useSavePartialForm` |
| **Payments** | `usePaymentMethods`, `useCreatePaymentIntent`, `useSavedPaymentMethods`, ... |
| **Subscriptions** | `useSubscriptionPlans`, `useMySubscriptions`, `useCancelSubscription`, ... |
| **Customizer** | `useCustomizerConfig`, `useMyDesigns`, `useSaveDesign`, `useDesignPricing`, ... |
| **GeoIP** | `useGeoLocation`, `useGeoSuggestions`, `useCountries` |
| **Referrals** | `useReferralProgram`, `useMyReferrals`, `useReferralRewards` |
| **Affiliate** | `useAffiliatePrograms`, `useAffiliateLinks`, `useCreateAffiliateLink`, ... |
| **Social** | `useShareCounts`, `useTrackShare` |
| **Messages** | `useMessages`, `useSubmitContactForm` |
| **Address** | `useAddressAutocomplete`, `useValidateAddress` |
| **Recently Viewed** | `useRecentlyViewed` |

## Admin Hooks

Full admin API coverage for building custom admin dashboards and mobile apps. All admin hooks use the `useAdmin*` naming convention.

### Admin Authentication

```tsx
import { useAdminLogin, useAdminProfile, useAdminLogout } from '@spwig/react';

const login = useAdminLogin();
login.mutate(
  { email: 'admin@store.com', password: 'secret' },
  { onSuccess: (data) => storeToken(data.access) },
);

const { data: profile } = useAdminProfile();
const logout = useAdminLogout();
```

### Admin Analytics

```tsx
import {
  useAdminDashboard,
  useAdminQuickStats,
  useAdminSalesKpi,
  useAdminTopProducts,
  useAdminExportReport,
} from '@spwig/react';

const { data: dashboard } = useAdminDashboard();
const { data: stats } = useAdminQuickStats();
const { data: kpi } = useAdminSalesKpi('30d');
const { data: topProducts } = useAdminTopProducts({ limit: 10 });

// Export as CSV/PDF (returns BlobResponse)
const exportReport = useAdminExportReport();
exportReport.mutate({ type: 'sales', format: 'csv', period: '30d' });
```

### Admin Order Management

```tsx
import {
  useAdminOrders,
  useAdminOrder,
  useAdminUpdateOrderStatus,
  useAdminRefundOrder,
  useAdminInvoicePdf,
} from '@spwig/react';

const { data } = useAdminOrders({ status: 'pending', page: 1 });
const { data: order } = useAdminOrder('ORD-1234');

const updateStatus = useAdminUpdateOrderStatus();
updateStatus.mutate({ orderNumber: 'ORD-1234', data: { status: 'shipped' } });

const refund = useAdminRefundOrder();
refund.mutate({ orderNumber: 'ORD-1234', data: { amount: '25.00', reason: 'Damaged item' } });

// Download invoice PDF (returns BlobResponse)
const invoice = useAdminInvoicePdf();
invoice.mutate('ORD-1234');
```

### Admin Products, Categories & Brands

```tsx
import {
  useAdminProducts,
  useAdminCreateProduct,
  useAdminUploadProductImage,
  useAdminCategories,
  useAdminBrands,
} from '@spwig/react';

const { data } = useAdminProducts({ search: 'sneakers', page: 1 });
const createProduct = useAdminCreateProduct();
createProduct.mutate({ name: 'Blue Sneakers', price: '79.99', sku: 'SNK-001' });

const uploadImage = useAdminUploadProductImage();
uploadImage.mutate({ productId: 42, data: formData });
```

### Admin Bulk Operations

```tsx
import {
  useAdminBulkPriceUpdate,
  useAdminBulkOrderStatus,
  useAdminBulkFulfill,
} from '@spwig/react';

const bulkPrice = useAdminBulkPriceUpdate();
bulkPrice.mutate({ product_ids: [1, 2, 3], adjustment: '+10%' });

const bulkFulfill = useAdminBulkFulfill();
bulkFulfill.mutate({ order_numbers: ['ORD-1', 'ORD-2'], tracking: '...' });
```

### All Admin Modules

| Module | Hooks |
|--------|-------|
| **Auth** | `useAdminLogin`, `useAdminVerify2fa`, `useAdminLogout`, `useAdminProfile`, `useAdminSsoConfig`, ... |
| **Analytics** | `useAdminDashboard`, `useAdminQuickStats`, `useAdminSalesKpi`, `useAdminTopProducts`, `useAdminExportReport`, ... |
| **Orders** | `useAdminOrders`, `useAdminOrder`, `useAdminUpdateOrderStatus`, `useAdminRefundOrder`, `useAdminInvoicePdf`, ... |
| **Products** | `useAdminProducts`, `useAdminCreateProduct`, `useAdminUpdateProduct`, `useAdminUploadProductImage`, `useAdminProductVariants`, ... |
| **Categories** | `useAdminCategories`, `useAdminCreateCategory`, `useAdminUploadCategoryImage`, `useAdminUploadCategoryBanner`, ... |
| **Brands** | `useAdminBrands`, `useAdminCreateBrand`, `useAdminUpdateBrand`, `useAdminDeleteBrand` |
| **Messages** | `useAdminMessages`, `useAdminMessageCounts`, `useAdminUnreadCount`, `useAdminReplyToMessage`, ... |
| **Settings** | `useAdminSettings`, `useAdminLanguages`, `useAdminDevices`, `useAdminSessions`, `useAdminBranding`, ... |
| **Wallets** | `useAdminWallets`, `useAdminCreditWallet`, `useAdminDebitWallet`, `useAdminFreezeWallet`, `useAdminTransactions`, ... |
| **Staff** | `useAdminStaff`, `useAdminInviteStaff`, `useAdminUpdateStaff`, `useAdminDeleteStaff` |
| **Roles** | `useAdminRoles`, `useAdminCreateRole`, `useAdminUpdateRole`, `useAdminPermissions` |
| **Inventory** | `useAdminInventoryDashboard`, `useAdminLowStock`, `useAdminStockVelocity`, `useAdminReorderSuggestions`, ... |
| **Bulk Ops** | `useAdminBulkStockAdjust`, `useAdminBulkPriceUpdate`, `useAdminBulkAssignCategory`, `useAdminBulkFulfill`, ... |

## SSR (Server-Side Rendering)

The `@spwig/react/ssr` entry point provides helpers for Next.js App Router and similar frameworks.

```tsx
// app/layout.tsx
import { createServerClient, prefetchStoreInfo } from '@spwig/react/ssr';
import { QueryClient } from '@tanstack/react-query';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';

export default async function RootLayout({ children }) {
  const queryClient = new QueryClient();
  const serverClient = createServerClient({ baseUrl: process.env.STORE_URL! });

  await prefetchStoreInfo(queryClient, serverClient);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {children}
    </HydrationBoundary>
  );
}
```

```tsx
// app/products/[slug]/page.tsx
import { prefetchProduct, prefetchSpwigQuery } from '@spwig/react/ssr';
import { spwigKeys } from '@spwig/react';

export default async function ProductPage({ params }) {
  const queryClient = new QueryClient();
  const serverClient = createServerClient({ baseUrl: process.env.STORE_URL! });

  await prefetchProduct(queryClient, serverClient, params.slug);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProductDetail slug={params.slug} />
    </HydrationBoundary>
  );
}
```

## Query Keys

Access the query key factory directly for manual cache operations:

```tsx
import { spwigKeys } from '@spwig/react';
import { useQueryClient } from '@tanstack/react-query';

const queryClient = useQueryClient();

// Invalidate all product queries
queryClient.invalidateQueries({ queryKey: spwigKeys.catalog.products.all });

// Invalidate a specific product
queryClient.invalidateQueries({ queryKey: spwigKeys.catalog.products.detail('blue-sneakers') });

// Remove all cart data
queryClient.removeQueries({ queryKey: spwigKeys.cart.all });
```

## TypeScript

Fully typed. All hooks infer types from the SDK:

```tsx
const { data } = useProduct('blue-sneakers');
// data is Product | undefined

const { data } = useCart();
// data is Cart | undefined

const addToCart = useAddToCart();
// addToCart.mutate expects AddToCartInput
```

## Peer Dependencies

| Package | Version |
|---------|---------|
| `@spwig/sdk` | `^2.1.0` |
| `@tanstack/react-query` | `>=5.0.0` |
| `react` | `>=18.0.0` |
| `react-dom` | `>=18.0.0` |

## Testing

| Command | What it checks |
|---------|----------------|
| `npm test` | Hook unit tests (`renderHook` + a mock client) — each hook calls the right SDK method and flows the result through React Query — **plus** the hook-coverage gate |
| `npm run audit:hooks` | Prints every `@spwig/sdk` method that has no hook |

**Hook-coverage gate.** `src/hook-coverage.test.ts` reflects over a real
`SpwigClient` and fails the build if any SDK method has no hook wrapping it,
unless it's recorded in `scripts/hook-coverage-allowlist.mjs` (the reviewed
registry — e.g. the POS terminal surface and server-side webhook management are
intentionally unhooked). Adding an SDK method without a hook, and without
recording the decision, turns the build red. (Reflection is one level deep, so
nested resource objects like `catalog.products.*` aren't yet policed.)

## License

MIT
