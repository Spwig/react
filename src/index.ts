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
  useTrackProductView,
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
  useAttachSubscriptionToken,
  useEmptyCartRecommendations,
} from './hooks/use-cart.js';

// Checkout hooks
export {
  useCheckoutSession,
  useSetContact,
  useSetShippingAddress,
  useSetBillingAddress,
  useShippingMethods,
  useSelectShippingMethod,
  usePaymentProviders,
  useSelectPaymentMethod,
  useValidateCheckout,
  useCompleteCheckout,
  // Tenders (gift card / store credit). Defined in 2.0.0 but never exported
  // from the package root — unreachable until now.
  useCheckoutTenders,
  useAddGiftCardTender,
  useAddWalletTender,
  useRemoveTender,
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
  useSetRegion,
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
  useBeginSubscriptionTokenSetup,
} from './hooks/use-subscriptions.js';

// GeoIP hooks
export {
  useGeoLocation,
  useCurrencySuggestion,
  useLanguageSuggestion,
  useCountries,
  useSetGeoPreference,
  useReportGeoCorrection,
  useTrackPageView,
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

// Admin Auth hooks
export {
  useAdminLogin,
  useAdminVerify2fa,
  useAdminRefreshToken,
  useAdminLogout,
  useAdminProfile,
  useAdminRequestPasswordReset,
  useAdminConfirmPasswordReset,
  useAdminSsoConfig,
} from './hooks/use-admin-auth.js';

// Admin Analytics hooks
export {
  useAdminDashboard,
  useAdminQuickStats,
  useAdminSalesKpi,
  useAdminTopProducts,
  useAdminSalesComparison,
  useAdminDailyStats,
  useAdminProductAnalytics,
  useAdminCustomerAnalytics,
  useAdminCategoryAnalytics,
  useAdminBrandAnalytics,
  useAdminComparison,
  useAdminTraffic,
  useAdminAttribution,
  useAdminExportReport,
} from './hooks/use-admin-analytics.js';

// Admin Orders hooks
export {
  useAdminOrders,
  useAdminOrderCounts,
  useAdminOrder,
  useAdminUpdateOrderStatus,
  useAdminUpdateTracking,
  useAdminCancelOrder,
  useAdminRefundOrder,
  useAdminOrderNotes,
  useAdminAddOrderNote,
  useAdminInvoicePdf,
  useAdminPackingSlipPdf,
  useAdminPickListPdf,
  useAdminBatchDocuments,
} from './hooks/use-admin-orders.js';

// Admin Products hooks
export {
  useAdminProducts,
  useAdminProductCounts,
  useAdminProduct,
  useAdminProductBySku,
  useAdminLowStockProducts,
  useAdminWarehouses,
  useAdminCreateProduct,
  useAdminUpdateProduct,
  useAdminDeleteProduct,
  useAdminAdjustStock,
  useAdminUpdateProductStatus,
  useAdminUploadProductImage,
  useAdminReorderImages,
  useAdminDeleteProductImage,
  useAdminSetPrimaryImage,
  useAdminProductVariants,
  useAdminCreateVariant,
  useAdminUpdateVariant,
  useAdminDeleteVariant,
  useAdminAttributes,
  useAdminCreateAttribute,
  useAdminAssignAttributes,
} from './hooks/use-admin-products.js';

// Admin Categories hooks
export {
  useAdminCategories,
  useAdminCategory,
  useAdminCreateCategory,
  useAdminUpdateCategory,
  useAdminDeleteCategory,
  useAdminUploadCategoryImage,
  useAdminDeleteCategoryImage,
  useAdminUploadCategoryBanner,
  useAdminDeleteCategoryBanner,
} from './hooks/use-admin-categories.js';

// Admin Brands hooks
export {
  useAdminBrands,
  useAdminBrand,
  useAdminCreateBrand,
  useAdminUpdateBrand,
  useAdminDeleteBrand,
} from './hooks/use-admin-brands.js';

// Admin Messages hooks
export {
  useAdminMessages,
  useAdminMessageCounts,
  useAdminUnreadCount,
  useAdminMessage,
  useAdminUpdateMessageStatus,
  useAdminReplyToMessage,
} from './hooks/use-admin-messages.js';

// Admin Settings hooks
export {
  useAdminSettings,
  useAdminLanguages,
  useAdminDevices,
  useAdminRegisterDevice,
  useAdminUnregisterDevice,
  useAdminUpdatePushToken,
  useAdminUpdateNotifications,
  useAdminSessions,
  useAdminRevokeSession,
  useAdminBranding,
  useAdminUpdateBranding,
  useAdminUploadLogo,
} from './hooks/use-admin-settings.js';

// Admin Wallets hooks
export {
  useAdminWallets,
  useAdminWallet,
  useAdminCreditWallet,
  useAdminDebitWallet,
  useAdminAdjustWallet,
  useAdminFreezeWallet,
  useAdminTransactions,
  useAdminTransaction,
} from './hooks/use-admin-wallets.js';

// Admin Staff hooks
export {
  useAdminStaff,
  useAdminInviteStaff,
  useAdminUpdateStaff,
  useAdminDeleteStaff,
} from './hooks/use-admin-staff.js';

// Admin Roles hooks
export {
  useAdminRoles,
  useAdminCreateRole,
  useAdminUpdateRole,
  useAdminDeleteRole,
  useAdminPermissions,
} from './hooks/use-admin-roles.js';

// Admin Inventory hooks
export {
  useAdminInventoryDashboard,
  useAdminLowStock,
  useAdminStockVelocity,
  useAdminStockMovements,
  useAdminReorderSuggestions,
  useAdminInventorySettings,
  useAdminUpdateInventorySettings,
} from './hooks/use-admin-inventory.js';

// Admin Bulk Operations hooks
export {
  useAdminBulkStockAdjust,
  useAdminBulkPriceUpdate,
  useAdminBulkAssignCategory,
  useAdminBulkAssignTags,
  useAdminBulkUpdateSale,
  useAdminBulkOrderStatus,
  useAdminBulkFulfill,
} from './hooks/use-admin-bulk.js';

// Vouchers & Gift Cards hooks
export {
  useValidateVoucher,
  useVoucher,
  useVouchers,
  useCheckGiftCardBalance as useCheckGiftCardBalanceMutation,
  useGiftCards,
  useGiftCard,
  useAppliedVouchers,
  useCheckVoucherEligibility,
  useCalculateVoucherDiscount,
} from './hooks/use-vouchers.js';

// Shipping & Tracking hooks
export {
  useShipments,
  useShipment,
  useOrderShipments,
  useShipmentTracking,
  useCarriers,
  useCarrier,
} from './hooks/use-shipping.js';

// Tax hooks
export {
  useTaxRates,
  useTaxRate,
  useCalculateTax,
  useTaxRatesByCountry,
  useTaxPresets,
} from './hooks/use-tax.js';

// Health hooks
export {
  useHealthCheck,
  useDetailedHealth,
  useLivenessProbe,
  useReadinessProbe,
} from './hooks/use-health.js';

// Admin Vouchers hooks
export {
  useAdminVouchers,
  useAdminVoucher,
  useAdminCreateVoucher,
  useAdminVoucherUsageStats,
  useAdminBulkGenerateVouchers,
  useAdminVoucherUsage,
  useAdminGiftCards,
  useAdminGiftCard,
  useAdminCreateGiftCard,
  useAdminVoucherRestrictions,
} from './hooks/use-admin-vouchers.js';

// Admin Shipping hooks
export {
  useAdminCarriers,
  useAdminCarrier,
  useAdminCreateCarrier,
  useAdminUpdateCarrier,
  useAdminDeleteCarrier,
  useAdminShipments,
  useAdminShipment,
  useAdminCreateShipment,
  useAdminUpdateShipment,
  useAdminShipmentTracking,
  useAdminShippingProviders,
  useAdminCreateShippingProvider,
  useAdminTestShippingProvider,
} from './hooks/use-admin-shipping.js';

// Admin Pages hooks
export {
  useAdminPage,
  useAdminPageSettings,
  useAdminUpdatePageSettings,
  useAdminCapturePageThumbnail,
  useAdminPageElements,
  useAdminPageElement,
  useAdminElementConfig,
  useAdminCreatePageElement,
  useAdminUpdatePageElement,
  useAdminDeletePageElement,
  useAdminReorderPageElements,
  useAdminPageVersions,
  useAdminSavePageDraft,
  useAdminPublishPage,
  useAdminRevertPage,
  useAdminVisibilityRules,
  useAdminRuleGroups,
} from './hooks/use-admin-pages.js';

// Admin Media hooks
export {
  useAdminMediaAssets,
  useAdminMediaAsset,
  useAdminUploadMediaAsset,
  useAdminUpdateMediaAsset,
  useAdminDeleteMediaAsset,
  useAdminMediaFolders,
  useAdminMediaFolder,
  useAdminCreateMediaFolder,
  useAdminUpdateMediaFolder,
  useAdminDeleteMediaFolder,
  useAdminMediaTags,
  useAdminMediaJobs,
  useAdminMediaJob,
} from './hooks/use-admin-media.js';

// Admin Menus hooks
export {
  useAdminMenus,
  useAdminMenu,
  useAdminCreateMenu,
  useAdminUpdateMenu,
  useAdminDeleteMenu,
  useAdminMenuPreview,
  useAdminSaveMenuStructure,
  useAdminMenuItems,
  useAdminMenuItem,
  useAdminCreateMenuItem,
  useAdminUpdateMenuItem,
  useAdminDeleteMenuItem,
  useAdminReorderMenuItems,
  useAdminMenuSources,
  useAdminMenuTokens,
} from './hooks/use-admin-menus.js';

// Admin Currencies hooks
export {
  useAdminCurrencies,
  useAdminActiveCurrencies,
  useAdminActivateCurrencies,
  useAdminDeactivateCurrencies,
  useAdminReorderCurrencies,
  useAdminUpdateCurrency,
  useAdminBulkUpdateCurrencies,
} from './hooks/use-admin-currencies.js';
