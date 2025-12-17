import DashboardCards from "@/components/dashboard/dashboard-cards/dashboardCards";
import { DashboardChart } from "@/components/dashboard/dashboard-chart/dashboardChart";
import { DashboardLayout } from "@/components/dashboard/layout/layout";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(authenticated)/dashboard/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <DashboardLayout>
      <DashboardCards />
      <DashboardChart />
    </DashboardLayout>
  );
}
