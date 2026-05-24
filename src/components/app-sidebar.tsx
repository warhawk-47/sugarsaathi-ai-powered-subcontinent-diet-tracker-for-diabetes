import React, { useState } from "react";
import { LayoutDashboard, LineChart, History, Settings, User, Sparkles } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { SparklesIcon } from "@/components/icons/IllustrativeIcons";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ProfileModal } from "@/components/ProfileModal";
export function AppSidebar(): JSX.Element {
  const location = useLocation();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const menuItems = [
    { title: "Dashboard", icon: LayoutDashboard, path: "/" },
    { title: "Meal Suggestions", icon: Sparkles, path: "/suggestions" },
    { title: "Weekly Insights", icon: LineChart, path: "/insights" },
    { title: "Meal History", icon: History, path: "/history" },
  ];
  return (
    <>
      <Sidebar className="border-r-2 border-black/10">
        <SidebarHeader className="p-4 paper-bg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-saffron rounded-xl flex items-center justify-center sketchy-border">
              <SparklesIcon />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold font-display text-saffron leading-none">SugarSaathi</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Health Guide</span>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent className="paper-bg px-2">
          <SidebarGroup>
            <SidebarGroupLabel className="px-4 text-xs font-bold uppercase text-muted-foreground mb-2">Navigation</SidebarGroupLabel>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.path}>
                  <SidebarMenuButton
                    asChild
                    isActive={location.pathname === item.path}
                    className={cn(
                      "h-12 px-4 rounded-xl transition-all duration-200",
                      location.pathname === item.path
                        ? "bg-saffron/10 text-saffron sketchy-border font-bold shadow-none"
                        : "hover:bg-accent/50 text-foreground/70"
                    )}
                  >
                    <Link to={item.path}>
                      <item.icon className={cn("w-5 h-5", location.pathname === item.path ? "text-saffron" : "text-teal")} />
                      <span className="ml-3">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup className="mt-auto mb-4">
            <SidebarGroupLabel className="px-4 text-xs font-bold uppercase text-muted-foreground mb-2">Account</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={() => setIsProfileOpen(true)}
                  className="h-10 px-4 rounded-xl hover:bg-accent/50 text-foreground/70"
                >
                  <User className="w-5 h-5 text-teal" />
                  <span className="ml-3">Profile Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="p-4 border-t-2 border-dashed border-muted paper-bg">
          <div className="flex items-center gap-3 px-2">
            <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
            <span className="text-xs font-medium text-muted-foreground">AI Assistant Active</span>
          </div>
        </SidebarFooter>
      </Sidebar>
      <ProfileModal open={isProfileOpen} onOpenChange={setIsProfileOpen} />
    </>
  );
}