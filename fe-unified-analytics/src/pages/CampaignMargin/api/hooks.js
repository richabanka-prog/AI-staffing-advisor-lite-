import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LOCAL_STORAGE_KEYS } from "../../../constants/AppConstants";
import { addCampaign, fetchCampaigns, updateCampaignsMargin } from "./queries";
import { getItemFromLocalStorage } from "../../../helpers/localStorageHelpers";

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
      onSuccess();
    },
  });
};

export const useAddCampaign = ({ onSuccess }) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => addCampaign(payload, payload.clientId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      onSuccess();
    },
  });
};
