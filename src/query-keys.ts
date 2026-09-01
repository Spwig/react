/** Centralized query key factory for all Spwig API queries. */
export const spwigKeys = {
  catalog: {
    all: ['catalog'] as const,
    products: {
      all: ['catalog', 'products'] as const,
      list: (params?: Record<string, unknown>) => ['catalog', 'products', 'list', params ?? {}] as const,
      detail: (slug: string) => ['catalog', 'products', 'detail', slug] as const,
      stock: (slug: string) => ['catalog', 'products', 'stock', slug] as const,
      availability: (slug: string) => ['catalog', 'products', 'availability', slug] as const,
    },
    categories: {
      all: ['catalog', 'categories'] as const,
      list: (params?: Record<string, unknown>) => ['catalog', 'categories', 'list', params ?? {}] as const,
      detail: (idOrSlug: string | number) => ['catalog', 'categories', 'detail', idOrSlug] as const,
    },
    brands: {
      all: ['catalog', 'brands'] as const,
      list: (params?: Record<string, unknown>) => ['catalog', 'brands', 'list', params ?? {}] as const,
      detail: (idOrSlug: string | number) => ['catalog', 'brands', 'detail', idOrSlug] as const,
    },
    collections: {
      all: ['catalog', 'collections'] as const,
      list: (params?: Record<string, unknown>) => ['catalog', 'collections', 'list', params ?? {}] as const,
      detail: (idOrSlug: string | number) => ['catalog', 'collections', 'detail', idOrSlug] as const,
    },
    reviews: {
      all: ['catalog', 'reviews'] as const,
      list: (params?: Record<string, unknown>) => ['catalog', 'reviews', 'list', params ?? {}] as const,
    },
    bookings: {
      availability: (slug: string) => ['catalog', 'bookings', 'availability', slug] as const,
      slots: (slug: string, params?: Record<string, unknown>) => ['catalog', 'bookings', 'slots', slug, params ?? {}] as const,
      myBookings: (params?: Record<string, unknown>) => ['catalog', 'bookings', 'my', params ?? {}] as const,
      detail: (id: number) => ['catalog', 'bookings', 'detail', id] as const,
    },
    recommendations: ['catalog', 'recommendations'] as const,
    filters: ['catalog', 'filters'] as const,
  },

  cart: {
    all: ['cart'] as const,
    current: ['cart', 'current'] as const,
    summary: ['cart', 'summary'] as const,
  },

  checkout: {
    all: ['checkout'] as const,
    session: ['checkout', 'session'] as const,
    tenders: ['spwig', 'checkout', 'tenders'] as const,
    shippingMethods: ['checkout', 'shipping-methods'] as const,
    paymentProviders: ['checkout', 'payment-providers'] as const,
  },

  auth: {
    socialProviders: ['auth', 'social-providers'] as const,
    creationContext: ['auth', 'creation-context'] as const,
  },

  account: {
    all: ['account'] as const,
    profile: ['account', 'profile'] as const,
    addresses: {
      all: ['account', 'addresses'] as const,
      list: ['account', 'addresses', 'list'] as const,
      detail: (id: number) => ['account', 'addresses', 'detail', id] as const,
    },
    preferences: ['account', 'preferences'] as const,
    communicationPreferences: ['account', 'communication-preferences'] as const,
  },

  orders: {
    all: ['orders'] as const,
    list: (params?: Record<string, unknown>) => ['orders', 'list', params ?? {}] as const,
    detail: (id: number) => ['orders', 'detail', id] as const,
    returns: {
      all: ['orders', 'returns'] as const,
      list: (params?: Record<string, unknown>) => ['orders', 'returns', 'list', params ?? {}] as const,
      detail: (id: number) => ['orders', 'returns', 'detail', id] as const,
    },
  },

  search: {
    all: ['search'] as const,
    results: (params: Record<string, unknown>) => ['search', 'results', params] as const,
    autocomplete: (query: string) => ['search', 'autocomplete', query] as const,
    trending: ['search', 'trending'] as const,
    corrections: (query: string) => ['search', 'corrections', query] as const,
    engines: ['search', 'engines'] as const,
    settings: ['search', 'settings'] as const,
  },

  store: {
    all: ['store'] as const,
    info: ['store', 'info'] as const,
    basicInfo: ['store', 'basic-info'] as const,
    contact: ['store', 'contact'] as const,
    social: ['store', 'social'] as const,
    currency: ['store', 'currency'] as const,
    paymentMethods: ['store', 'payment-methods'] as const,
    shippingInfo: ['store', 'shipping-info'] as const,
    currencies: ['store', 'currencies'] as const,
  },

  loyalty: {
    all: ['loyalty'] as const,
    status: ['loyalty', 'status'] as const,
    progress: ['loyalty', 'progress'] as const,
    tiers: ['loyalty', 'tiers'] as const,
    rewards: ['loyalty', 'rewards'] as const,
    history: (params?: Record<string, unknown>) => ['loyalty', 'history', params ?? {}] as const,
    earningRules: ['loyalty', 'earning-rules'] as const,
    badges: ['loyalty', 'badges'] as const,
  },

  wishlist: {
    all: ['wishlist'] as const,
    list: (params?: Record<string, unknown>) => ['wishlist', 'list', params ?? {}] as const,
  },

  payments: {
    all: ['payments'] as const,
    intent: (id: string) => ['payments', 'intent', id] as const,
    methods: ['payments', 'methods'] as const,
  },

  blog: {
    all: ['blog'] as const,
    posts: {
      all: ['blog', 'posts'] as const,
      list: (params?: Record<string, unknown>) => ['blog', 'posts', 'list', params ?? {}] as const,
      detail: (id: number) => ['blog', 'posts', 'detail', id] as const,
    },
    categories: {
      all: ['blog', 'categories'] as const,
      list: ['blog', 'categories', 'list'] as const,
      detail: (id: number) => ['blog', 'categories', 'detail', id] as const,
    },
    tags: {
      all: ['blog', 'tags'] as const,
      list: ['blog', 'tags', 'list'] as const,
      detail: (id: number) => ['blog', 'tags', 'detail', id] as const,
    },
    settings: ['blog', 'settings'] as const,
  },

  announcements: {
    all: ['announcements'] as const,
    active: ['announcements', 'active'] as const,
    detail: (id: number) => ['announcements', 'detail', id] as const,
  },

  pages: {
    all: ['pages'] as const,
    legal: ['pages', 'legal'] as const,
    byType: (type: string) => ['pages', 'by-type', type] as const,
    bySlug: (slug: string) => ['pages', 'by-slug', slug] as const,
  },

  forms: {
    detail: (slug: string) => ['forms', 'detail', slug] as const,
  },

  messages: {
    all: ['messages'] as const,
    list: (params?: Record<string, unknown>) => ['messages', 'list', params ?? {}] as const,
    detail: (id: number) => ['messages', 'detail', id] as const,
    contactSubjects: ['messages', 'contact-subjects'] as const,
  },

  subscriptions: {
    all: ['subscriptions'] as const,
    plans: {
      all: ['subscriptions', 'plans'] as const,
      list: (params?: Record<string, unknown>) => ['subscriptions', 'plans', 'list', params ?? {}] as const,
      detail: (id: string) => ['subscriptions', 'plans', 'detail', id] as const,
    },
    mine: {
      all: ['subscriptions', 'mine'] as const,
      list: (params?: Record<string, unknown>) => ['subscriptions', 'mine', 'list', params ?? {}] as const,
      detail: (id: string) => ['subscriptions', 'mine', 'detail', id] as const,
    },
  },

  geoip: {
    all: ['geoip'] as const,
    location: ['geoip', 'location'] as const,
    currencySuggestion: ['geoip', 'currency-suggestion'] as const,
    languageSuggestion: ['geoip', 'language-suggestion'] as const,
    countries: ['geoip', 'countries'] as const,
  },

  recentlyViewed: {
    all: ['recently-viewed'] as const,
    list: (params?: Record<string, unknown>) => ['recently-viewed', 'list', params ?? {}] as const,
  },

  customizer: {
    config: (productId: number) => ['customizer', 'config', productId] as const,
    clipart: ['customizer', 'clipart'] as const,
    fonts: ['customizer', 'fonts'] as const,
    templates: (productId: number) => ['customizer', 'templates', productId] as const,
    designs: {
      all: ['customizer', 'designs'] as const,
      list: ['customizer', 'designs', 'list'] as const,
      detail: (id: number) => ['customizer', 'designs', 'detail', id] as const,
    },
  },

  customer: {
    all: ['customer'] as const,
    dashboard: ['customer', 'dashboard'] as const,
    stats: ['customer', 'stats'] as const,
    insights: ['customer', 'insights'] as const,
    lifetimeValue: ['customer', 'lifetime-value'] as const,
    loyaltyStatus: ['customer', 'loyalty-status'] as const,
    savings: ['customer', 'savings'] as const,
    favorites: ['customer', 'favorites'] as const,
    recommendations: ['customer', 'recommendations'] as const,
    digitalProducts: ['customer', 'digital-products'] as const,
    licenses: ['customer', 'licenses'] as const,
  },

  addressService: {
    autocomplete: (query: string, params?: Record<string, unknown>) => ['address-service', 'autocomplete', query, params ?? {}] as const,
    validation: (data: Record<string, unknown>) => ['address-service', 'validation', data] as const,
  },

  referrals: {
    all: ['referrals'] as const,
    program: ['referrals', 'program'] as const,
    myReferrals: ['referrals', 'my'] as const,
    rewards: (params?: Record<string, unknown>) => ['referrals', 'rewards', params ?? {}] as const,
  },

  affiliate: {
    all: ['affiliate'] as const,
    programs: {
      all: ['affiliate', 'programs'] as const,
      list: (params?: Record<string, unknown>) => ['affiliate', 'programs', 'list', params ?? {}] as const,
      detail: (id: number) => ['affiliate', 'programs', 'detail', id] as const,
    },
    affiliateDetail: (id: number) => ['affiliate', 'detail', id] as const,
    links: {
      all: ['affiliate', 'links'] as const,
      list: (params?: Record<string, unknown>) => ['affiliate', 'links', 'list', params ?? {}] as const,
      detail: (id: number) => ['affiliate', 'links', 'detail', id] as const,
    },
    commissions: {
      all: ['affiliate', 'commissions'] as const,
      list: (params?: Record<string, unknown>) => ['affiliate', 'commissions', 'list', params ?? {}] as const,
    },
    payouts: {
      all: ['affiliate', 'payouts'] as const,
      list: (params?: Record<string, unknown>) => ['affiliate', 'payouts', 'list', params ?? {}] as const,
    },
  },

  social: {
    shareCounts: (type: string, id: number) => ['social', 'share-counts', type, id] as const,
    userShares: ['social', 'user-shares'] as const,
  },

  vouchers: {
    all: ['vouchers'] as const,
    list: (params?: Record<string, unknown>) => ['vouchers', 'list', params ?? {}] as const,
    detail: (id: number) => ['vouchers', 'detail', id] as const,
    applied: ['vouchers', 'applied'] as const,
    giftCards: {
      all: ['vouchers', 'gift-cards'] as const,
      list: (params?: Record<string, unknown>) => ['vouchers', 'gift-cards', 'list', params ?? {}] as const,
      detail: (id: number) => ['vouchers', 'gift-cards', 'detail', id] as const,
    },
  },

  shipping: {
    all: ['shipping'] as const,
    list: (params?: Record<string, unknown>) => ['shipping', 'list', params ?? {}] as const,
    detail: (id: number) => ['shipping', 'detail', id] as const,
    byOrder: (orderId: number) => ['shipping', 'by-order', orderId] as const,
    tracking: (shipmentId: number) => ['shipping', 'tracking', shipmentId] as const,
    carriers: ['shipping', 'carriers'] as const,
  },

  tax: {
    all: ['tax'] as const,
    list: (params?: Record<string, unknown>) => ['tax', 'list', params ?? {}] as const,
    detail: (id: number) => ['tax', 'detail', id] as const,
    byCountry: ['tax', 'by-country'] as const,
    presets: ['tax', 'presets'] as const,
  },

  health: {
    all: ['health'] as const,
    check: ['health', 'check'] as const,
    detailed: ['health', 'detailed'] as const,
    live: ['health', 'live'] as const,
    ready: ['health', 'ready'] as const,
  },

  admin: {
    all: ['admin'] as const,
    auth: {
      profile: ['admin', 'auth', 'profile'] as const,
      ssoConfig: ['admin', 'auth', 'sso-config'] as const,
    },
    analytics: {
      all: ['admin', 'analytics'] as const,
      dashboard: ['admin', 'analytics', 'dashboard'] as const,
      quickStats: ['admin', 'analytics', 'quick-stats'] as const,
      salesKpi: (period?: string) => ['admin', 'analytics', 'sales-kpi', period ?? ''] as const,
      topProducts: (params?: Record<string, unknown>) => ['admin', 'analytics', 'top-products', params ?? {}] as const,
      salesComparison: (period?: string) => ['admin', 'analytics', 'sales-comparison', period ?? ''] as const,
      dailyStats: (period?: string) => ['admin', 'analytics', 'daily-stats', period ?? ''] as const,
      productAnalytics: (params?: Record<string, unknown>) => ['admin', 'analytics', 'products', params ?? {}] as const,
      customerAnalytics: (params?: Record<string, unknown>) => ['admin', 'analytics', 'customers', params ?? {}] as const,
      categoryAnalytics: (params?: Record<string, unknown>) => ['admin', 'analytics', 'categories', params ?? {}] as const,
      brandAnalytics: (params?: Record<string, unknown>) => ['admin', 'analytics', 'brands', params ?? {}] as const,
      comparison: (params?: Record<string, unknown>) => ['admin', 'analytics', 'comparison', params ?? {}] as const,
      traffic: (params?: Record<string, unknown>) => ['admin', 'analytics', 'traffic', params ?? {}] as const,
      attribution: (params?: Record<string, unknown>) => ['admin', 'analytics', 'attribution', params ?? {}] as const,
    },
    orders: {
      all: ['admin', 'orders'] as const,
      list: (params?: Record<string, unknown>) => ['admin', 'orders', 'list', params ?? {}] as const,
      detail: (orderNumber: string) => ['admin', 'orders', 'detail', orderNumber] as const,
      counts: ['admin', 'orders', 'counts'] as const,
      notes: (orderNumber: string) => ['admin', 'orders', 'notes', orderNumber] as const,
    },
    products: {
      all: ['admin', 'products'] as const,
      list: (params?: Record<string, unknown>) => ['admin', 'products', 'list', params ?? {}] as const,
      detail: (id: number) => ['admin', 'products', 'detail', id] as const,
      bySku: (sku: string) => ['admin', 'products', 'by-sku', sku] as const,
      counts: ['admin', 'products', 'counts'] as const,
      lowStock: ['admin', 'products', 'low-stock'] as const,
      warehouses: ['admin', 'products', 'warehouses'] as const,
      variants: (productId: number) => ['admin', 'products', 'variants', productId] as const,
      attributes: ['admin', 'products', 'attributes'] as const,
    },
    categories: {
      all: ['admin', 'categories'] as const,
      list: (params?: Record<string, unknown>) => ['admin', 'categories', 'list', params ?? {}] as const,
      detail: (id: number) => ['admin', 'categories', 'detail', id] as const,
    },
    brands: {
      all: ['admin', 'brands'] as const,
      list: (params?: Record<string, unknown>) => ['admin', 'brands', 'list', params ?? {}] as const,
      detail: (id: number) => ['admin', 'brands', 'detail', id] as const,
    },
    messages: {
      all: ['admin', 'messages'] as const,
      list: (params?: Record<string, unknown>) => ['admin', 'messages', 'list', params ?? {}] as const,
      detail: (source: string, id: number) => ['admin', 'messages', 'detail', source, id] as const,
      counts: ['admin', 'messages', 'counts'] as const,
      unread: ['admin', 'messages', 'unread'] as const,
    },
    settings: {
      all: ['admin', 'settings'] as const,
      settings: ['admin', 'settings', 'config'] as const,
      languages: ['admin', 'settings', 'languages'] as const,
      devices: ['admin', 'settings', 'devices'] as const,
      sessions: ['admin', 'settings', 'sessions'] as const,
      branding: ['admin', 'settings', 'branding'] as const,
    },
    wallets: {
      all: ['admin', 'wallets'] as const,
      list: (params?: Record<string, unknown>) => ['admin', 'wallets', 'list', params ?? {}] as const,
      detail: (id: number) => ['admin', 'wallets', 'detail', id] as const,
      transactions: {
        all: ['admin', 'wallets', 'transactions'] as const,
        list: (params?: Record<string, unknown>) => ['admin', 'wallets', 'transactions', 'list', params ?? {}] as const,
        detail: (id: number) => ['admin', 'wallets', 'transactions', 'detail', id] as const,
      },
    },
    staff: {
      all: ['admin', 'staff'] as const,
      list: (params?: Record<string, unknown>) => ['admin', 'staff', 'list', params ?? {}] as const,
    },
    roles: {
      all: ['admin', 'roles'] as const,
      list: ['admin', 'roles', 'list'] as const,
      permissions: ['admin', 'roles', 'permissions'] as const,
    },
    inventory: {
      all: ['admin', 'inventory'] as const,
      dashboard: ['admin', 'inventory', 'dashboard'] as const,
      lowStock: (params?: Record<string, unknown>) => ['admin', 'inventory', 'low-stock', params ?? {}] as const,
      velocity: (params?: Record<string, unknown>) => ['admin', 'inventory', 'velocity', params ?? {}] as const,
      movements: (params?: Record<string, unknown>) => ['admin', 'inventory', 'movements', params ?? {}] as const,
      reorder: (params?: Record<string, unknown>) => ['admin', 'inventory', 'reorder', params ?? {}] as const,
      settings: ['admin', 'inventory', 'settings'] as const,
    },
    vouchers: {
      all: ['admin', 'vouchers'] as const,
      list: (params?: Record<string, unknown>) => ['admin', 'vouchers', 'list', params ?? {}] as const,
      detail: (id: number) => ['admin', 'vouchers', 'detail', id] as const,
      usage: (params?: Record<string, unknown>) => ['admin', 'vouchers', 'usage', params ?? {}] as const,
      restrictions: (params?: Record<string, unknown>) => ['admin', 'vouchers', 'restrictions', params ?? {}] as const,
      giftCards: {
        all: ['admin', 'vouchers', 'gift-cards'] as const,
        list: (params?: Record<string, unknown>) => ['admin', 'vouchers', 'gift-cards', 'list', params ?? {}] as const,
        detail: (id: number) => ['admin', 'vouchers', 'gift-cards', 'detail', id] as const,
      },
    },
    shipping: {
      all: ['admin', 'shipping'] as const,
      carriers: {
        all: ['admin', 'shipping', 'carriers'] as const,
        list: (params?: Record<string, unknown>) => ['admin', 'shipping', 'carriers', 'list', params ?? {}] as const,
        detail: (id: number) => ['admin', 'shipping', 'carriers', 'detail', id] as const,
      },
      shipments: {
        all: ['admin', 'shipping', 'shipments'] as const,
        list: (params?: Record<string, unknown>) => ['admin', 'shipping', 'shipments', 'list', params ?? {}] as const,
        detail: (id: number) => ['admin', 'shipping', 'shipments', 'detail', id] as const,
        tracking: (id: number) => ['admin', 'shipping', 'shipments', 'tracking', id] as const,
      },
      providers: ['admin', 'shipping', 'providers'] as const,
    },
    pages: {
      all: ['admin', 'pages'] as const,
      detail: (pageId: number) => ['admin', 'pages', 'detail', pageId] as const,
      settings: (pageId: number) => ['admin', 'pages', 'settings', pageId] as const,
      versions: (pageId: number) => ['admin', 'pages', 'versions', pageId] as const,
      elements: {
        all: ['admin', 'pages', 'elements'] as const,
        list: (params?: Record<string, unknown>) => ['admin', 'pages', 'elements', 'list', params ?? {}] as const,
        detail: (id: number) => ['admin', 'pages', 'elements', 'detail', id] as const,
      },
      rules: ['admin', 'pages', 'rules'] as const,
    },
    media: {
      all: ['admin', 'media'] as const,
      assets: {
        all: ['admin', 'media', 'assets'] as const,
        list: (params?: Record<string, unknown>) => ['admin', 'media', 'assets', 'list', params ?? {}] as const,
        detail: (id: string) => ['admin', 'media', 'assets', 'detail', id] as const,
      },
      folders: {
        all: ['admin', 'media', 'folders'] as const,
        list: (params?: Record<string, unknown>) => ['admin', 'media', 'folders', 'list', params ?? {}] as const,
        detail: (id: string) => ['admin', 'media', 'folders', 'detail', id] as const,
      },
      tags: {
        all: ['admin', 'media', 'tags'] as const,
        list: (params?: Record<string, unknown>) => ['admin', 'media', 'tags', 'list', params ?? {}] as const,
      },
      jobs: {
        all: ['admin', 'media', 'jobs'] as const,
        list: (params?: Record<string, unknown>) => ['admin', 'media', 'jobs', 'list', params ?? {}] as const,
        detail: (id: string) => ['admin', 'media', 'jobs', 'detail', id] as const,
      },
    },
    menus: {
      all: ['admin', 'menus'] as const,
      list: (params?: Record<string, unknown>) => ['admin', 'menus', 'list', params ?? {}] as const,
      detail: (id: number) => ['admin', 'menus', 'detail', id] as const,
      items: {
        all: ['admin', 'menus', 'items'] as const,
        list: (params?: Record<string, unknown>) => ['admin', 'menus', 'items', 'list', params ?? {}] as const,
        detail: (id: number) => ['admin', 'menus', 'items', 'detail', id] as const,
      },
      sources: ['admin', 'menus', 'sources'] as const,
      tokens: ['admin', 'menus', 'tokens'] as const,
    },
    currencies: {
      all: ['admin', 'currencies'] as const,
      list: (params?: Record<string, unknown>) => ['admin', 'currencies', 'list', params ?? {}] as const,
      active: ['admin', 'currencies', 'active'] as const,
    },
  },
} as const;
