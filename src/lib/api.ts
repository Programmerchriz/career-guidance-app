import { authClient } from "./auth";

const API_URL = import.meta.env.VITE_API_URL;

interface ApiErrorResponse {
  success?: boolean;
  message?: string;
  errors?: unknown;
}

export async function apiFetch(
  url: string,
  init: RequestInit = {},
): Promise<Response> {
  const tokenResult = await authClient.token();

  const token =
    (tokenResult.data as {
      session?: {
        token?: string;
      };
    })?.session?.token;

  const headers = new Headers(init.headers);

  if (token) {
    headers.set(
      "Authorization",
      `Bearer ${token}`,
    );
  }

  if (
    init.body !== undefined &&
    !headers.has("Content-Type")
  ) {
    headers.set(
      "Content-Type",
      "application/json",
    );
  }

  return fetch(`${API_URL}${url}`, {
    ...init,
    headers,
  });
}

export async function apiFetchJson<T>(
  url: string,
  init: RequestInit = {},
): Promise<T> {
  const response = await apiFetch(
    url,
    init,
  );

  const payload =
    await parseJsonResponse(response);

  if (!response.ok) {
    const errorPayload =
      payload as ApiErrorResponse | null;

    throw new Error(
      errorPayload?.message ??
        `Request failed with status ${response.status}.`,
    );
  }

  return payload as T;
}

async function parseJsonResponse(
  response: Response,
): Promise<unknown> {
  const contentType =
    response.headers.get(
      "content-type",
    );

  if (
    !contentType?.includes(
      "application/json",
    )
  ) {
    if (response.ok) {
      return null;
    }

    throw new Error(
      `The server returned a non-JSON response with status ${response.status}.`,
    );
  }

  try {
    return await response.json();
  } catch {
    throw new Error(
      "The server returned an invalid JSON response.",
    );
  }
}