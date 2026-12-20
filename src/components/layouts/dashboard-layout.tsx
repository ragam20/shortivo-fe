import { Sidebar, SidebarProvider, SidebarTrigger } from "../ui/sidebar";
import { Brand } from "../ui/brand";
import { Head } from "../seo/head";
import { useContext } from "react";
import { paths } from "@/config/paths";
import {
  ChartNoAxesColumn,
  Link2,
  House,
  ChevronDown,
  Layers,
} from "lucide-react";
import { Link, NavLink, useLocation } from "react-router";
import { UserAvatar } from "../ui/avatar/user-avatar";
import { AvatarPopOver } from "../ui/popover/popover-avatar";
import { AuthContext } from "@/lib/auth-context";
import { useSidebar } from "@/hooks/use-sidebar";

const menus = [
  { title: "Home", icon: House, href: paths.app.home.getHref() },
  { title: "Links", icon: Link2, href: paths.app.links.getHref() },
  {
    title: "Analytics",
    icon: ChartNoAxesColumn,
    href: paths.app.analytics.getHref(),
  },
];
function Navigation() {
  const { setOpenMobile } = useSidebar();
  return (
    <Sidebar collapsible="icon">
      <div className="flex h-[72px] items-center justify-between border-b px-6 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
        <Brand dashboard />
        <SidebarTrigger className="md:hidden" />
      </div>
      <nav className="space-y-1.5 px-4 py-7 group-data-[collapsible=icon]:px-3">
        {menus.map(({ title, href, icon: Icon }) => (
          <NavLink
            key={href}
            onClick={() => setOpenMobile(false)}
            title={title}
            aria-label={title}
            to={href}
            end={title === "Home"}
            className="flex h-12 items-center gap-3 rounded-xl px-4 text-[15px] font-medium text-muted-foreground hover:bg-muted aria-[current=page]:bg-accent aria-[current=page]:font-semibold aria-[current=page]:text-primary group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
          >
            <Icon className="size-5" />
            <span className="group-data-[collapsible=icon]:hidden">
              {title}
            </span>
          </NavLink>
        ))}
      </nav>
    </Sidebar>
  );
}
export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const ctx = useContext(AuthContext);
  const { pathname } = useLocation();
  const current =
    menus.findLast((item) => pathname.startsWith(item.href)) ?? menus[0];
  if (!ctx?.account) return null;
  const { account } = ctx;
  return (
    <SidebarProvider className="bg-muted">
      <Head title={current.title + " | Shortivo"} description={current.title} />
      <Navigation />
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[72px] items-center gap-2 border-b bg-white px-3 sm:gap-3 sm:px-6">
          <SidebarTrigger />
          <span className="hidden border-l pl-5 text-sm font-medium text-muted-foreground md:block">
            Workspace
          </span>
          <div className="md:hidden">
            <Brand dashboard />
          </div>
          <Link
            to={paths.pricing.path}
            className="ml-auto flex items-center gap-1.5 max-[370px]:hidden rounded-lg bg-accent px-3 py-2 text-sm font-medium text-accent-foreground hover:bg-primary/15"
          >
            <Layers className="size-4" />
            {account.plan?.title || "Plans"}
            <span className="hidden sm:inline">
              {account.plan ? "plan" : ""}
            </span>
          </Link>
          <AvatarPopOver account={account} logout={ctx.logout}>
            <span className="flex items-center gap-2">
              <UserAvatar user={account.user} />
              <span className="hidden max-w-40 truncate text-sm font-medium lg:block">
                {account.user.username}
              </span>
              <ChevronDown className="hidden size-4 text-muted-foreground sm:block" />
            </span>
          </AvatarPopOver>
        </header>
        <main>{children}</main>
      </div>
    </SidebarProvider>
  );
}
