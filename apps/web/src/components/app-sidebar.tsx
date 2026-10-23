"use client"

import * as React from "react"

import { navigation } from "@/config/navigation"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@workspace/ui/components/sidebar"

import { ScrollArea } from "@workspace/ui/components/scroll-area"

import { Building2Icon, PlaneIcon } from "lucide-react"

import { avatarFor } from "@/components/bookings/bookings-data"
import { Logo } from "@/components/logo"

const data = {
  user: {
    name: "Alex Morgan",
    email: "alex@carvo.com",
    avatar: avatarFor("Alex Morgan"),
  },

  teams: [
  {
    name: "Carvo",
    logo: <Logo variant="icon" className="size-6 object-contain" />,
    plan: "Car Rental",
  },
  {
    name: "Airport Terminal",
    logo: <PlaneIcon className="size-4" />,
    plan: "Branch",
  },
  {
    name: "Downtown",
    logo: <Building2Icon className="size-4" />,
    plan: "Branch",
  },
],
}

export function AppSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" {...props} collapsible="icon">
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>

      <SidebarContent>
        <ScrollArea className="h-full">
          <NavMain groups={navigation} />
        </ScrollArea>
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>

      <SidebarRail className="hover:bg-transparent hover:after:bg-transparent" />
    </Sidebar>
  )
}