import { ContentLayout } from "@/components/layouts/content-layout";
import { AnalyticsPreview } from "@/features/analytics/components/analytics-preview";
import { FilterBoxAnalytics } from "@/features/analytics/components/filter-box-analytics";
import { AnalyticsOverview } from "@/features/analytics/components/top-links";
import { AuthContext } from "@/lib/auth-context";
import { PLAN, type DateRange } from "@/types/types";
import { useContext, useState } from "react";

export function AnalyticsRoute() {
  const free = useContext(AuthContext)?.account?.plan?.code === PLAN.FREE;
  const [range, setRange] = useState<DateRange>();
  return (
    <ContentLayout>
      <div className="grid grid-cols-1 gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="page-title">Analytics</h1>
          {!free && <FilterBoxAnalytics value={range} onChange={setRange} />}
        </div>
        {free ? (
          <AnalyticsPreview />
        ) : (
          <AnalyticsOverview
            key={range ? range.from + range.to : "all"}
            dateRange={range}
          />
        )}
      </div>
    </ContentLayout>
  );
}
