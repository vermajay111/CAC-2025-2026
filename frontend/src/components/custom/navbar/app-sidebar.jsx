import * as React from "react";
import { SearchForm } from "./search-form";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogIn, UserPlus, Accessibility, Globe, Send, CircleHelp, Database, Settings, SquareActivity, User2, ChevronUp, Newspaper, UserRoundPlusIcon, ShieldAlert, Users, BellRing} from "lucide-react";
import { useSelector } from "react-redux";
import { NavUser } from "./nav-user";
import { Friends } from "../friends/friends";
import { Notifcations } from "../notifications/notifications";
import { Heart } from "lucide-react";
const auth_buttons = {
  navHeader: [],
  navMain: [
    {
      title: "Getting Started",
      url: "#",
      items: [
        {
          title: "New Checkup",
          url: "/questions",
          icon: Newspaper,
        },
        {
          title: "Talk To Doctor",
          Wrapper: Friends,
          icon: UserRoundPlusIcon,
        },
      ],
    },

    {
      title: "Mangement",
      url: "#",
      items: [
        {
          title: "Notifcations",
          Wrapper: Notifcations,
          icon: BellRing,
        },
      ],
    },

    {
      title: "Help",
      url: "#",
      items: [
        {
          title: "Support",
          url: "#",
          icon: Globe,
        },
        {
          title: "Feedback",
          url: "#",
          icon: Send,
        },
        {
          title: "FAQ",
          url: "#",
          icon: CircleHelp,
        },
        {
          title: "Accessibility",
          url: "#",
          icon: Accessibility,
        },
      ],
    },
  ],
  navFooter: [
    {
      title: "Account Mangement",
      url: "#",
      items: [
        {
          title: "Settings",
        },
      ],
    },
  ],
};

const guest = {
  navHeader: [],
  navMain: [
    {
      title: "Getting Started",
      url: "#",
      items: [
        {
          title: "Login",
          url: "/login",
          icon: LogIn,
        },
        {
          title: "Signup",
          url: "/signup", 
          icon: UserPlus,
        },
      ],
    },
    {
      title: "Help",
      url: "#",
      items: [
        {
          title: "Support",
          url: "#",
          icon: Globe,
        },
        {
          title: "Feedback",
          url: "#",
          icon: Send,
        },
        {
          title: "FAQ",
          url: "#",
          icon: CircleHelp,
        },
        {
          title: "Accessibility",
          url: "#",
          icon: Accessibility,
        },
      ],
    },
    {
      title: "Your Data",
      url: "#",
      items: [
        {
          title: "Data info",
          url: "#",
          icon: Database,
        },
      ],
    },
  ],
  navFooter: [
    {
      title: "Account Mangement",
      url: "#",
      items:[
        {
          "title": "Settings"
        }
      ]
    },
  ],
};

export function AppSidebar({ ...props }) {

  const username = useSelector((state) => state.user.value);
  const user_info = {
    name: username,
    email: "Welcome back, "+username,
    avatar: "/avatars/shadcn.jpg",
  }

  const data = username ? auth_buttons : guest;


  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/home">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Heart className="w-5 h-5" />
                </div>
                <div className="grid flex-1 text-left text-base leading-tight">
                  <span className="truncate font-medium">Checkup</span>
                  <span className="truncate text-sm">Health is Wealth</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        {data.navMain.map((item) => (
          <SidebarGroup key={item.title}>
            <SidebarGroupLabel className="text-base">
              {item.title}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {item.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    {item.Wrapper ? (
                      <item.Wrapper>
                        <SidebarMenuButton asChild>
                          <a className="flex items-center gap-2 text-base">
                            <item.icon className="w-4 h-4" />
                            <span>{item.title}</span>
                          </a>
                        </SidebarMenuButton>
                      </item.Wrapper>
                    ) : (
                      <SidebarMenuButton asChild>
                        <a
                          href={item.url}
                          className="flex items-center gap-2 text-base"
                        >
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                        </a>
                      </SidebarMenuButton>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      {username && (
        <SidebarFooter>
          <NavUser user={user_info} />
        </SidebarFooter>
      )}
      <SidebarRail />
    </Sidebar>
  );
}
