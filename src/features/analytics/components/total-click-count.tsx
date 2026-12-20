import type { GetClicks } from "@/types/api";
import { useLinkClicksById } from "../api/get-total-click-by-id";
import { useParams } from "react-router";
import type { DateRange } from "@/types/types";

export function TotalClickCount({ dateRange }: { dateRange?: DateRange }) {
  const { linkId } = useParams();
  const { linkClicks, error } = useLinkClicksById(linkId ?? "", dateRange);
  return error ? (
    <p role="alert">Couldn’t load clicks.</p>
  ) : (
    <ClickStats clicks={linkClicks} />
  );
}
export function ClickStats({ clicks }: { clicks: GetClicks | null }) {
  return (
    <dl className="flex gap-6 sm:gap-12">
      {["Total clicks", "Unique clicks"].map((label, i) => (
        <div key={label}>
          <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
          <dd className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">
            {(i ? clicks?.uniqueClick : clicks?.totalClick)?.toLocaleString() ??
              "—"}
          </dd>
        </div>
      ))}
    </dl>
  );
}
