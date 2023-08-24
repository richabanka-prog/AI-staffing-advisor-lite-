import { useQuery, useQueryClient } from 'react-query';

import { getReportsData } from '../services/apis';

export const useFetchCampaignPerformanceData = (payload, filters) => {
  const queryClient = useQueryClient();

  return useQuery(
    ['campaignPerformance', { ...filters }],
    () => (
      getReportsData(payload)
    ),
    {
      staleTime: 30000,
      retry: 3
      // enabled: (name.length > 2),
      // keepPreviousData: true,
      // onSuccess: ({ data: { sites } }) => {
      //   sites.forEach((site) => {
      //     queryClient.setQueryData(['site', site.uuid], {
      //       data: {
      //         site,
      //       },
      //     });
      //   });
      // },
    },
  );
};

export const useFetchJobPerformanceData = (payload, filters) => {
  const queryClient = useQueryClient();

  return useQuery(
    ['jobPerformance', { ...filters }],
    () => (
      getReportsData(payload)
    ),
    {
      staleTime: 30000,
      retry: 3
      // enabled: (name.length > 2),
      // keepPreviousData: true,
      // onSuccess: ({ data: { sites } }) => {
      //   sites.forEach((site) => {
      //     queryClient.setQueryData(['site', site.uuid], {
      //       data: {
      //         site,
      //       },
      //     });
      //   });
      // },
    },
  );
};
