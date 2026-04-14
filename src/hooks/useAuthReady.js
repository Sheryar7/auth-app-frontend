import useAuthStore from "../store/authStore";

export const useAuthReady = () => {
  const state = useAuthStore();
  const isHydrated = useAuthStore.persist?.hasHydrated?.() ?? true;

  return {
    ...state,
    isHydrated,
  };
};