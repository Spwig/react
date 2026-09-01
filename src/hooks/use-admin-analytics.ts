import { useQuery, useMutation } from '@tanstack/react-query';
import type {
  DashboardAnalytics,
  QuickStats,
  SalesKPI,
  AnalyticsPeriod,
  TopProduct,
  TopProductsParams,
  SalesComparison,
  DailyStats,
  DailyStatsPeriod,
  ProductAnalyticsResponse,
  ProductAnalyticsParams,
  CustomerAnalyticsResponse,
  CustomerAnalyticsParams,
  CategoryAnalyticsResponse,
  CategoryAnalyticsParams,
  BrandAnalyticsResponse,
  BrandAnalyticsParams,
  EnhancedComparisonResponse,
  ComparisonParams,
  AnalyticsExportParams,
  TrafficAnalytics,
  TrafficParams,
  AttributionData,
  AttributionParams,
  BlobResponse,
  SpwigError,
} from '@spwig/sdk';
import { useSpwig } from '../context.js';
import { spwigKeys } from '../query-keys.js';
import type { SpwigQueryOptions, SpwigMutationOptions } from '../types.js';

/** Fetch complete dashboard analytics. */
export function useAdminDashboard(options?: SpwigQueryOptions<DashboardAnalytics>) {
  const client = useSpwig();
  return useQuery<DashboardAnalytics, SpwigError>({
    queryKey: spwigKeys.admin.analytics.dashboard,
    queryFn: () => client.admin.analytics.getDashboard(),
    ...options,
  });
}

/** Fetch quick stats for dashboard header. */
export function useAdminQuickStats(options?: SpwigQueryOptions<QuickStats>) {
  const client = useSpwig();
  return useQuery<QuickStats, SpwigError>({
    queryKey: spwigKeys.admin.analytics.quickStats,
    queryFn: () => client.admin.analytics.getQuickStats(),
    ...options,
  });
}

/** Fetch sales KPIs for a specific period. */
export function useAdminSalesKpi(period?: AnalyticsPeriod, options?: SpwigQueryOptions<SalesKPI>) {
  const client = useSpwig();
  return useQuery<SalesKPI, SpwigError>({
    queryKey: spwigKeys.admin.analytics.salesKpi(period),
    queryFn: () => client.admin.analytics.getSalesKpi(period),
    ...options,
  });
}

/** Fetch top selling products. */
export function useAdminTopProducts(params?: TopProductsParams, options?: SpwigQueryOptions<TopProduct[]>) {
  const client = useSpwig();
  return useQuery<TopProduct[], SpwigError>({
    queryKey: spwigKeys.admin.analytics.topProducts(params as Record<string, unknown>),
    queryFn: () => client.admin.analytics.getTopProducts(params),
    ...options,
  });
}

/** Fetch sales comparison with previous period. */
export function useAdminSalesComparison(
  period?: 'today' | '7_days',
  options?: SpwigQueryOptions<SalesComparison>,
) {
  const client = useSpwig();
  return useQuery<SalesComparison, SpwigError>({
    queryKey: spwigKeys.admin.analytics.salesComparison(period),
    queryFn: () => client.admin.analytics.getSalesComparison(period),
    ...options,
  });
}

/** Fetch daily stats breakdown for chart display. */
export function useAdminDailyStats(period?: DailyStatsPeriod, options?: SpwigQueryOptions<DailyStats>) {
  const client = useSpwig();
  return useQuery<DailyStats, SpwigError>({
    queryKey: spwigKeys.admin.analytics.dailyStats(period),
    queryFn: () => client.admin.analytics.getDailyStats(period),
    ...options,
  });
}

/** Fetch product-level performance analytics for a date range. */
export function useAdminProductAnalytics(
  params: ProductAnalyticsParams,
  options?: SpwigQueryOptions<ProductAnalyticsResponse>,
) {
  const client = useSpwig();
  return useQuery<ProductAnalyticsResponse, SpwigError>({
    queryKey: spwigKeys.admin.analytics.productAnalytics(params as Record<string, unknown>),
    queryFn: () => client.admin.analytics.getProductAnalytics(params),
    ...options,
  });
}

/** Fetch customer analytics for a date range. */
export function useAdminCustomerAnalytics(
  params: CustomerAnalyticsParams,
  options?: SpwigQueryOptions<CustomerAnalyticsResponse>,
) {
  const client = useSpwig();
  return useQuery<CustomerAnalyticsResponse, SpwigError>({
    queryKey: spwigKeys.admin.analytics.customerAnalytics(params as Record<string, unknown>),
    queryFn: () => client.admin.analytics.getCustomerAnalytics(params),
    ...options,
  });
}

/** Fetch revenue and sales breakdown per category. */
export function useAdminCategoryAnalytics(
  params: CategoryAnalyticsParams,
  options?: SpwigQueryOptions<CategoryAnalyticsResponse>,
) {
  const client = useSpwig();
  return useQuery<CategoryAnalyticsResponse, SpwigError>({
    queryKey: spwigKeys.admin.analytics.categoryAnalytics(params as Record<string, unknown>),
    queryFn: () => client.admin.analytics.getCategoryAnalytics(params),
    ...options,
  });
}

/** Fetch revenue and sales breakdown per brand. */
export function useAdminBrandAnalytics(
  params: BrandAnalyticsParams,
  options?: SpwigQueryOptions<BrandAnalyticsResponse>,
) {
  const client = useSpwig();
  return useQuery<BrandAnalyticsResponse, SpwigError>({
    queryKey: spwigKeys.admin.analytics.brandAnalytics(params as Record<string, unknown>),
    queryFn: () => client.admin.analytics.getBrandAnalytics(params),
    ...options,
  });
}

/** Fetch enhanced sales comparison between two date ranges. */
export function useAdminComparison(
  params?: ComparisonParams,
  options?: SpwigQueryOptions<EnhancedComparisonResponse>,
) {
  const client = useSpwig();
  return useQuery<EnhancedComparisonResponse, SpwigError>({
    queryKey: spwigKeys.admin.analytics.comparison(params as Record<string, unknown>),
    queryFn: () => client.admin.analytics.getComparison(params),
    ...options,
  });
}

/**
 * Fetch combined web traffic analytics: visitor overview, daily trends, top
 * pages, geographic distribution, and referrers. Reachable by a merchant API
 * token holding the `analytics.traffic` scope.
 */
export function useAdminTraffic(params?: TrafficParams, options?: SpwigQueryOptions<TrafficAnalytics>) {
  const client = useSpwig();
  return useQuery<TrafficAnalytics, SpwigError>({
    queryKey: spwigKeys.admin.analytics.traffic(params as Record<string, unknown>),
    queryFn: () => client.admin.analytics.getTraffic(params),
    ...options,
  });
}

/**
 * Campaign Studio revenue attribution — `totals` (attributed revenue, orders,
 * average touches) for the window, plus per-campaign and per-journey breakdowns
 * under the selected attribution model. (Spwig 1.8.0)
 */
export function useAdminAttribution(params?: AttributionParams, options?: SpwigQueryOptions<AttributionData>) {
  const client = useSpwig();
  return useQuery<AttributionData, SpwigError>({
    queryKey: spwigKeys.admin.analytics.attribution(params as Record<string, unknown>),
    queryFn: () => client.admin.analytics.getAttribution(params),
    ...options,
  });
}

/** Export analytics report as CSV or PDF. Returns binary file data. */
export function useAdminExportReport(options?: SpwigMutationOptions<BlobResponse, AnalyticsExportParams>) {
  const client = useSpwig();
  return useMutation<BlobResponse, SpwigError, AnalyticsExportParams>({
    mutationFn: (params) => client.admin.analytics.exportReport(params),
    ...options,
  });
}
