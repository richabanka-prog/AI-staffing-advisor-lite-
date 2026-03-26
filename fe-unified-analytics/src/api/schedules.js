import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  getScheduledReports,
  scheduleReport,
  scheduleReportForReports,
  editScheduledReport,
  deleteScheduledReport,
} from "../apiHandlers/schedules";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
import { LOCAL_STORAGE_KEYS } from "../constants/AppConstants";

export const useFetchSchedules = ({ enabled = true }) => {
  return useQuery({
    queryKey: ["schedules"],
    queryFn: () => getScheduledReports(),
    staleTime: Infinity,
    retry: 1,
    enabled: enabled && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  });
};

export const useScheduleReport = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: scheduleReport,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["schedules"] });
    },
  });
};

export const useScheduleReportForReports = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: scheduleReportForReports,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["schedules"] });
    },
  });
};

export const useEditScheduleReport = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: editScheduledReport,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["schedules"] });
    },
  });
};

export const useDeleteScheduleReport = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteScheduledReport,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["schedules"] });
    },
  });
};
