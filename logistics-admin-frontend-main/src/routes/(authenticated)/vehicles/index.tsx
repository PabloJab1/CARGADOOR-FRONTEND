import { DashboardCommonLayout } from '@/components/common/layout/dashboardCommonLayout'
import VehicleCards from '@/components/vehicle/vehicle-cards/vehicleCards'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(authenticated)/vehicles/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <DashboardCommonLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Vehicles</h1>
        <p className="text-muted-foreground">Manage and view all vehicles in the system.</p>
      </div>
      <VehicleCards />
    </DashboardCommonLayout>
  )
}
