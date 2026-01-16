import { useMutation, useQuery, useQueryClient } from "react-query";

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
  return useQuery(
    ['schedules'],
    getScheduledReports,
    {
      staleTime: Infinity,
      retry: 1,
      enabled: enabled && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN)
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
