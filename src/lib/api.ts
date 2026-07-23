import { authClient } from "./auth";

const API_URL = import.meta.env.VITE_API_URL;

export async function apiFetch(
  url: string,
  init: RequestInit = {},
) {
  const tokenResult = await authClient.token();
  const token =
    (tokenResult.data as {
      session?: {
        token?: string;
      };
    })?.session?.token;

  return fetch(`${API_URL}${url}`, {
    ...init,
    headers: {
      Authorization: token
        ? `Bearer ${token}`
        : "",
      "Content-Type":
        "application/json",
      ...init.headers,
    },
  });
}