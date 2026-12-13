import type { Inquiry, Listing, NewListing, NewUser, User } from "../types";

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

export const registerUser = (user: NewUser) => postJson<User>("/users", user);
