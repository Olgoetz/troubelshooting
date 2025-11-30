import { AdminLoginForm } from "@/components/forms";
import { getLoggedInUser } from "@/lib/server/auth";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/login")({
  beforeLoad: async () => {
    const user = await getLoggedInUser();
    if (user) {
      throw redirect({
        to: "/admin",
      });
    }
  },
  component: AdminLoginComponent,
});

function AdminLoginComponent() {
  return (
    <div className="flex items-center justify-center bg-background px-4 py-8">
      <div className="max-w-md w-full space-y-8 p-8 bg-card rounded-lg border shadow-lg">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Admin Login</h1>
          <p className="text-muted-foreground mt-2">
            Melde dich an, um das Dashboard zu verwalten
          </p>
        </div>
        <AdminLoginForm />
        <div className="text-center">
          <Link
            to="/"
            className="text-sm text-muted-foreground hover:text-pink"
          >
            ← Zurück zur Website
          </Link>
        </div>
      </div>
    </div>
  );
}
