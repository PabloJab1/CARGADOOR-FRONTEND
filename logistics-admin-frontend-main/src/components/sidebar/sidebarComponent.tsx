import { Link } from '@tanstack/react-router'
import {
  Car,
  HandPlatter,
  LogOut,
  ShoppingCartIcon,
  UserPen,
  UsersIcon,
} from 'lucide-react'
import React from 'react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar'

type NavItem = {
  id: string
  title: string
  href?: string
  to: string
  icon?: React.ReactNode
}

export default function SidebarComponent({
  logoAlt = 'Logo',
  appName = 'CargaDoor',
  items = [
    // {
    // 	id: "dashboard",
    // 	to: "/dashboard",
    // 	title: "Dashboard",
    // 	icon: <Box size={16} />,
    // },
    {
      id: 'user',
      to: '/users',
      title: 'User',
      icon: <UsersIcon size={16} />,
    },
    {
      id: 'rider',
      to: '/riders',
      title: 'Rider',
      icon: <UserPen size={16} />,
    },
    {
      id: 'vehicle',
      to: '/vehicles',
      title: 'Vehicle',
      icon: <Car size={16} />,
    },
    {
      id: 'service',
      to: '/services',
      title: 'Service',
      icon: <ShoppingCartIcon size={16} />,
    },
    {
      id: 'service-vehicle',
      to: '/service-vehicle',
      title: 'Service Vehicle',
      icon: <HandPlatter size={16} />,
    },
  ] as NavItem[],
}: {
  logoAlt?: string
  appName?: string
  items?: NavItem[]
}) {
  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar side="left" collapsible="icon" variant="sidebar">
        <SidebarHeader className="px-2 py-3">
          <div className="flex items-center gap-3">
            <img
              src="https://res.cloudinary.com/damvltogi/image/upload/v1760164521/3_x3iin4.png"
              alt={logoAlt}
              className="w-10 h-10 rounded-md shrink-0"
              style={{ display: 'block' }}
            />

            <div className="flex flex-col overflow-hidden transition-all duration-150 group-data-[collapsible=icon]:w-0 group-data-[collapsible=icon]:opacity-0">
              <span className="text-sm font-medium leading-4">{appName}</span>
              <span className="text-xs text-muted-foreground">Admin panel</span>
            </div>

            <div className="ml-auto md:hidden">
              <SidebarTrigger />
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarMenu className="px-2 py-1">
            {items.map((it) => (
              <SidebarMenuItem key={it.id}>
                <SidebarMenuButton asChild>
                  <Link
                    to={it.to || '#'}
                    className="flex items-center gap-2 w-full"
                  >
                    <span className="w-8 h-8 rounded-md bg-muted/20 flex items-center justify-center text-sm">
                      {it.icon ?? it.title.charAt(0)}
                    </span>

                    <span className="truncate">{it.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>

        <SidebarFooter className="px-2 py-3">
          <div className="flex items-center justify-between border-t pt-3">
            <SidebarTrigger />
            <Link
              to="/sign-in"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <LogOut size={16} />
              Logout
            </Link>
          </div>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  )
}
