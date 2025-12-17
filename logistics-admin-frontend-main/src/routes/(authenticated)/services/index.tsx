import { DashboardCommonLayout } from '@/components/common/layout/dashboardCommonLayout'
import ServiceCards from '@/components/service/serviceCards/serviceCards'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(authenticated)/services/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <DashboardCommonLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Services</h1>
        <p className="text-muted-foreground">Manage and view all services inside the system.</p>
      </div>
      <ServiceCards/>
    </DashboardCommonLayout>
  )
}