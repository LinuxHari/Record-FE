import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type LogoutConfirmationDialogProps = {
  open: boolean;
  isLoggingOut: boolean;
  onOpenChange: () => void;
  onConfirm: () => void;
};

const LogoutConfirmationDialog = ({
  open,
  isLoggingOut,
  onOpenChange,
  onConfirm,
}: LogoutConfirmationDialogProps) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="p-6">
      <div className="space-y-2 pr-8">
        <DialogTitle>Log out?</DialogTitle>
        <DialogDescription>
          Are you sure you want to log out of your account?
        </DialogDescription>
      </div>
      <div className="mt-6 flex justify-end gap-3">
        <Button
          type="button"
          className="button"
          variant="outline"
          onClick={onOpenChange}
          disabled={isLoggingOut}
        >
          Cancel
        </Button>
        <Button
          type="button"
          variant="destructive"
          className="button"
          onClick={onConfirm}
          disabled={isLoggingOut}
        >
          {isLoggingOut ? "Logging out…" : "Log out"}
        </Button>
      </div>
    </DialogContent>
  </Dialog>
);

export default LogoutConfirmationDialog;
