// Provider and context
export { SpwigProvider, type SpwigProviderProps } from './provider.js';
export { useSpwig, type SpwigContextValue } from './context.js';

// Query keys (for SSR prefetching and manual cache operations)
export { spwigKeys } from './query-keys.js';

// Shared types
export type { SpwigQueryOptions, SpwigMutationOptions, SpwigInfiniteQueryOptions } from './types.js';

// Auth hooks
export {
  useLogin,
  useRegister,
  useLogout,
  useRequestPasswordReset,
  useConfirmPasswordReset,
  useConvertGuest,
  useSocialProviders,
  useCreationContext,
  useSendSmsVerification,
  useVerifySmsCode,
  useResendSmsVerification,
} from './hooks/use-auth.js';

// Catalog hooks
export {
  useProducts,
  useProduct,
  useInfiniteProducts,
  useProductStock,
  useProductAvailability,
  useCategories,
  useCategory,
  useBrands,
  useBrand,
  useCollections,
  useCollection,
  useReviews,
  useCreateReview,
  useBookingAvailability,
  useBookingSlots,
  useMyBookings,
  useBooking,
  useCancelBooking,
  useRescheduleBooking,
  useValidateLicense,
  useActivateLicense,
  useRecommendations,
  useCatalogFilters,
  useNotifyMe,
  useCheckBooking,
  useBookingResourceAvailability,
  useBookingResource,
  useJoinBookingWaitlist,
  useDeactivateCatalogLicense,
  useLicenseInfo,
  useCatalogStats,
  usePickupLocations,
  useCheckGiftCardBalance,
} from './hooks/use-catalog.js';

// Cart hooks
export {
  useCart,
  useCartSummary,
  useAddToCart,
  useUpdateCartItem,
  useRemoveCartItem,
  useClearCart,
  useApplyVoucher,
  useRemoveVoucher,
  useEmptyCartRecommendations,
} from './hooks/use-cart.js';

// Checkout hooks
export {
  useCheckoutSession,
  useSetShippingAddress,
  useSetBillingAddress,
  useShippingMethods,
  useSelectShippingMethod,
  usePaymentProviders,
  useSelectPaymentMethod,
  useValidateCheckout,
  useCompleteCheckout,
} from './hooks/use-checkout.js';

// Order hooks
export {
  useOrders,
  useOrder,
  useReturns,
  useReturn,
  useCreateReturn,
} from './hooks/use-orders.js';

// Account hooks
export {
  useProfile,
  useUpdateProfile,
  useAddresses,
  useAddress,
  useCreateAddress,
  useUpdateAddress,
  useDeleteAddress,
  useCommunicationPreferences,
  useUpdateCommunicationPreference,
  useExportPreferences,
  useUpdatePreferences,
  useRefreshMetrics,
  useBulkUpdateCommunicationPreferences,
  useUnsubscribeAll,
} from './hooks/use-account.js';

// Search hooks
export {
  useSearch,
  useAutocomplete,
  useTrending,
  useTrackSearchClick,
  useSearchSettings,
  useSearchCorrections,
  useSearchEngines,
} from './hooks/use-search.js';

// Store hooks
export {
  useStoreInfo,
  useStoreContact,
  useStoreSocial,
  useStoreCurrencies,
  useStoreCurrency,
  useStoreBasicInfo,
  useStorePaymentMethods,
  useStoreShippingInfo,
  useSetCurrency,
} from './hooks/use-store.js';

// Loyalty hooks
export {
  useLoyaltyStatus,
  useLoyaltyProgress,
  useLoyaltyTiers,
  useLoyaltyRewards,
  useLoyaltyHistory,
  useLoyaltyBadges,
  useEarningRules,
  useRedeemReward,
  useLoyaltyRedemptions,
} from './hooks/use-loyalty.js';

// Wishlist hooks
export {
  useWishlist,
  useAddToWishlist,
  useRemoveFromWishlist,
} from './hooks/use-wishlist.js';

// Payments hooks
export {
  useCreatePaymentIntent,
  usePaymentIntent,
  useConfirmPaymentIntent,
  useCancelPaymentIntent,
  useSavedPaymentMethods,
  useDeletePaymentMethod,
  useSetDefaultPaymentMethod,
  useCreatePaymentMethod,
} from './hooks/use-payments.js';

// Blog hooks
export {
  useBlogPosts,
  useBlogPost,
  useInfiniteBlogPosts,
  useBlogCategories,
  useBlogTags,
  useBlogSettings,
  useBlogSubscribe,
  useBlogCategory,
  useBlogTag,
  useVerifyBlogSubscription,
  useUnsubscribeBlog,
  useBlogPreferences,
} from './hooks/use-blog.js';

// Announcements hooks
export {
  useAnnouncements,
  useAnnouncement,
} from './hooks/use-announcements.js';

// Pages hooks
export {
  useLegalPages,
  usePageByType,
  usePageBySlug,
} from './hooks/use-pages.js';

// Forms hooks
export {
  useForm,
  useSubmitForm,
  useSavePartialForm,
  useUploadFormFile,
} from './hooks/use-forms.js';

// Messages hooks
export {
  useMessages,
  useMessage,
  useContactSubjects,
  useSubmitContactForm,
} from './hooks/use-messages.js';

// Subscriptions hooks
export {
  useSubscriptionPlans,
  useSubscriptionPlan,
  useSubscriptions,
  useSubscription,
  useCreateSubscription,
  useCancelSubscription,
} from './hooks/use-subscriptions.js';

// GeoIP hooks
export {
  useGeoLocation,
  useCurrencySuggestion,
  useLanguageSuggestion,
  useCountries,
  useSetGeoPreference,
  useReportGeoCorrection,
} from './hooks/use-geoip.js';

// Recently Viewed hooks
export { useRecentlyViewed } from './hooks/use-recently-viewed.js';

// Customizer hooks
export {
  useCustomizerConfig,
  useClipart,
  useCustomizerFonts,
  useCustomizerTemplates,
  useSavedDesigns,
  useSavedDesign,
  useSaveDesign,
  useDeleteDesign,
  useCalculateCustomizerPrice,
  usePrepareForCart,
} from './hooks/use-customizer.js';

// Customer hooks
export {
  useCustomerDashboard,
  useCustomerStats,
  useCustomerInsights,
  useDigitalProducts,
  useDownloadLink,
  useLicenses,
  useActivateLicense as useActivateDigitalLicense,
  useDeactivateLicense,
  useCustomerFavorites,
  useCustomerRecommendations,
  useLifetimeValue,
  useCustomerLoyaltyStatus,
  useCustomerSavings,
} from './hooks/use-customer.js';

// Address Service hooks
export {
  useAddressAutocomplete,
  useValidateAddress,
  useNormalizeAddress,
  useEnhanceAddress,
  useReverseGeocode,
} from './hooks/use-address-service.js';

// Referrals hooks
export {
  useReferralProgram,
  useMyReferrals,
  useReferralRewards,
  useTrackReferralClick,
} from './hooks/use-referrals.js';

// Affiliate hooks
export {
  useAffiliatePrograms,
  useAffiliateProgram,
  useJoinAffiliate,
  useAffiliateLinks,
  useCreateAffiliateLink,
  useAffiliateCommissions,
  useAffiliatePayouts,
  useAffiliate,
  useAffiliateLink,
  useAffiliateCommission,
  useAffiliatePayout,
} from './hooks/use-affiliate.js';

// Social hooks
export {
  useShareCounts,
  useUserShares,
  useTrackShare,
} from './hooks/use-social.js';
