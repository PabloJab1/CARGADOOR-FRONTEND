import { DashboardCommonLayout } from '@/components/common/layout/dashboardCommonLayout';
import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import UserTable from '@/components/user/user-table-data/userTable';

export const Route = createFileRoute('/(authenticated)/users/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [filters, setFilters] = useState({ role: '', status: '' });

  const handleFilterChange = (name: string, value: string) => {
    let newVal = value
    if(newVal === 'all') newVal = ''

    setFilters({ ...filters, [name]: newVal });
  };

  return (
    <DashboardCommonLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Users</h1>
        <p className="text-muted-foreground">Manage all your users</p>
      </div>

      <div className="mb-4 flex gap-4">
        <Select value={filters.role} onValueChange={(value) => handleFilterChange('role', value)}>
          <SelectTrigger className="w-full max-w-2xs">
            <SelectValue placeholder="Select a role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="customer">Customer</SelectItem>
            <SelectItem value="rider">Rider</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filters.status} onValueChange={(value) => handleFilterChange('status', value)}>
          <SelectTrigger className="w-full max-w-2xs">
            <SelectValue placeholder="Select a status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>

        <Button variant='outline' onClick={() => setFilters({ role: '', status: '' })}>Clear Filters</Button>
      </div>

      <UserTable filters={filters} />
    </DashboardCommonLayout>
  );
}
