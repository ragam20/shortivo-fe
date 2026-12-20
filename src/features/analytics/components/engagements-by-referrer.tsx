import { useParams } from "react-router";
import { useEngagementByReferrer } from "../api/get-by-referrer";
import type { DateRange } from "@/types/types";
import type { GetTotalEngagementByReferer } from "@/types/api";

export function EngagementByReferrer({ dateRange }: { dateRange?: DateRange }) {
  const { linkId } = useParams();
  const { engagementByReferrers, error } = useEngagementByReferrer(
    linkId ?? "",
    dateRange,
  );
  return error ? (
    <p role="alert">Couldn’t load referrers.</p>
  ) : (
    <Referrers items={engagementByReferrers} />
  );
}
export function Referrers({ items }: { items: GetTotalEngagementByReferer[] }) {
  const max = Math.max(1, ...items.map((i) => i.clicks));
  return (
    <section className="panel p-6">
      <h2 className="text-lg font-semibold tracking-tight">
        Clicks by referrer
      </h2>
      {items.length ? (
        <ul className="mt-5 space-y-2 text-sm">
          {items
            .toSorted((a, b) => b.clicks - a.clicks)
            .map((item, i) => (
              <li
                key={i}
                className="relative flex items-center justify-between gap-2 px-3 py-2"
              >
                <div
                  className="absolute inset-y-0 left-0 rounded-md bg-accent"
                  style={{ width: (item.clicks / max) * 100 + "%" }}
                />
                <span className="relative truncate" title={item.referer}>
                  {item.referer?.trim() || "Unknown"}
                </span>
                <strong className="relative font-semibold tabular-nums">
                  {item.clicks.toLocaleString()}
                </strong>
              </li>
            ))}
        </ul>
      ) : (
        <p className="mt-5 text-muted-foreground">
          No referrer data for this period.
        </p>
      )}
    </section>
  );
}
