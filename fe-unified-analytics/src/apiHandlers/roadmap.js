import { unifiedServiceClient } from "../helpers/axiosClient";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";

export const getRoadmapFeatures = (status, page = 0, size = 10) => {
  return unifiedServiceClient.get("/roadmap/features", {
    params: {
      status,
      page,
      size,
    },
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const voteRoadmapFeature = (payload) => {
  const { featureId, isLike } = payload;
  return unifiedServiceClient.post(`/roadmap/features/${featureId}/${isLike ? "like" : "dislike"}`, {}, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};

export const getRoadmapFeature = (featureId) => {
  return unifiedServiceClient.get(`/roadmap/${featureId}`, {
    headers: {
      accessToken: getItemFromLocalStorage(ACCESS_TOKEN_LS_KEY),
    },
  });
};
