import type { IAuthStore } from "@/types/stores/auth/auth-store.interface";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const useAuthStore = create<IAuthStore>()(
  persist(
    (set) => ({
      user: null,
      bearerToken: "",
      isAuthenticated: false,
      logout: () =>
        set(() => ({ user: null, bearerToken: "", isAuthenticated: false })),
      setUser: (user: any) => set(() => ({ user, isAuthenticated: !!user })),
      setBearerToken: (token: string) => set(() => ({ bearerToken: token })),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);

export default useAuthStore;
