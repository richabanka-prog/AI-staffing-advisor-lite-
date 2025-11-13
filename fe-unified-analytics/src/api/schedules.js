import { useMutation, useQuery, useQueryClient } from "react-query";

import {
  getScheduledReports,
  scheduleReport,
  scheduleReportForReports,
  editScheduledReport,
  deleteScheduledReport,
} from "../services/apis";
import { getItemFromLocalStorage } from "../helpers/localStorageHelpers";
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
    scheduleReport,
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['schedules']);
      }
    }
  );
}

export const useScheduleReportForReports = () => {
  const queryClient = useQueryClient();

  return useMutation(
    scheduleReportForReports,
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
