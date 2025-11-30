import { Button } from "@/components/ui/button";
import { deleteSession } from "@/lib/server/auth";
import { useServerFn } from "@tanstack/react-start";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const logout = useServerFn(deleteSession);
  return (
    <Button
      onClick={() => logout()}
      variant="outline"
      size="sm"
      className="hover:bg-destructive hover:text-white"
    >
      <LogOut className="w-4 h-4 mr-2" />
      Abmelden
    </Button>
  );
}
