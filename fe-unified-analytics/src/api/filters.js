import { useMutation, useQuery, useQueryClient } from 'react-query';

import { createFilter, deleteFilter, editFilter, getFilters } from '../services/apis';

export const useFetchFilters = (params) => {
  return useQuery(
    ['filters'],
    () => (
      getFilters(params)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!localStorage.getItem("accessToken") && !!localStorage.getItem("email")
    },
  );
}

export const useCreateFilter = () => {
  const queryClient = useQueryClient();

  return useMutation(
    (payload) => (
      createFilter(payload)
    ),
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
    (payload) => (
      editFilter(payload)
    ),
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
    (filterId) => (
      deleteFilter(filterId)
    ),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['filter']);
      },
    },
  );
};

