import { useQuery } from "react-query";
import { getRoadmapFeature, getRoadmapFeatures } from "../services/apis";
import { getItemFromLocalStorage } from "../helpers/commonHelper";
import { ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";
import { useFetchUserMetadata } from "./common";

export const useFetchRoadmapFeatures = ({status, page = 0, size = 10, disable = false}) => {
  const {
    data: { data: userMetadata = null } = {},
    isLoading: isUserMetadataLoading,
  } = useFetchUserMetadata();

  return useQuery(
    ["roadmap-features", status, page, size],
    () => getRoadmapFeatures(status, page, size),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY) && !disable
    },
  );
}

export const useFetchRoadmapFeature = (featureId) => {
  return useQuery(
    ["roadmap-feature", featureId],
    () => getRoadmapFeature(featureId),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY)
    },
  );
}