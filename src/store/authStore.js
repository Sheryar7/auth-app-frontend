import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAuthStore = create(
    persist(
        (set) => ({
            user: null,
            token: null,

            // GLOBAL LOADING
            loading: false,

            setUser: (user) => set({ user }),
            setToken: (token) => set({ token }),

            setLoading: (value) => set({ loading: value }),

            logout: () => set({ user: null, token: null }),
        }),
        {
            name: "auth-storage",
            onRehydrateStorage: () => (state) => {
                console.log("Hydrated auth state:", state);
            },
        }
    )
);

export default useAuthStore;