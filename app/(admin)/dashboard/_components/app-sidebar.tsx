"use client"

import * as React from "react"
import {
  IconLayoutDashboard,
  IconCalendar,
  IconUsers,
  IconDental,
  IconStethoscope
} from "@tabler/icons-react"

import { NavProjects } from "./nav-projects"
import { NavUser } from "./nav-user"
import { TeamSwitcher } from "./team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { NavMain } from "./nav-main"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Odenthix",
      logo: IconDental,
      plan: "Clínica Dental",
    },
  ],
  navMain: [
    {
      title: "Panel de Control",
      url: "/dashboard",
      icon: IconLayoutDashboard,
      isActive: true,
    },
  ],
  clinic: [
    {
      name: "Citas",
      url: "/dashboard/citas",
      icon: IconCalendar,
    },
    {
      name: "Pacientes",
      url: "/dashboard/pacientes",
      icon: IconUsers,
    },
    {
      name: "Tratamientos",
      url: "/dashboard/tratamientos",
      icon: IconStethoscope,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.clinic} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}