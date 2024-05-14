import { useMutation, useQuery, useQueryClient } from "react-query";

import {
  getScheduledReports,
  scheduleReport,
  scheduleReportOnce,
  editScheduledReport,
  deleteScheduledReport,
  getQueryDetails
} from "../services/apis";
import { getItemFromLocalStorage } from "../helpers/commonHelper";
import { LOOKER_ACCESS_TOKEN_LS_KEY } from "../constants/AppConstants";

export const useFetchSchedules = (params) => {
  return useQuery(
    ['schedules', { ...params }],
    () => (
      getScheduledReports(params)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!params && !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY)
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
    editScheduledReport,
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
    deleteScheduledReport,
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
      enabled: !!queryId && !!getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY)
    },
  );
}
