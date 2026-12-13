import type { Inquiry, Listing, LoginCredentials, NewListing, NewUser, User } from "../types";

const BASE_URL = import.meta.env.VITE_API_URL ?? "/api";

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`Request failed with status ${status}`);
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(BASE_URL + path, init);
  if (!response.ok) throw new ApiError(response.status);
  return (await response.json()) as T;
}

export function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  return request<T>(path, { signal });
}

function postJson<T>(path: string, body: unknown): Promise<T> {
  return request<T>(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export const createListing = (listing: NewListing) => postJson<Listing>("/listings", listing);

export const sendInquiry = (inquiry: Inquiry) => postJson<Inquiry>("/inquiries", inquiry);

interface StoredUser extends User {
  password: string;
}

export const registerUser = async (user: NewUser): Promise<User> => {
  const email = user.email.trim().toLowerCase();
  const existing = await getJson<StoredUser[]>(`/users?email=${encodeURIComponent(email)}`);
  if (existing.length > 0) throw new ApiError(409);
  const created = await postJson<StoredUser>("/users", {
    name: user.name.trim(),
    email,
    password: user.password,
  });
  return { id: created.id, name: created.name, email: created.email };
};

export const loginUser = async (credentials: LoginCredentials): Promise<User> => {
  const email = credentials.email.trim().toLowerCase();
  const users = await getJson<StoredUser[]>(`/users?email=${encodeURIComponent(email)}`);
  const match = users.find((item) => item.password === credentials.password);
  if (!match) throw new ApiError(401);
  return { id: match.id, name: match.name, email: match.email };
};
