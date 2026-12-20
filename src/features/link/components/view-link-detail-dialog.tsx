import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CopyAbleLinkText } from "@/components/ui/text/copyable-link-text";
import { Small } from "@/components/ui/typography";
import type { Link } from "@/types/api";
import { formatDateTimeCompact } from "@/utils/date-util";

type ViewLinkDetailDialogProps = {
  link: Link | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const DetailRow = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="grid min-w-0 grid-cols-1 gap-1 wrap-anywhere">
      <Small className="font-medium text-muted-foreground">{label}</Small>
      {children}
    </div>
  );
};

export const ViewLinkDetailDialog = ({
  link,
  open,
  onOpenChange,
}: ViewLinkDetailDialogProps) => {
  if (!link) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader className="space-y-1">
          <DialogTitle>Link details</DialogTitle>
          <DialogDescription>
            Copy your short link or open the destination.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-5">
          <DetailRow label="Title">
            <p className="text-sm font-medium text-stone-900">{link.title}</p>
          </DetailRow>

          <DetailRow label="Short URL">
            <CopyAbleLinkText
              text={link.shortURL}
              className="text-sm"
              fontStyle="font-medium"
            />
          </DetailRow>

          <DetailRow label="Destination URL">
            <a
              href={link.originalURL}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all text-sm font-medium text-stone-900 hover:underline"
            >
              {link.originalURL}
            </a>
          </DetailRow>

          <DetailRow label="Description">
            <p className="text-sm text-stone-700">
              {link.description || "No description available."}
            </p>
          </DetailRow>

          <div className="grid gap-4 md:grid-cols-2">
            <DetailRow label="Created">
              <p className="text-sm text-stone-700">
                {formatDateTimeCompact(new Date(link.createdAt))}
              </p>
            </DetailRow>

            <DetailRow label="Last updated">
              <p className="text-sm text-stone-700">
                {formatDateTimeCompact(new Date(link.updatedAt))}
              </p>
            </DetailRow>
          </div>
        </div>

        <DialogFooter
          className="m-0 bg-transparent p-0 pt-4"
          showCloseButton={false}
        >
          <Button
            variant="outline"
            onClick={() => {
              onOpenChange(false);
            }}
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
