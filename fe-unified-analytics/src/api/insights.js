import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getInsights, postFeedback } from "../apiHandlers/insights";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";

export const useFetchInsights = (params) => {
  return useQuery({
    queryKey: ["insights", params],
    queryFn: () => getInsights(params),
    staleTime: Infinity,
    retry: 1,
    enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  });
};

export const usePostFeedback = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => postFeedback(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["insights"] });
    },
  });
};
