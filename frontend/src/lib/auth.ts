import type { User } from "@/types";

const USER_KEY = "courier_user";

export function saveAuth(user: User) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  localStorage.setItem("token", user.token);
  document.cookie = `token=${user.token}; path=/; max-age=${60 * 60 * 24 * 7}`;
  document.cookie = `role=${user.role}; path=/; max-age=${60 * 60 * 24 * 7}`;
}

export function getAuthUser(): User | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(USER_KEY);
  if (!stored) return null;

  try {
    return JSON.parse(stored) as User;
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem("token");
  document.cookie = "token=; path=/; max-age=0";
  document.cookie = "role=; path=/; max-age=0";
  window.location.href = "/login";
}
