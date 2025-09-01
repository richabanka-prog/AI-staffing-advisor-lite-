import { useMutation, useQuery, useQueryClient } from "react-query";
import { ACCESS_TOKEN_LS_KEY } from "../../../constants/AppConstants";
import { addCampaign, fetchCampaigns, updateCampaignsMargin } from "./queries";

export const useFetchCampaigns = ({ clientId, enabled = true } = {}) => {
  return useQuery({ 
   queryKey: ["campaigns", clientId],
   queryFn: () => fetchCampaigns(clientId),
   staleTime: Infinity,
   retry: 1,
   enabled: enabled && !!localStorage.getItem(ACCESS_TOKEN_LS_KEY) && !!clientId
  });
};

export const useUpdateCampaignsMargin = ({onSuccess}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn : (payload) => updateCampaignsMargin(payload),
    onSuccess : () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      onSuccess();
    }
  })
}

export const useAddCampaign = ({onSuccess}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn : (payload) => addCampaign(payload, payload.clientId),
    onSuccess : () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      onSuccess();
    }
  })
}