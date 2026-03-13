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
} as const;
