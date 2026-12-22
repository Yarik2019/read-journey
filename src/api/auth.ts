import { request } from "./client";
import type { Tokens } from "./client";

export type User = { name: string; email: string };

type AuthResponse = User & Tokens;

export const signUp = (body: {
  name: string;
  email: string;
  password: string;
}) =>
  request<AuthResponse>("/users/signup", { method: "POST", body, auth: false });

export const signIn = (body: { email: string; password: string }) =>
  request<AuthResponse>("/users/signin", { method: "POST", body, auth: false });

export const getCurrentUser = () =>
  request<User & { _id: string }>("/users/current");

export const signOut = () =>
  request<{ message: string }>("/users/signout", { method: "POST" });
