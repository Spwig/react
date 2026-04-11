# @spwig/react v1.3.8

React hooks for the Spwig headless SDK. Aligns with `@spwig/sdk` v1.3.8 and shop platform v1.3.10.

This release adds **3 new hooks** for headless analytics and conversion funnel tracking, and fixes type mismatches in existing search hooks. It pairs with backend changes in Spwig shop v1.3.10 that close two gaps preventing headless storefronts from wiring up Spwig's native analytics dashboard.

## New Hooks

### Analytics & Conversion Funnel (3 hooks)

```tsx
// Root layout — track every route change
function PageViewTracker() {
  const pathname = usePathname();
  const trackPageView = useTrackPageView();
  useEffect(() => { trackPageView.mutate(pathname); }, [pathname]);
  return null;
}

// Product detail page — bypass ISR cache
function ProductViewTracker({ slug }: { slug: string }) {
  const trackView = useTrackProductView();
  useEffect(() => { trackView.mutate(slug); }, [slug]);
  return null;
}

// Search results — attribute clicks to the originating search
const trackClick = useTrackSearchClick();
trackClick.mutate({
  search_query_id: results.search_query_id!,
  content_type: 'product',
  object_id: product.id,
  position: 0,
});
```

| Hook | Type | Description |
|------|------|-------------|
| `useTrackPageView` | mutation | Wraps `geoip.resolve({ page })`. Fires on every navigation to create / update `VisitorLocation` and log a `PageView`, feeding the admin shop dashboard's visitor analytics, traffic sources, geography, device breakdown, and conversion funnel from a headless frontend |
| `useTrackProductView` | mutation | Wraps `catalog.products.trackView(slug)`. Fires once on PDP mount to bypass Next.js ISR / CDN caching so every visitor's view counts in `Product.views_count` and the funnel's "Product Views" stage |
| `useTrackSearchClick` | mutation | Updated signature. Wraps `search.trackClick()` with the new `TrackClickInput` type matching the fixed backend serializer. Links clicks back to the `search_query_id` returned by `useSearch()` |

### Why these matter

Spwig's admin shop dashboard already renders a full conversion funnel (Product Views → Add to Cart → Checkout Started → Payment → Order Complete) with visitor analytics, traffic source attribution, geography, and device breakdown. All five stages are populated automatically by the existing cart/checkout/order APIs — except **Product Views**, which gets diluted to one increment per cache window on any headless frontend using ISR or a CDN.

The new `useTrackProductView` hook fixes that dilution, and `useTrackPageView` gives the dashboard's visitor analytics the data it needs when the frontend is not a Django-rendered template. Together they make the native Spwig analytics dashboard work correctly for headless storefronts like Cocos Botanica — no Google Analytics, no third-party pixels, no separate analytics infrastructure.

## Breaking Type Changes

### `useSearch` return type

The `useSearch` hook now returns `SearchResultsResponse` instead of `PaginatedResponse<SearchResult>`. The backend never returned a standard paginated envelope for search — it uses its own shape with `total_count`, `total_pages`, `facets`, `applied_synonyms`, and now `search_query_id`. The old type was simply wrong.

```tsx
// BEFORE (wrong)
const { data } = useSearch({ q: 'serum' });
data?.count;      // typed as number — but field doesn't exist
data?.results;    // typed as SearchResult[] — works
data?.next;       // typed as string | null — but field doesn't exist

// AFTER (correct)
const { data } = useSearch({ q: 'serum' });
data?.total_count;       // ✅
data?.results;           // ✅
data?.total_pages;       // ✅
data?.facets;            // ✅
data?.search_query_id;   // ✅ NEW — pass to trackClick
```

### `useTrackSearchClick` input type

Signature changed from `{ query, result_id, result_type }` to `{ search_query_id, content_type, object_id, position }` — the old shape silently failed backend validation. New `TrackClickInput` interface is exported from `@spwig/sdk`.

```tsx
// BEFORE (broken — backend rejected with 400)
trackClick.mutate({
  query: 'serum',
  result_id: 42,
  result_type: 'product',
});

// AFTER (correct)
trackClick.mutate({
  search_query_id: results.search_query_id!,
  content_type: 'product',  // bare name OR 'catalog.product'
  object_id: 42,
  position: 0,
});
```

### `SearchResult` field changes

`SearchResult` field names now match the backend `SearchResultItemSerializer`. If your code references any of the following, you will need to update:

- `image` → `thumbnail`
- `name` is now optional (blog posts use `title` instead)
- `price` is optional
- New optional fields: `name_base`, `title_base`, `in_stock`, `description`, `excerpt`, `product_count`, `currency`, `logo`, `sku`, `is_translated`

## Backend Compatibility

These hooks require Spwig shop **v1.3.10 or later** for the new tracking endpoints and `search_query_id` response field. On older backends:

- `useTrackProductView` calls the pre-existing `POST /api/catalog/products/{slug}/track_view/` endpoint — available since v1.0, works on any backend version
- `useTrackPageView` calls `GET /api/geoip/v1/resolve/?page=...` — the `page` query parameter has been supported since v1.2
- `useTrackSearchClick` requires v1.3.10 for the `search_query_id` returned from `useSearch` to be populated. On older backends, calls will fail validation

## Stats

| Metric | v1.3.6 | v1.3.8 |
|--------|--------|--------|
| Storefront hooks | 183 | **186** (+3) |
| Admin hooks | 192 | 192 |
| Total hooks | 375 | **378** (+3) |

## Requirements

- `@spwig/sdk` >= 1.3.8
- `@tanstack/react-query` >= 5.0.0
- React >= 18.0.0
- Spwig shop platform >= 1.3.10 (for `useTrackSearchClick` backend support)
