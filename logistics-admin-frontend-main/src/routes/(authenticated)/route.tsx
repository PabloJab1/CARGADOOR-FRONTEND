import Sidebar from "@/components/sidebar/sidebarComponent";
import useAuthStore from "@/stores/auth/useAuthStore";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/(authenticated)")({
  component: RouteComponent,
  beforeLoad: () => {
    const { isAuthenticated, logout } = useAuthStore.getState();

    if (!isAuthenticated) {
      logout();
      throw redirect({ to: "/sign-in" });
    }
  },
});

function RouteComponent() {
  const navigate = Route.useNavigate();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/sign-in" });
    }
  }, [isAuthenticated]);

  return (
    <div className="flex h-screen border">
      <div className="shrink-0">
        <Sidebar />
      </div>

      <main className="flex-1 min-h-0 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
