const BASE_URL =
    import.meta.env.VITE_API_URL ??
    "http://localhost:8000/api";

export async function api<T>(
    endpoint: string,
    options?: RequestInit
): Promise<T> {
    const response = await fetch(
        `${BASE_URL}${endpoint}`,
        {
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                ...options?.headers,
            },
            ...options,
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}