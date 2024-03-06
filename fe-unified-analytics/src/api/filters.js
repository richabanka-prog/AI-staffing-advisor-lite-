import { useMutation, useQuery, useQueryClient } from 'react-query';

import { createFilter, deleteFilter, editFilter, getFilters } from '../services/apis';

export const useFetchFilters = (params) => {
  return useQuery(
    ['filters', { ...params }],
    () => (
      getFilters(params)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!localStorage.getItem("accessToken") && !!localStorage.getItem("email") && !!Object.keys(params || {}).length
    },
  );
}

export const useCreateFilter = () => {
  const queryClient = useQueryClient();

  return useMutation(
    createFilter,
    {
      onSuccess: () => {
        queryClient.invalidateQueries('filters');
      },
    },
  );
};

export const useEditFilter = () => {
  const queryClient = useQueryClient();

  return useMutation(
    editFilter,
    {
      onSuccess: () => {
        queryClient.invalidateQueries('filters');
      },
    },
  );
};

export const useDeleteFilter = () => {
  const queryClient = useQueryClient();

  return useMutation(
    deleteFilter,
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['filters']);
      },
    },
  );
};

