export type ApiErrorKind = 'config' | 'network' | 'http' | 'parse';

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status: number | null;

  constructor(kind: ApiErrorKind, message: string, status: number | null = null) {
    super(message);
    this.name = 'ApiError';
    this.kind = kind;
    this.status = status;
  }
}

type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

interface RequestOptions {
  method?: HttpMethod;
  query?: Record<string, string | number | undefined>;
  body?: unknown;
  signal?: AbortSignal;
}

export function isNotFound(error: unknown): boolean {
  return error instanceof ApiError && error.kind === 'http' && error.status === 404;
}

export function isClientError(error: unknown): boolean {
  return (
    error instanceof ApiError &&
    error.kind === 'http' &&
    error.status !== null &&
    error.status >= 400 &&
    error.status < 500 &&
    error.status !== 429
  );
}

function getBaseUrl(): string {
  const baseUrl = import.meta.env.VITE_API_URL?.trim();

  if (!baseUrl) {
    throw new ApiError('config', 'Не задано VITE_API_URL. Створіть файл .env за прикладом .env.example.');
  }

  return baseUrl.replace(/\/+$/, '');
}

function buildUrl(path: string, query: RequestOptions['query']): string {
  const url = new URL(`${getBaseUrl()}${path}`);

  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== '') url.searchParams.set(key, String(value));
  }

  return url.toString();
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', query, body, signal } = options;
  const url = buildUrl(path, query);

  let response: Response;

  try {
    response = await fetch(url, {
      method,
      signal,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new ApiError('network', 'Не вдалося з’єднатися з сервером. Перевірте інтернет.');
  }

  if (!response.ok) {
    throw new ApiError('http', `Сервер повернув помилку ${response.status}.`, response.status);
  }

  try {
    return (await response.json()) as T;
  } catch {
    throw new ApiError('parse', 'Сервер повернув некоректну відповідь.', response.status);
  }
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.kind === 'http' && error.status === 404) return 'Запис не знайдено.';
    if (error.kind === 'http' && error.status === 429) {
      return 'Забагато запитів. Зачекайте кілька секунд і повторіть.';
    }
    if (error.kind === 'http' && error.status !== null && error.status >= 500) {
      return 'Помилка сервера. Спробуйте пізніше.';
    }
    return error.message;
  }

  return 'Сталася невідома помилка.';
}
