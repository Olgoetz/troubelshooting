import {
  createFileRoute,
  Link,
  Outlet,
  redirect,
} from "@tanstack/react-router";
import { sidebarItems } from "@/lib/constants";

import LogoutButton from "@/components/LogoutButton";
import { authService } from "@/lib/services/authService";

export const Route = createFileRoute("/(protected)/admin")({
  beforeLoad: async ({ context }) => {
    const result = await context.queryClient.ensureQueryData({
      queryKey: ["admin"],
      queryFn: () => authService.getLoggedInUser(),

      staleTime: 1000 * 60 * 5, // 5 minutes - data stays fresh for 5 minutes
      revalidateIfStale: true,
    });

    if (!result) {
      throw redirect({ to: "/admin/login" });
    }

    const user = result.user;

    return { user };
  },
  component: AdminLayoutComponent,
});

function AdminLayoutComponent() {
  const { user } = Route.useRouteContext();
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-40">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-lg font-semibold text-pink">
              ← Zurück zur Website
            </Link>
            <span className="text-muted-foreground">|</span>
            <h1 className="text-xl font-semibold">Admin Dashboard</h1>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">
              Willkommen zurück, {user.name}
            </span>
            <LogoutButton />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-card border-r min-h-[calc(100vh-73px)] p-6">
          <nav className="space-y-2">
            {sidebarItems.map((item) => (
              <Link
                key={item.href}
                to={item.disabled ? "#" : item.href}
                activeProps={{ className: "bg-muted/50 text-pink" }}
                activeOptions={{ exact: true }}
                className={`
                  flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors
                  ${
                    item.disabled
                      ? "text-muted-foreground cursor-not-allowed opacity-50"
                      : "hover:bg-muted text-foreground hover:text-pink"
                  }
                `}
              >
                <span className="text-lg">
                  <item.icon className="w-5 h-5" />
                </span>
                <span className="font-medium">{item.title}</span>
                {item.disabled && (
                  <span className="text-xs bg-muted px-2 py-1 rounded">
                    Bald
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
