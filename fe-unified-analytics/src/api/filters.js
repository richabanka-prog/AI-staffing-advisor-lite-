import { useMutation, useQuery, useQueryClient } from 'react-query';

import { createFilter, deleteFilter, editFilter, getFilters } from '../apiHandlers/filters';
import { getItemFromLocalStorage } from '../helpers/localStorageHelpers';
import { LOCAL_STORAGE_KEYS } from '../constants/AppConstants';

export const useFetchFilters = (params) => {
  return useQuery(
    ["filters"],
    () => (
      getFilters(params)
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN) && !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.EMAIL),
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

