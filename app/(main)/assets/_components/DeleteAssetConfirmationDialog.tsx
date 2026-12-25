import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type DeleteAssetConfirmationDialogProps = {
  open: boolean;
  assetName: string;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
};

const DeleteAssetConfirmationDialog = ({
  open,
  assetName,
  onOpenChange,
  onConfirm,
}: DeleteAssetConfirmationDialogProps) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="p-6">
      <div className="space-y-2 pr-8">
        <DialogTitle>Delete asset?</DialogTitle>
        <DialogDescription>
          Are you sure you want to delete {assetName} from your asset library?
        </DialogDescription>
      </div>
      <div className="mt-6 flex justify-end gap-3">
        <Button
          type="button"
          className="button"
          variant="outline"
          onClick={() => onOpenChange(false)}
        >
          Cancel
        </Button>
        <Button className="button" type="button" variant="destructive" onClick={onConfirm}>
          Delete asset
        </Button>
      </div>
    </DialogContent>
  </Dialog>
);

export default DeleteAssetConfirmationDialog;
