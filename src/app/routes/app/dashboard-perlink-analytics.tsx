import { ContentLayout } from "@/components/layouts/content-layout";
import { paths } from "@/config/paths";
import {
  EngagementByDevice,
  Devices,
} from "@/features/analytics/components/engagements-by-device";
import {
  EngagementByReferrer,
  Referrers,
} from "@/features/analytics/components/engagements-by-referrer";
import {
  EngagementOvertime,
  Timeline,
} from "@/features/analytics/components/engagements-overtime";
import { FilterBoxAnalytics } from "@/features/analytics/components/filter-box-analytics";
import {
  TotalClickCount,
  ClickStats,
} from "@/features/analytics/components/total-click-count";
import { PreviewNotice } from "@/features/analytics/components/analytics-preview";
import {
  dummyTotalClicks,
  dummyEngagementByOvertime,
  dummyEngagementByDevice,
  dummyEngagementByReferrer,
} from "@/features/analytics/data";
import type { DateRange } from "@/types/types";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router";
import { useLink } from "@/features/link/hooks/use-link";
import { CopyAbleLinkText } from "@/components/ui/text/copyable-link-text";

export function DashboardPerLinkAnalyticsRoute({
  preview = false,
}: {
  preview?: boolean;
}) {
  const { linkId } = useParams();
  const link = useLink(preview ? undefined : linkId);
  const [range, setRange] = useState<DateRange>();
  return (
    <ContentLayout>
      <div className="grid grid-cols-1 gap-5">
        <Link
          to={paths.app.analytics.getHref()}
          className="flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          Analytics
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 max-w-full">
            <h1
              className="page-title truncate"
              title={link?.title ?? undefined}
            >
              {link?.title || "Link analytics"}
            </h1>
            {link && (
              <CopyAbleLinkText text={link.shortURL} fontStyle="truncate" />
            )}
            {link === null && (
              <p className="text-sm text-muted-foreground">
                Link details are unavailable.
              </p>
            )}
          </div>
          {!preview && <FilterBoxAnalytics value={range} onChange={setRange} />}
        </div>
        {preview && <PreviewNotice />}
        <section className="panel p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-lg font-semibold tracking-tight">
              Clicks over time
            </h2>
            {preview ? (
              <ClickStats clicks={dummyTotalClicks} />
            ) : (
              <TotalClickCount dateRange={range} />
            )}
          </div>
          {preview ? (
            <Timeline items={dummyEngagementByOvertime} />
          ) : (
            <EngagementOvertime dateRange={range} />
          )}
        </section>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {preview ? (
            <>
              <Devices items={dummyEngagementByDevice} />
              <Referrers items={dummyEngagementByReferrer} />
            </>
          ) : (
            <>
              <EngagementByDevice dateRange={range} />
              <EngagementByReferrer dateRange={range} />
            </>
          )}
        </div>
      </div>
    </ContentLayout>
  );
}
