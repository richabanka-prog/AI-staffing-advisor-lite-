import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";

export const getRoadmapFeatures = (status, page = 0, size = 10) => {
  return unifiedServiceClient.get("/roadmap/features", {
    params: {
      status,
      page,
      size,
    },
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};

export const voteRoadmapFeature = (payload) => {
  const { featureId, isLike } = payload;
  return unifiedServiceClient.post(
    `/roadmap/features/${featureId}/${isLike ? "like" : "dislike"}`,
    {},
    {
      headers: {
        accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
      },
    }
  );
};

export const getRoadmapFeature = (featureId) => {
  return unifiedServiceClient.get(`/roadmap/${featureId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
    },
  });
};
