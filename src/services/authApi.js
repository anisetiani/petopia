const USERS_API_URL = import.meta.env.VITE_USERS_API_URL ?? "";

function ensureUsersApiUrl() {
  if (!USERS_API_URL)
    throw new Error("VITE_USERS_API_URL belum dikonfigurasi.");
  return USERS_API_URL;
}

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!response.ok)
    throw new Error(`Permintaan gagal dengan status ${response.status}`);
  return response.status === 204 ? null : response.json();
}

export function getUsers() {
  return request(ensureUsersApiUrl());
}

export function createUser(user) {
  return request(ensureUsersApiUrl(), {
    method: "POST",
    body: JSON.stringify(user),
  });
}
