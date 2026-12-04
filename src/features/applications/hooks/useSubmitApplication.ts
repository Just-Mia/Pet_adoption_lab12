import { useMutation, useQueryClient } from '@tanstack/react-query';
import { petRepository } from '../../pets/api/petRepository';
import { petQueries } from '../../pets/queries/petQueries';
import { applicationRepository } from '../api/applicationRepository';
import type { NewApplication } from '../model';
import { applicationQueries } from '../queries/applicationQueries';
import { useApplicantStore } from '../store/applicantStore';

export function useSubmitApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: NewApplication) => {
      const application = await applicationRepository.create(input);
      await petRepository.setStatus(input.petId, 'pending').catch(() => undefined);
      return application;
    },
    onSuccess: (application) => {
      useApplicantStore.getState().setApplicant(application.applicantName, application.email);
      void queryClient.invalidateQueries({ queryKey: petQueries.all() });
      void queryClient.invalidateQueries({ queryKey: applicationQueries.all() });
    },
  });
}
