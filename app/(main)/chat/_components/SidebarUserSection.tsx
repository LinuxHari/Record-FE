import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CircleUserRound, LogOut } from "lucide-react"
import { useUserStore } from "../../provider";

type SidebarUserSectionProps = {
    closeLogoutDialog: () => void;
    isLoggingOut: boolean;
}

const SidebarUserSection = ({ isLoggingOut, closeLogoutDialog }: SidebarUserSectionProps) => {
  const username = useUserStore(selector => selector.username)
  return (
    <Card className="gap-0 rounded-xl border-sidebar-border bg-sidebar py-0 text-sidebar-foreground shadow-none ring-0">
          <CardContent className="flex items-center gap-3 p-3">
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sidebar-accent text-sidebar-accent-foreground"
            >
              <CircleUserRound className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">{username}</span>
              <span className="block truncate text-xs text-muted-foreground">
                Signed in
              </span>
            </span>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              className="button bg-transparent hover:bg-transparent"
              onClick={closeLogoutDialog}
              disabled={isLoggingOut}
              aria-label="Log out"
              title="Log out"
            >
              <LogOut className="size-4" />
              <span>{isLoggingOut ? "Logging out…" : "Log out"}</span>
            </Button>
          </CardContent>
        </Card>
  )
}

export default SidebarUserSection