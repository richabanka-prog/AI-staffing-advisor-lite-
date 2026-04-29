import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { GLOBAL_FILTER_KEYS, LOCAL_STORAGE_KEYS } from "../../../constants/AppConstants";
import {
  addCampaign,
  deleteCampaignByClient,
  fetchCampaigns,
  fetchDefaultMarginCampaigns,
  fetchMarginNoTrafficCampaigns,
  updateCampaignsMargin,
} from "./queries";
import { getItemFromLocalStorage } from "../../../helpers/localStorageHelpers";
import {
  parseDefaultMarginCampaignsResponse,
  parseMarginNoTrafficCampaignsResponse,
} from "./defaultMarginCampaigns";
import {
  UNMAPPED_CAMPAIGNS_LIST_FILTER_KEY,
  UnmappedCampaignsListFilter,
} from "./unmappedCampaignsConstants";

export const useFetchCampaigns = ({ clientId, enabled = true } = {}) => {
  return useQuery({
    queryKey: ["campaigns", clientId],
    queryFn: () => fetchCampaigns(clientId),
    staleTime: Infinity,
    retry: 1,
    enabled: enabled && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN) && !!clientId,
  });
};

export const useUpdateCampaignsMargin = ({ onSuccess }) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => updateCampaignsMargin(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      queryClient.invalidateQueries({ queryKey: ["default-margin-campaigns"] });
      queryClient.invalidateQueries({ queryKey: ["margin-no-traffic-campaigns"] });
      onSuccess();
    },
  });
};

export const useAddCampaign = ({ onSuccess }) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => addCampaign(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      queryClient.invalidateQueries({ queryKey: ["default-margin-campaigns"] });
      queryClient.invalidateQueries({ queryKey: ["margin-no-traffic-campaigns"] });
      onSuccess();
    },
  });
};

export const useDeleteCampaignByClient = ({ onSuccess }) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => deleteCampaignByClient(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      queryClient.invalidateQueries({ queryKey: ["default-margin-campaigns"] });
      queryClient.invalidateQueries({ queryKey: ["margin-no-traffic-campaigns"] });
      onSuccess?.();
    },
  });
};

export function buildDefaultMarginCampaignsRequest(globalFilters) {
  return {
    filters: {
      [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
      [GLOBAL_FILTER_KEYS.CLIENT_ID]: globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID],
      [GLOBAL_FILTER_KEYS.DATE]: globalFilters?.[GLOBAL_FILTER_KEYS.DATE],
    },
  };
}

export function buildUnmappedCampaignsRequest(globalFilters, listFilter) {
  const base = buildDefaultMarginCampaignsRequest(globalFilters);
  const mode =
    listFilter === UnmappedCampaignsListFilter.UNMAPPED
      ? UnmappedCampaignsListFilter.UNMAPPED
      : UnmappedCampaignsListFilter.NO_TRAFFIC;
  return {
    filters: {
      ...base.filters,
      [UNMAPPED_CAMPAIGNS_LIST_FILTER_KEY]: mode,
    },
  };
}

export const useFetchDefaultMarginCampaigns = ({ globalFilters, enabled = true } = {}) => {
  const clientId = globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID];
  const accountId = globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID];
  const subAccountId = globalFilters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID];
  const date = globalFilters?.[GLOBAL_FILTER_KEYS.DATE];

  return useQuery({
    queryKey: ["default-margin-campaigns", clientId, accountId, subAccountId, date],
    queryFn: async () => {
      const res = await fetchDefaultMarginCampaigns(
        buildDefaultMarginCampaignsRequest(globalFilters)
      );
      return parseDefaultMarginCampaignsResponse(res?.data);
    },
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: 1,
    enabled:
      enabled &&
      !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN) &&
      !!clientId &&
      !!accountId,
  });
};

export const useFetchMarginNoTrafficCampaigns = ({
  globalFilters,
  listFilter = UnmappedCampaignsListFilter.NO_TRAFFIC,
  enabled = true,
} = {}) => {
  const clientId = globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID];
  const accountId = globalFilters?.[GLOBAL_FILTER_KEYS.ACCOUNT_ID];
  const subAccountId = globalFilters?.[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID];
  const date = globalFilters?.[GLOBAL_FILTER_KEYS.DATE];

  return useQuery({
    queryKey: ["margin-no-traffic-campaigns", clientId, accountId, subAccountId, date, listFilter],
    queryFn: async () => {
      const res = await fetchMarginNoTrafficCampaigns(
        buildUnmappedCampaignsRequest(globalFilters, listFilter)
      );
      return parseMarginNoTrafficCampaignsResponse(res?.data);
    },
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: 1,
    enabled:
      enabled &&
      !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN) &&
      !!clientId &&
      !!accountId,
  });
};
