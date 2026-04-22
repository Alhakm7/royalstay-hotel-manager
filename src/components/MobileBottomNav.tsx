import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Bed, Calendar, Users, Briefcase } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
export function MobileBottomNav() {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const navItems = [
    { label: t("nav.home"), path: "/", icon: Home },
    { label: t("nav.bookings"), path: "/bookings", icon: Calendar },
    { label: t("nav.rooms"), path: "/rooms", icon: Bed },
    { label: t("nav.operations"), path: "/operations", icon: Briefcase },
    { label: t("nav.guests"), path: "/guests", icon: Users },
  ];
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-t md:hidden h-16 shadow-[0_-1px_10px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-around h-full px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center justify-center gap-1 w-full h-full transition-colors",
                isActive ? "text-royal" : "text-muted-foreground"
              )}
            >
              <item.icon className={cn("h-5 w-5 transition-transform", isActive && "scale-110")} />
              <span className="text-[10px] font-medium leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}