import React from "react";
import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { cn } from "@/lib/utils";
type AppLayoutProps = {
  children?: React.ReactNode;
  container?: boolean;
  className?: string;
  contentClassName?: string;
};
export function AppLayout({ children, container = false, className, contentClassName }: AppLayoutProps): JSX.Element {
  const content = children ?? <Outlet />;
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <SidebarInset className={cn("relative flex-1 bg-slate-50/50", className)}>
          <div className="sticky top-0 z-20 flex items-center px-4 h-14 bg-background/60 backdrop-blur-md md:hidden">
            <SidebarTrigger />
            <span className="ml-4 font-bold text-royal">RoyalStay</span>
          </div>
          <main className={cn(
            "pb-20 md:pb-8", // Bottom padding for mobile nav
            container && "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10",
            contentClassName
          )}>
            {content}
          </main>
          <MobileBottomNav />
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}