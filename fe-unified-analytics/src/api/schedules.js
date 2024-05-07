import { useMutation, useQuery, useQueryClient } from "react-query";

import {
  getScheduledReports,
  scheduleReport,
  scheduleReportOnce,
  editScheduledReport as editSchedule,
  deleteScheduledReport as deleteSchedule,
  getQueryDetails
} from "../services/apis";
import { LOOKER_ACCESS_TOKEN } from "../helpers/axiosClient";

export const useFetchSchedules = (params) => {
  return useQuery(
    ['schedules', { ...params }],
    () => (
      getScheduledReports(params)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!params && !!localStorage.getItem(LOOKER_ACCESS_TOKEN)
    },
  );
}

export const useScheduleReport = () => {
  const queryClient = useQueryClient();

  return useMutation(
    ({ payload, type }) => type === "once" ? scheduleReportOnce(payload) : scheduleReport(payload),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['schedules']);
      }
    }
  );
}

export const useEditScheduleReport = () => {
  const queryClient = useQueryClient();

  return useMutation(
    editSchedule,
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['schedules']);
      },
    },
  );
}

export const useDeleteScheduleReport = () => {
  const queryClient = useQueryClient();

  return useMutation(
    deleteSchedule,
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['schedules']);
      },
    },
  );
}


export const useFetchQuery = (queryId) => {
  return useQuery(
    ['query', queryId],
    () => (
      getQueryDetails(queryId)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!queryId && !!localStorage.getItem(LOOKER_ACCESS_TOKEN)
    },
  );
}
