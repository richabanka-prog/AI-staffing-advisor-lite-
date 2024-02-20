import { useMutation, useQuery, useQueryClient } from 'react-query';

import { deleteView, editView, getViews } from '../services/apis';

export const useFetchViews = () => {
  return useQuery(
    ['views'],
    () => (
      getViews()
    ),
    {
      staleTime: Infinity,
      retry: 1,
      enabled: !!localStorage.getItem("accessToken")
    },
  );
}

export const useEditView = () => {
  const queryClient = useQueryClient();

  return useMutation(
    (view) => (
      editView(view)
    ),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('views');
      },
    },
  );
};

export const useDeleteView = () => {
  const queryClient = useQueryClient();

  return useMutation(
    (viewId) => (
      deleteView(viewId)
    ),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['views']);
      },
    },
  );
};

