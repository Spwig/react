import { useQuery, useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  Product,
  Category,
  Brand,
  Collection,
  Review,
  ProductListParams,
  StockAvailability,
  BookingAvailability,
  BookingSlot,
  BookingCheckInput,
  BookingResource,
  Booking,
  BookingRescheduleInput,
  LicenseInfo,
  LicenseActivation,
  PaginatedResponse,
  PaginationParams,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions, SpwigInfiniteQueryOptions } from '../types.js';

// ─── Helper ───────────────────────────────────────────────────────────────────

function extractPage(url: string | null): number | undefined {
  if (!url) return undefined;
  const match = /[?&]page=(\d+)/.exec(url);
  return match ? Number(match[1]) : undefined;
}

// ─── Products ─────────────────────────────────────────────────────────────────

/** Fetch a paginated product list. */
export function useProducts(params?: ProductListParams, options?: SpwigQueryOptions<PaginatedResponse<Product>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<Product>, SpwigError>({
    queryKey: spwigKeys.catalog.products.list(params as Record<string, unknown>),
    queryFn: () => client.catalog.products.list(params),
    ...options,
  });
}

/** Fetch a single product by slug. */
export function useProduct(slug: string, options?: SpwigQueryOptions<Product>) {
  const client = useSpwig();
  return useQuery<Product, SpwigError>({
    queryKey: spwigKeys.catalog.products.detail(slug),
    queryFn: () => client.catalog.products.get(slug),
    enabled: !!slug,
    ...options,
  });
}

/** Infinite-scroll product listing (load more). */
export function useInfiniteProducts(
  params?: Omit<ProductListParams, 'page'>,
  options?: SpwigInfiniteQueryOptions<PaginatedResponse<Product>>,
) {
  const client = useSpwig();
  return useInfiniteQuery<PaginatedResponse<Product>, SpwigError, PaginatedResponse<Product>, readonly unknown[], number>({
    queryKey: ['catalog', 'products', 'infinite', params ?? {}],
    queryFn: ({ pageParam }) => client.catalog.products.list({ ...params, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => extractPage(lastPage.next),
    ...(options as Record<string, unknown>),
  });
}

/** Check stock availability for a product. */
export function useProductStock(slug: string, options?: SpwigQueryOptions<StockAvailability>) {
  const client = useSpwig();
  return useQuery<StockAvailability, SpwigError>({
    queryKey: spwigKeys.catalog.products.stock(slug),
    queryFn: () => client.catalog.products.checkStock(slug),
    enabled: !!slug,
    ...options,
  });
}

/** Check product availability. */
export function useProductAvailability(slug: string, options?: SpwigQueryOptions<{ is_available: boolean; quantity: number }>) {
  const client = useSpwig();
  return useQuery<{ is_available: boolean; quantity: number }, SpwigError>({
    queryKey: spwigKeys.catalog.products.availability(slug),
    queryFn: () => client.catalog.products.availability(slug),
    enabled: !!slug,
    ...options,
  });
}

/**
 * Explicitly track a product view (mutation hook).
 *
 * Use this on PDP mount when the page is cached (Next.js ISR, CDN edge,
 * etc.) and you need each visitor's view to count even when no fresh
 * server request is made. The hook silently increments
 * `Product.views_count` and feeds the admin shop dashboard's funnel.
 *
 * @example
 * function ProductViewTracker({ slug }: { slug: string }) {
 *   const trackView = useTrackProductView();
 *   useEffect(() => { trackView.mutate(slug); }, [slug]);
 *   return null;
 * }
 */
export function useTrackProductView(
  options?: SpwigMutationOptions<{ success: boolean; views_count: number }, string>,
) {
  const client = useSpwig();
  return useMutation<{ success: boolean; views_count: number }, SpwigError, string>({
    mutationFn: (slug) => client.catalog.products.trackView(slug),
    ...options,
  });
}

// ─── Categories ───────────────────────────────────────────────────────────────

/** Fetch a paginated category list. */
export function useCategories(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<Category>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<Category>, SpwigError>({
    queryKey: spwigKeys.catalog.categories.list(params as Record<string, unknown>),
    queryFn: () => client.catalog.categories.list(params),
    staleTime: 5 * 60_000,
    ...options,
  });
}

/** Fetch a single category by ID or slug. */
export function useCategory(idOrSlug: string | number, options?: SpwigQueryOptions<Category>) {
  const client = useSpwig();
  return useQuery<Category, SpwigError>({
    queryKey: spwigKeys.catalog.categories.detail(idOrSlug),
    queryFn: () => client.catalog.categories.get(idOrSlug),
    staleTime: 5 * 60_000,
    ...options,
  });
}

// ─── Brands ───────────────────────────────────────────────────────────────────

/** Fetch a paginated brand list. */
export function useBrands(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<Brand>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<Brand>, SpwigError>({
    queryKey: spwigKeys.catalog.brands.list(params as Record<string, unknown>),
    queryFn: () => client.catalog.brands.list(params),
    staleTime: 5 * 60_000,
    ...options,
  });
}

/** Fetch a single brand by ID or slug. */
export function useBrand(idOrSlug: string | number, options?: SpwigQueryOptions<Brand>) {
  const client = useSpwig();
  return useQuery<Brand, SpwigError>({
    queryKey: spwigKeys.catalog.brands.detail(idOrSlug),
    queryFn: () => client.catalog.brands.get(idOrSlug),
    staleTime: 5 * 60_000,
    ...options,
  });
}

// ─── Collections ──────────────────────────────────────────────────────────────

/** Fetch a paginated collection list. */
export function useCollections(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<Collection>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<Collection>, SpwigError>({
    queryKey: spwigKeys.catalog.collections.list(params as Record<string, unknown>),
    queryFn: () => client.catalog.collections.list(params),
    staleTime: 5 * 60_000,
    ...options,
  });
}

/** Fetch a single collection by ID or slug. */
export function useCollection(idOrSlug: string | number, options?: SpwigQueryOptions<Collection>) {
  const client = useSpwig();
  return useQuery<Collection, SpwigError>({
    queryKey: spwigKeys.catalog.collections.detail(idOrSlug),
    queryFn: () => client.catalog.collections.get(idOrSlug),
    staleTime: 5 * 60_000,
    ...options,
  });
}

// ─── Reviews ──────────────────────────────────────────────────────────────────

/** Fetch product reviews. */
export function useReviews(params?: PaginationParams & { product?: number }, options?: SpwigQueryOptions<PaginatedResponse<Review>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<Review>, SpwigError>({
    queryKey: spwigKeys.catalog.reviews.list(params as Record<string, unknown>),
    queryFn: () => client.catalog.reviews.list(params),
    ...options,
  });
}

/** Submit a product review. */
export function useCreateReview(
  options?: SpwigMutationOptions<Review, { product: number; rating: number; title?: string; comment: string }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<Review, SpwigError, { product: number; rating: number; title?: string; comment: string }>({
    mutationFn: (data) => client.catalog.reviews.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.catalog.reviews.all });
    },
    ...options,
  });
}

// ─── Bookings ─────────────────────────────────────────────────────────────────

/** Fetch booking availability for a product. */
export function useBookingAvailability(slug: string, options?: SpwigQueryOptions<BookingAvailability>) {
  const client = useSpwig();
  return useQuery<BookingAvailability, SpwigError>({
    queryKey: spwigKeys.catalog.bookings.availability(slug),
    queryFn: () => client.catalog.bookings.getAvailability(slug),
    enabled: !!slug,
    ...options,
  });
}

/** Fetch available booking time slots for a product. */
export function useBookingSlots(slug: string, params?: { date?: string }, options?: SpwigQueryOptions<BookingSlot[]>) {
  const client = useSpwig();
  return useQuery<BookingSlot[], SpwigError>({
    queryKey: spwigKeys.catalog.bookings.slots(slug, params as Record<string, unknown>),
    queryFn: () => client.catalog.bookings.getSlots(slug, params),
    enabled: !!slug,
    ...options,
  });
}

/** Fetch the authenticated user's bookings. */
export function useMyBookings(params?: PaginationParams, options?: SpwigQueryOptions<PaginatedResponse<Booking>>) {
  const client = useSpwig();
  return useQuery<PaginatedResponse<Booking>, SpwigError>({
    queryKey: spwigKeys.catalog.bookings.myBookings(params as Record<string, unknown>),
    queryFn: () => client.catalog.bookings.myBookings(params),
    ...options,
  });
}

/** Fetch a specific booking by ID. */
export function useBooking(id: number, options?: SpwigQueryOptions<Booking>) {
  const client = useSpwig();
  return useQuery<Booking, SpwigError>({
    queryKey: spwigKeys.catalog.bookings.detail(id),
    queryFn: () => client.catalog.bookings.get(id),
    enabled: id > 0,
    ...options,
  });
}

/** Cancel a booking. */
export function useCancelBooking(options?: SpwigMutationOptions<void, number>) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<void, SpwigError, number>({
    mutationFn: (id) => client.catalog.bookings.cancel(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.catalog.bookings.myBookings() });
    },
    ...options,
  });
}

/** Reschedule a booking. */
export function useRescheduleBooking(
  options?: SpwigMutationOptions<Booking, { id: number; data: BookingRescheduleInput }>,
) {
  const client = useSpwig();
  const queryClient = useQueryClient();
  return useMutation<Booking, SpwigError, { id: number; data: BookingRescheduleInput }>({
    mutationFn: ({ id, data }) => client.catalog.bookings.reschedule(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: spwigKeys.catalog.bookings.myBookings() });
    },
    ...options,
  });
}

// ─── Licenses ─────────────────────────────────────────────────────────────────

/** Validate a license key. */
export function useValidateLicense(options?: SpwigMutationOptions<LicenseInfo, string>) {
  const client = useSpwig();
  return useMutation<LicenseInfo, SpwigError, string>({
    mutationFn: (key) => client.catalog.licenses.validate(key),
    ...options,
  });
}

/** Activate a license on a device. */
export function useActivateLicense(options?: SpwigMutationOptions<LicenseInfo, LicenseActivation>) {
  const client = useSpwig();
  return useMutation<LicenseInfo, SpwigError, LicenseActivation>({
    mutationFn: (data) => client.catalog.licenses.activate(data),
    ...options,
  });
}

// ─── Recommendations & Filters ────────────────────────────────────────────────

/** Fetch product recommendations. */
export function useRecommendations(params?: Record<string, unknown>, options?: SpwigQueryOptions<Product[]>) {
  const client = useSpwig();
  return useQuery<Product[], SpwigError>({
    queryKey: spwigKeys.catalog.recommendations,
    queryFn: () => client.catalog.getRecommendations(params),
    ...options,
  });
}

/** Fetch available catalog filter options. */
export function useCatalogFilters(options?: SpwigQueryOptions<Record<string, unknown>>) {
  const client = useSpwig();
  return useQuery<Record<string, unknown>, SpwigError>({
    queryKey: spwigKeys.catalog.filters,
    queryFn: () => client.catalog.getFilters(),
    staleTime: 5 * 60_000,
    ...options,
  });
}

// ─── Notify Me ───────────────────────────────────────────────────────────────

/** Subscribe for stock notification when a product becomes available. */
export function useNotifyMe(options?: SpwigMutationOptions<void, { slug: string; email: string }>) {
  const client = useSpwig();
  return useMutation<void, SpwigError, { slug: string; email: string }>({
    mutationFn: ({ slug, email }) => client.catalog.products.notifyMe(slug, email),
    ...options,
  });
}

// ─── Additional Booking Hooks ────────────────────────────────────────────────

/** Check if a specific booking slot is available. */
export function useCheckBooking(
  options?: SpwigMutationOptions<{ available: boolean; message?: string }, { slug: string; data: BookingCheckInput }>,
) {
  const client = useSpwig();
  return useMutation<{ available: boolean; message?: string }, SpwigError, { slug: string; data: BookingCheckInput }>({
    mutationFn: ({ slug, data }) => client.catalog.bookings.check(slug, data),
    ...options,
  });
}

/** Fetch resource availability for a bookable product. */
export function useBookingResourceAvailability(slug: string, options?: SpwigQueryOptions<BookingResource[]>) {
  const client = useSpwig();
  return useQuery<BookingResource[], SpwigError>({
    queryKey: [...spwigKeys.catalog.bookings.availability(slug), 'resources'],
    queryFn: () => client.catalog.bookings.getResourceAvailability(slug),
    enabled: !!slug,
    ...options,
  });
}

/** Fetch a specific booking resource. */
export function useBookingResource(slug: string, resourceId: number, options?: SpwigQueryOptions<BookingResource>) {
  const client = useSpwig();
  return useQuery<BookingResource, SpwigError>({
    queryKey: [...spwigKeys.catalog.bookings.availability(slug), 'resource', resourceId],
    queryFn: () => client.catalog.bookings.getResource(slug, resourceId),
    enabled: !!slug && resourceId > 0,
    ...options,
  });
}

/** Join the waitlist for a fully-booked slot. */
export function useJoinBookingWaitlist(
  options?: SpwigMutationOptions<void, { slug: string; email: string; date: string; slot_id?: string }>,
) {
  const client = useSpwig();
  return useMutation<void, SpwigError, { slug: string; email: string; date: string; slot_id?: string }>({
    mutationFn: ({ slug, ...data }) => client.catalog.bookings.joinWaitlist(slug, data),
    ...options,
  });
}

// ─── Additional License Hooks ────────────────────────────────────────────────

/** Deactivate a license from a device (catalog-level). */
export function useDeactivateCatalogLicense(options?: SpwigMutationOptions<LicenseInfo, LicenseActivation>) {
  const client = useSpwig();
  return useMutation<LicenseInfo, SpwigError, LicenseActivation>({
    mutationFn: (data) => client.catalog.licenses.deactivate(data),
    ...options,
  });
}

/** Get information about a license key. */
export function useLicenseInfo(key: string, options?: SpwigQueryOptions<LicenseInfo>) {
  const client = useSpwig();
  return useQuery<LicenseInfo, SpwigError>({
    queryKey: ['catalog', 'licenses', 'info', key],
    queryFn: () => client.catalog.licenses.getInfo(key),
    enabled: !!key,
    ...options,
  });
}

// ─── Stats, Pickup Locations, Gift Cards ─────────────────────────────────────

/** Fetch catalog statistics. */
export function useCatalogStats(options?: SpwigQueryOptions<Record<string, unknown>>) {
  const client = useSpwig();
  return useQuery<Record<string, unknown>, SpwigError>({
    queryKey: ['catalog', 'stats'],
    queryFn: () => client.catalog.getStats(),
    staleTime: 5 * 60_000,
    ...options,
  });
}

/** Fetch pickup locations (warehouses). */
export function usePickupLocations(options?: SpwigQueryOptions<unknown[]>) {
  const client = useSpwig();
  return useQuery<unknown[], SpwigError>({
    queryKey: ['catalog', 'pickup-locations'],
    queryFn: () => client.catalog.getPickupLocations(),
    staleTime: 10 * 60_000,
    ...options,
  });
}

/** Check a gift card balance. */
export function useCheckGiftCardBalance(
  options?: SpwigMutationOptions<{ balance: string; currency: string }, string>,
) {
  const client = useSpwig();
  return useMutation<{ balance: string; currency: string }, SpwigError, string>({
    mutationFn: (code) => client.catalog.checkGiftCardBalance(code),
    ...options,
  });
}
