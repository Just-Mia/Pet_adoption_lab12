import { isNotFound, request } from '../../../shared/api/httpClient';
import type { Application, NewApplication } from '../model';
import { toApplication, toNewApplicationDto } from './applicationDto';
import type { ApplicationDto } from './applicationDto';

async function listByEmail(email: string, signal?: AbortSignal): Promise<Application[]> {
  const normalized = email.trim().toLowerCase();

  try {
    const dtos = await request<ApplicationDto[]>('/applications', {
      query: { email: normalized, sortBy: 'created_at', order: 'desc' },
      signal,
    });

    return dtos.map(toApplication).filter((item) => item.email.toLowerCase() === normalized);
  } catch (error) {
    if (isNotFound(error)) return [];
    throw error;
  }
}

async function create(input: NewApplication): Promise<Application> {
  const dto = await request<ApplicationDto>('/applications', {
    method: 'POST',
    body: toNewApplicationDto(input),
  });
  return toApplication(dto);
}

async function remove(id: string): Promise<void> {
  await request<ApplicationDto>(`/applications/${encodeURIComponent(id)}`, { method: 'DELETE' });
}

export const applicationRepository = { listByEmail, create, remove };
