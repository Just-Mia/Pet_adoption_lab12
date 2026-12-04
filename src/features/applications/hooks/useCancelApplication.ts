import { useMutation, useQueryClient } from '@tanstack/react-query';
import { petRepository } from '../../pets/api/petRepository';
import { petQueries } from '../../pets/queries/petQueries';
import { applicationRepository } from '../api/applicationRepository';
import type { Application } from '../model';
import { applicationQueries } from '../queries/applicationQueries';

export function useCancelApplication(email: string) {
  const queryClient = useQueryClient();
  const listKey = applicationQueries.byEmail(email).queryKey;

  return useMutation({
    mutationFn: async (application: Application) => {
      await applicationRepository.remove(application.id);
      await petRepository.setStatus(application.petId, 'available').catch(() => undefined);
    },
    onMutate: async (application) => {
      await queryClient.cancelQueries({ queryKey: listKey });
      const previous = queryClient.getQueryData(listKey);
      queryClient.setQueryData(listKey, (old) => old?.filter((item) => item.id !== application.id));
      return { previous };
    },
    onError: (_error, _application, context) => {
      queryClient.setQueryData(listKey, context?.previous);
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: applicationQueries.all() });
      void queryClient.invalidateQueries({ queryKey: petQueries.all() });
    },
  });
}
