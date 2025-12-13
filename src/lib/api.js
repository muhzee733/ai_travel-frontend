const getBaseUrl = () => {
  const envBase =
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    "";

  if (envBase) return envBase.replace(/\/$/, "");

  if (
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1")
  ) {
    return "http://localhost:8000";
  }

  return "";
};

export async function apiGet(path, token) {
  const base = getBaseUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${base}${normalizedPath}`;

  const res = await fetch(url, {
    method: "GET",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  if (res.status === 401) {
    throw new Error("Unauthorized: please log in again.");
  }

  if (!res.ok) {
    const message = await safeParseError(res);
    throw new Error(message);
  }

  return res.json();
}

export async function apiSend(method, path, body, token) {
  const base = getBaseUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${base}${normalizedPath}`;

  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 401) {
    throw new Error("Unauthorized: please log in again.");
  }

  if (!res.ok) {
    const message = await safeParseError(res);
    throw new Error(message);
  }

  if (res.status === 204) return null;
  return res.json();
}

export async function apiPost(path, token, body) {
  return apiSend("POST", path, body, token);
}

export async function apiPatch(path, token, body) {
  return apiSend("PATCH", path, body, token);
}

export async function apiPut(path, token, body) {
  return apiSend("PUT", path, body, token);
}

export async function apiDelete(path, token) {
  return apiSend("DELETE", path, null, token);
}

async function safeParseError(res) {
  try {
    const data = await res.json();
    return data?.detail || data?.message || `Request failed with ${res.status}`;
  } catch (err) {
    return `Request failed with ${res.status}`;
  }
}
