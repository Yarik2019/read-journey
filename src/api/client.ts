const API_URL = "https://readjourney.b.goit.study/api";

export type Tokens = { token: string; refreshToken: string };

class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

type ClientConfig = {
  /** Current tokens, read on every request. */
  getTokens: () => Tokens | null;
  /** New tokens after a refresh. */
  onTokens: (tokens: Tokens) => void;
  /** The tokens expired and cannot be refreshed. */
  onSessionEnd: () => void;
};

// The store plugs itself in here (see redux/store.ts), so this file never imports the store.
let config: ClientConfig = {
  getTokens: () => null,
  onTokens: () => {},
  onSessionEnd: () => {},
};
let refreshing: Promise<boolean> | null = null;

export function configureClient(next: ClientConfig) {
  config = next;
}

type Query = Record<string, string | number | undefined>;

type RequestOptions = {
  method?: "GET" | "POST" | "DELETE";
  body?: unknown;
  query?: Query;
  /** Send the access token (default true). */
  auth?: boolean;
};

function buildUrl(path: string, query?: Query) {
  const url = new URL(API_URL + path);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== "")
      url.searchParams.set(key, String(value));
  }
  return url;
}

async function send(path: string, options: RequestOptions, token?: string) {
  const headers: Record<string, string> = {};
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  let response: Response;
  try {
    response = await fetch(buildUrl(path, options.query), {
      method: options.method ?? "GET",
      headers,
      body:
        options.body === undefined ? undefined : JSON.stringify(options.body),
    });
  } catch {
    throw new ApiError(0, "No connection to the server. Try again.");
  }
  return response;
}

async function readError(response: Response) {
  try {
    const data = await response.json();
    if (typeof data?.message === "string") return data.message;
  } catch {
    // Not JSON: fall back to a generic message.
  }
  return response.status >= 500
    ? "Server error. Try again later."
    : "Something went wrong.";
}

/** One refresh at a time: parallel 401s wait for the same one. */
function refreshTokens() {
  refreshing ??= (async () => {
    const refreshToken = config.getTokens()?.refreshToken;
    if (!refreshToken) return false;
    const response = await send(
      "/users/current/refresh",
      {},
      refreshToken,
    ).catch(() => null);
    if (!response?.ok) return false;
    const data = (await response.json()) as Tokens;
    config.onTokens({ token: data.token, refreshToken: data.refreshToken });
    return true;
  })().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

export async function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const auth = options.auth ?? true;
  const token = auth ? config.getTokens()?.token : undefined;
  let response = await send(path, options, token);

  if (token && response.status === 401) {
    if (await refreshTokens()) {
      response = await send(path, options, config.getTokens()?.token);
    }
    if (response.status === 401) config.onSessionEnd();
  }

  if (!response.ok)
    throw new ApiError(response.status, await readError(response));
  return (await response.json()) as T;
}

/** A plain error for thunks: `rejectWithValue` needs something serializable. */
export type RequestError = { message: string; status: number };

export const toRequestError = (error: unknown): RequestError => ({
  message: error instanceof Error ? error.message : "Something went wrong.",
  status: error instanceof ApiError ? error.status : 0,
});

/** The text of any error: an Error, a RequestError or anything else. */
export function errorMessage(error: unknown) {
  if (typeof error === "object" && error !== null && "message" in error) {
    const { message } = error as { message: unknown };
    if (typeof message === "string") return message;
  }
  return "Something went wrong.";
}
