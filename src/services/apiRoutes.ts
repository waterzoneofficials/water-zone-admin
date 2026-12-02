export const API_ROUTES = {
  auth: {
    login: '/auth/login',
    verify: '/auth/verify',
    profile: '/auth/profile',
    updateProfile: '/auth/update-profile',
  },
  customers: {
    all: '/customers/all',
    add: '/customers/add',
    update: (customerId: string) => `/customers/update/${customerId}`,
  },
} as const;
