import { useMutation, useQueryClient } from '@tanstack/react-query';
import { petRepository } from '../api/petRepository';
import { petQueries } from '../queries/petQueries';

export function useCreatePet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: petRepository.create,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: petQueries.all() });
    },
  });
}
