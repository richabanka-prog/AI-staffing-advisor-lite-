import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { createFilter, deleteFilter, editFilter, getFilters } from '../apiHandlers/filters';
import { getItemFromLocalStorage } from '../helpers/localStorageHelpers';
import { LOCAL_STORAGE_KEYS } from '../constants/AppConstants';

export const useFetchFilters = (params) => {
  return useQuery({
    queryKey: ["filters"],
    queryFn: () => (
      getFilters(params)
    ),
    staleTime: Infinity,
    retry: 1,
    enabled: !!getItemFromLocalStorage(LOCAL_STORAGE_KEYS.ACCESS_TOKEN),
  });
}

export const useCreateFilter = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createFilter,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["filters"] });
    },
  });
};

export const useEditFilter = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: editFilter,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["filters"] });
    },
  });
};

export const useDeleteFilter = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteFilter,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["filters"] });
    },
  });
};

