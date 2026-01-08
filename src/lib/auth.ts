// import { useAuthStore } from "@/lib/store/authStore";

// export function isLoggedIn(): boolean {
//   try {
//     return !!useAuthStore.getState().token;
//   } catch {
//     return false;
//   }
// }


import { useAuthStore } from "@/lib/store/authStore";

const FORCE_LOGGED_IN = process.env.NEXT_PUBLIC_FORCE_LOGGED_IN === "true";
// or for Vite: import.meta.env.VITE_FORCE_LOGGED_IN === "true";

export function isLoggedIn(): boolean {
  if (FORCE_LOGGED_IN) {
    return true;
  }

  try {
    return !!useAuthStore.getState().token;
  } catch {
    return false;
  }
}