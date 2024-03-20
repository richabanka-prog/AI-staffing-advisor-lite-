import { useMutation, useQuery } from "react-query";

import {
  getScheduledReports,
  scheduleReport,
  scheduleReportOnce,
  editScheduledReport as editSchedule,
  deleteScheduledReport as deleteSchedule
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
  return useMutation(
    ({ payload, type }) => type === "once" ? scheduleReportOnce(payload) : scheduleReport(payload),
  );
}

// export const editScheduleReport = () => {
//   return useMutation(
//     editSchedule,
//     {
//       onSuccess: () => {
//         queryClient.invalidateQueries(['schedules']);
//       },
//     },
//   );
// }

// export const deleteScheduleReport = () => {
//   return useMutation(
//     deleteSchedule,
//     {
//       onSuccess: () => {
//         queryClient.invalidateQueries(['schedules']);
//       },
//     },
//   );
// }
