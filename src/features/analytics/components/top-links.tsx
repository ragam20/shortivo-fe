import { Skeleton } from "@/components/ui/skeleton";
import { paths } from "@/config/paths";
import { ChartNoAxesColumn, ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { useTopLink } from "../api/get-top-link";
import { LinkCount } from "./link-count";
import type { DateRange } from "@/types/types";
import type { Link as LinkData } from "@/types/api";

export function AnalyticsOverview({ dateRange }: { dateRange?: DateRange }) {
  const { topLink, error, loading } = useTopLink(3, dateRange);
  return (
    <>
      <LinkCount
        dateRange={dateRange}
        top={error ? undefined : topLink[0]?.shortURL}
      />
      {loading ? (
        <Skeleton
          role="status"
          aria-label="Loading top links"
          className="h-60 bg-white"
        />
      ) : error ? (
        <p role="alert">Couldn’t load top links.</p>
      ) : (
        <RankedLinks links={topLink} />
      )}
    </>
  );
}

export function RankedLinks({
  links,
  preview = false,
}: {
  links: Pick<LinkData, "id" | "shortURL" | "originalURL" | "clickCount">[];
  preview?: boolean;
}) {
  return (
    <section className="panel">
      <h2 className="border-b px-5 py-5 text-lg font-semibold tracking-tight sm:px-6">
        Top links by clicks
      </h2>
      {links.length ? (
        <ol className="divide-y">
          {links.map((link) => (
            <li key={link.id}>
              <Link
                to={
                  preview
                    ? paths.app.analytics.preview.getHref()
                    : paths.app.analytics.perlink.getHref(String(link.id))
                }
                className="flex items-center gap-3 p-5 hover:bg-muted sm:gap-5 sm:px-6"
              >
                <ChartNoAxesColumn className="hidden size-5 text-primary sm:block" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-primary">
                    {link.shortURL}
                  </p>
                  <p className="mt-1 truncate text-sm text-muted-foreground">
                    {link.originalURL}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold tabular-nums">
                    {link.clickCount.toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground">Clicks</p>
                </div>
                <ChevronRight className="size-4 text-muted-foreground" />
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <p className="p-6 text-muted-foreground">No links for this period.</p>
      )}
    </section>
  );
}
