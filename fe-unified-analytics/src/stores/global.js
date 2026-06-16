import { create } from "zustand";

import {
  DATE_OPTIONS,
  GLOBAL_FILTERS_INITIAL_VALUES,
  GLOBAL_FILTER_KEYS,
} from "../constants/AppConstants";

export const useGlobalDataStore = create((set) => ({
  userDetails: null,
  products: [],
  metadata: null,
  dashboards: [],
  additionalDashboards: [],
  demoAccounts: [],
  reports: [],
  hierarchy: null,
  views: [],
  weekStart: 1,
  permissions: [],
  isSMPDataLoading: false,
  selectedSMPCustomerId: null,
  selectedSMPCustomerName: null,

  setUserDetails: (userDetails) => set({ userDetails }),
  setProducts: (products) => set({ products }),
  setMetadata: (metadata) => set({ metadata }),
  setDashboards: (dashboards) => set({ dashboards }),
  setAdditionalDashboards: (additionalDashboards) => set({ additionalDashboards }),
  setDemoAccounts: (demoAccounts) => set({ demoAccounts }),
  setReports: (reports) => set({ reports }),
  setHierarchy: (hierarchy) => set({ hierarchy }),
  setViews: (views) => set({ views }),
  setWeekStart: (weekStart) => set({ weekStart }),
  setPermissions: (permissions) => set({ permissions }),
  setIsSMPDataLoading: (isSMPDataLoading) => set({ isSMPDataLoading }),
  setSelectedSMPCustomerId: (selectedSMPCustomerId) => set({ selectedSMPCustomerId }),
  setSelectedSMPCustomerName: (selectedSMPCustomerName) => set({ selectedSMPCustomerName }),
}));

export const useGlobalFiltersStore = create((set) => ({
  globalFilters: {
    ...GLOBAL_FILTERS_INITIAL_VALUES,
  },
  currentProduct: null,
  viewMode: "",
  dateFormat: "YYYY-MM-DD",
  isPALiteMode: true,

  setGlobalFilters: (searchParams) => {
    const filters = Object.fromEntries([...searchParams]);
    for (const filter in filters) {
      filters[filter] = decodeURIComponent(filters[filter]);
    }
    if (!filters[GLOBAL_FILTER_KEYS.DATE_PROJECTED_SPEND]) {
      const date =
        filters[GLOBAL_FILTER_KEYS.DATE] || GLOBAL_FILTERS_INITIAL_VALUES[GLOBAL_FILTER_KEYS.DATE];
      const dateOption = DATE_OPTIONS.find((item) => item.key === "this month");
      if (date !== dateOption.getDateFilterString()) {
        filters[GLOBAL_FILTER_KEYS.DATE_PROJECTED_SPEND] = date;
      } else {
        filters[GLOBAL_FILTER_KEYS.DATE_PROJECTED_SPEND] = dateOption.getDateFilterStringTillEnd();
      }
    }
    set((state) => ({
      globalFilters: { ...GLOBAL_FILTERS_INITIAL_VALUES, ...filters },
    }));
  },
  setCurrentProduct: (currentProduct) => set({ currentProduct }),
  setViewMode: (viewMode) => set({ viewMode }),
  setDateFormat: (dateFormat) => set({ dateFormat }),
  setIsPALiteMode: (isPALiteMode) => set({ isPALiteMode }),
}));
