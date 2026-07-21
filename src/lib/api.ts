import { authClient } from "./auth";

const API_URL =
  import.meta.env.VITE_API_URL;

export async function apiFetch(
  input: string,
  init: RequestInit = {},
) {
  const tokenResult = await authClient.token();
  const token = tokenResult.data?.token;

  return fetch(`${API_URL}${input}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: token
        ? `Bearer ${token}`
        : "",
      ...init.headers,
    },
  });
}