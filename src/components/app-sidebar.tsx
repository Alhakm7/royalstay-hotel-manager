import React from "react";
import { Home, Bed, Calendar, Users, Briefcase, Settings, Star } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarSeparator,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
} from "@/components/ui/sidebar";
export function AppSidebar(): JSX.Element {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const navItems = [
    { label: t("nav.home"), path: "/", icon: Home },
    { label: t("nav.bookings"), path: "/bookings", icon: Calendar },
    { label: t("nav.rooms"), path: "/rooms", icon: Bed },
    { label: t("nav.guests"), path: "/guests", icon: Users },
    { label: t("nav.operations"), path: "/operations", icon: Briefcase },
  ];
  return (
    <Sidebar className="border-r shadow-soft">
      <SidebarHeader className="h-16 flex items-center px-4 border-b">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-xl bg-royal flex items-center justify-center shadow-glow hover:rotate-6 transition-transform cursor-pointer">
            <Star className="h-4 w-4 text-white fill-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-royal">RoyalStay</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.path}>
                <SidebarMenuButton 
                  asChild 
                  isActive={pathname === item.path}
                  className="rounded-xl transition-all duration-200"
                >
                  <Link to={item.path}>
                    <item.icon className={pathname === item.path ? "text-royal" : ""} /> 
                    <span className={pathname === item.path ? "font-bold" : ""}>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>{t("nav.more")}</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === "/settings"} className="rounded-xl">
                <Link to="/settings"><Settings /> <span>{t("nav.settings")}</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t">
        <div className="text-xs text-muted-foreground text-center font-medium">RoyalStay v1.0.0</div>
      </SidebarFooter>
    </Sidebar>
  );
}