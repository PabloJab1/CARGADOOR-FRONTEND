import { DashboardCommonLayout } from '@/components/common/layout/dashboardCommonLayout'
import ServiceVehicleCards from '@/components/service-vehicle/service-vehicle-cards/serviceVehicleCards'
import ServiceVehicleList from '@/components/service-vehicle/service-vehicle-list/serviceVehicleList'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(authenticated)/service-vehicle/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <DashboardCommonLayout>
    <ServiceVehicleCards/>
    <div>
        <h1 className="text-2xl font-bold">Service Vehicles</h1>
        <p className="text-muted-foreground">Manage and view all service vehicles in the system.</p>
    </div>
    <ServiceVehicleList/>
  </DashboardCommonLayout>
}
