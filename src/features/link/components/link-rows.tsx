import { useContext, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Link } from "@/types/api";
import {
  Link as LinkIcon,
  Ellipsis as EllipsisIcon,
  Pencil as PencilIcon,
  Eye as EyeIcon,
  ChartColumn as ChartColumnIcon,
  Lock as LockIcon,
} from "lucide-react";
import { CopyAbleLinkText } from "@/components/ui/text/copyable-link-text";
import {
  MenuPopover,
  type MenuItem,
} from "@/components/ui/popover/popover-menu";
import { useNavigate } from "react-router";
import { paths } from "@/config/paths";
import { ViewLinkDetailDialog } from "./view-link-detail-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import type { useLinks } from "../hooks/use-links";
import { AuthContext } from "@/lib/auth-context";
import { PLAN } from "@/types/types";

type LinkRowsProps = {
  result: ReturnType<typeof useLinks>;
  emptyMessage: string;
};
export function LinkRows({ result, emptyMessage }: LinkRowsProps) {
  const { links, isLoading, error, refetch } = result;
  const ctx = useContext(AuthContext);
  const [selectedLink, setSelectedLink] = useState<Link | null>(null);

  const navigate = useNavigate();
  const isFreePlan = ctx?.account?.plan?.code === PLAN.FREE;
  const getCardMenuItems = (link: Link): MenuItem[] => [
    {
      label: "Analytics",
      icon: ChartColumnIcon,
      trailingIcon: isFreePlan ? LockIcon : undefined,
      disabled: isFreePlan,
      onClick() {
        if (isFreePlan) {
          return;
        }

        navigate(paths.app.analytics.perlink.getHref(link.id.toString()));
      },
    },
    {
      label: "Edit link",
      icon: PencilIcon,
      onClick: () => {
        navigate(paths.app.links.edit.getHref(link.id));
      },
    },
    {
      label: "View details",
      icon: EyeIcon,
      onClick: () => {
        setSelectedLink(link);
      },
    },
  ];

  return (
    <>
      <div className="panel">
        {isLoading ? (
          <div className="space-y-4 p-5">
            {Array.from({ length: 3 }, (_, i) => (
              <Skeleton key={i} className="h-16" />
            ))}
          </div>
        ) : error ? (
          <div role="alert" className="p-6">
            Couldn’t load links.{" "}
            <Button variant="link" onClick={refetch}>
              Try again
            </Button>
          </div>
        ) : links.length ? (
          <ul className="divide-y">
            {links.map((link) => (
              <li
                key={link.id}
                className="flex items-center gap-3 p-4 sm:gap-5 sm:px-6"
              >
                <div className="hidden rounded-xl bg-accent p-3 text-primary sm:block">
                  <LinkIcon className="size-5" />
                </div>
                <div className="min-w-0 flex-1 lg:grid lg:grid-cols-[1fr_40%] lg:items-center lg:gap-5">
                  <div className="min-w-0">
                    <h2 className="truncate font-semibold tracking-tight">
                      {link.title || link.originalURL}
                    </h2>
                    <a
                      className="mt-1 block truncate text-sm text-muted-foreground hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={link.originalURL}
                    >
                      {link.originalURL}
                    </a>
                  </div>
                  <CopyAbleLinkText text={link.shortURL} fontStyle="truncate" />
                </div>
                <MenuPopover items={getCardMenuItems(link)}>
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label={"Actions for " + (link.title || link.shortURL)}
                  >
                    <EllipsisIcon className="size-5" />
                  </Button>
                </MenuPopover>
              </li>
            ))}
          </ul>
        ) : (
          <p className="p-10 text-center text-muted-foreground">
            {emptyMessage}
          </p>
        )}
      </div>
      <ViewLinkDetailDialog
        link={selectedLink}
        open={!!selectedLink}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedLink(null);
          }
        }}
      />
    </>
  );
}
