const API_URL = import.meta.env.VITE_API_URL ?? "";

function ensureApiUrl() {
  if (!API_URL) {
    throw new Error("VITE_API_URL belum dikonfigurasi.");
  }
  return API_URL;
}

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Permintaan gagal dengan status ${response.status}`);
  }

  if (response.status === 204) return null;

  return response.json();
}

export function getPets() {
  return request(ensureApiUrl());
}

export function getPet(id) {
  return request(`${ensureApiUrl()}/${encodeURIComponent(id)}`);
}

export function createPet(pet) {
  return request(ensureApiUrl(), {
    method: "POST",
    body: JSON.stringify(pet),
  });
}

export function updatePet(id, pet) {
  return request(`${ensureApiUrl()}/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(pet),
  });
}

export function deletePet(id) {
  return request(`${ensureApiUrl()}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
