import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getRoadmapFeature, getRoadmapFeatures, voteRoadmapFeature } from "../apiHandlers/roadmap";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";

export const useFetchRoadmapFeatures = ({ status, page = 0, size = 10, disable = false }) => {
  return useQuery({
    queryKey: ["roadmap-features", status, page, size],
    queryFn: () => getRoadmapFeatures(status, page, size),
    staleTime: Infinity,
    retry: 1,
    enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN) && !disable,
  });
};

export const useFetchRoadmapFeature = (featureId) => {
  return useQuery({
    queryKey: ["roadmap-feature", featureId],
    queryFn: () => getRoadmapFeature(featureId),
    staleTime: Infinity,
    retry: 1,
    enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  });
};

export const usePostRoadmapFeedback = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => {
      return voteRoadmapFeature(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roadmap-features"] });
    },
  });
};
