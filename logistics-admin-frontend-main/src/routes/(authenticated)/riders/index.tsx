import { DashboardCommonLayout } from '@/components/common/layout/dashboardCommonLayout'
import RiderCards from '@/components/rider/rider-cards/riderCards'
import RiderTable from '@/components/rider/rider-table/riderTable'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(authenticated)/riders/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <DashboardCommonLayout>
    <RiderCards/>
    <RiderTable />
  </DashboardCommonLayout>
}
