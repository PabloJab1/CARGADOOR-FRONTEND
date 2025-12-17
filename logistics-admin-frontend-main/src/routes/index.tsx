import useAuthStore from "@/stores/auth/useAuthStore";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    const auth = useAuthStore.getState().isAuthenticated;

    if (!auth) {
      throw redirect({ to: "/sign-in" });
    } else {
      throw redirect({ to: "/dashboard" });
    }
  },
});
