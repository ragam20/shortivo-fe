import { ChartNoAxesColumn, Link2, Trophy } from "lucide-react";
import type { DateRange } from "@/types/types";
import { useTotalCreatedLink } from "../api/get-total-created-link";
import { useTotalClicks } from "../api/get-total-clicks";

export function LinkCount({
  dateRange,
  top,
}: {
  dateRange?: DateRange;
  top?: string;
}) {
  const { totalCreatedLink, error } = useTotalCreatedLink(dateRange);
  const { clicks, error: clickError } = useTotalClicks(dateRange);
  return (
    <Summary
      links={error ? undefined : totalCreatedLink?.totalLink}
      clicks={clickError ? undefined : clicks?.totalClick}
      top={top}
    />
  );
}

export function Summary({
  links,
  clicks,
  top,
}: {
  links?: number;
  clicks?: number;
  top?: string;
}) {
  const stats = [
    {
      label: "Links created",
      icon: Link2,
      value: links?.toLocaleString(),
      color: "bg-accent text-primary",
    },
    {
      label: "Total clicks",
      icon: ChartNoAxesColumn,
      value: clicks?.toLocaleString(),
      color: "bg-teal-50 text-teal-700",
    },
    {
      label: "Top link",
      icon: Trophy,
      value: top,
      color: "bg-orange-50 text-orange-700",
    },
  ];
  return (
    <dl className="grid grid-cols-2 gap-4 lg:grid-cols-[1fr_1fr_1.5fr]">
      {stats.map(({ label, icon: Icon, value, color }) => (
        <div
          key={label}
          className="panel p-4 last:col-span-2 sm:p-6 lg:last:col-span-1"
        >
          <dt className="flex flex-wrap items-center gap-2 text-sm font-medium text-muted-foreground">
            <span className={`rounded-lg p-2 ${color}`}>
              <Icon className="size-4" />
            </span>
            {label}
          </dt>
          <dd
            title={value}
            className="mt-4 truncate text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl"
          >
            {value ?? "—"}
          </dd>
        </div>
      ))}
    </dl>
  );
}
