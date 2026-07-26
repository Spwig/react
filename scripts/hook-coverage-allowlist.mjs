/**
 * Reviewed registry of SDK methods that @spwig/react intentionally or not-yet
 * wraps with a hook. The hook-coverage gate (src/hook-coverage.test.ts) passes
 * as long as every uncovered SDK method is listed here. A NEW uncovered method
 * fails the build. Delete a line when you add its hook; add one (with a reason)
 * when you knowingly skip a method.
 *
 * Regenerate the raw list with:  node scripts/hook-coverage.mjs
 */

/**
 * INTENTIONAL — surfaces a React storefront/admin app does not drive as hooks.
 *   pos.*      — the POS terminal surface; consumed by the native POS client,
 *                not React Query hooks.
 *   webhooks.* — webhook endpoint management + signature verification; these
 *                run server-side, not in a browser React tree.
 */
const INTENTIONAL = [
  "pos.auth.refresh",
  "pos.cart.addItem",
  "pos.catalog.getProduct",
  "pos.catalog.listCategories",
  "pos.catalog.listProducts",
  "pos.catalog.lookupBarcode",
  "pos.checkout.card",
  "pos.checkout.cash",
  "pos.checkout.checkGiftCardBalance",
  "pos.checkout.giftCard",
  "pos.checkout.splitTender",
  "pos.checkout.terminalCard",
  "pos.customers.create",
  "pos.customers.get",
  "pos.customers.search",
  "pos.inventory.adjust",
  "pos.inventory.get",
  "pos.inventory.getAllLocations",
  "pos.inventory.list",
  "pos.orders.getCashiers",
  "pos.orders.getReceipt",
  "pos.orders.getReceiptStatus",
  "pos.orders.sendReceipt",
  "pos.orders.void",
  "pos.shifts.cashMovement",
  "pos.shifts.close",
  "pos.shifts.getCurrent",
  "pos.shifts.open",
  "pos.sync.getStatus",
  "pos.sync.getVersion",
  "pos.sync.syncCustomers",
  "pos.sync.syncOrders",
  "pos.sync.syncProducts",
  "pos.sync.syncStockAdjustments",
  "pos.sync.uploadOfflineTransactions",
  "pos.terminals.displayPairing",
  "pos.terminals.getConfig",
  "pos.terminals.getManagers",
  "pos.terminals.getPromoSlides",
  "pos.terminals.getReceiptTemplate",
  "pos.terminals.heartbeat",
  "pos.terminals.logLockEvent",
  "pos.terminals.register",
  "pos.terminals.registerStaffCard",
  "pos.terminals.removeStaffCard",
  "pos.terminals.setStaffPin",
  "pos.terminals.verifyUnlockCard",
  "pos.terminals.verifyUnlockPin",
  "webhooks.createEndpoint",
  "webhooks.deleteEndpoint",
  "webhooks.getDelivery",
  "webhooks.getDocs",
  "webhooks.getEndpoint",
  "webhooks.getEndpointStats",
  "webhooks.listDeliveries",
  "webhooks.listEndpoints",
  "webhooks.listEvents",
  "webhooks.resetFailures",
  "webhooks.retryDelivery",
  "webhooks.rotateSecret",
  "webhooks.testEndpoint",
  "webhooks.updateEndpoint",
];

/**
 * DEFERRED — real hook gaps, not decisions. Notably wallet.getBalance /
 * wallet.listTransactions: the 1.7.0 CUSTOMER store-credit surface has no
 * React hook yet (only the admin-wallets hook exists). Add hooks and remove
 * the lines as you go.
 */
const DEFERRED = [
  "addressService.health",
  "admin.auth.ssoMobileAuthorize",
  "admin.auth.ssoMobileCallback",
  "admin.auth.ssoMobileToken",
  "admin.brands.bulkCreate",
  "admin.categories.bulkCreate",
  "admin.media.getUploadProgress",
  "admin.pages.getLinkSources",
  "admin.pages.searchProducts",
  "admin.vouchers.getRestriction",
  "customizer.uploadImage",
  "shipping.getTrackingEvents",
  "social.trackShareAnonymous",
  "wallet.getBalance",
  "wallet.listTransactions",
];

export const UNHOOKED = new Set([...INTENTIONAL, ...DEFERRED]);
