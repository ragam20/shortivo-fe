import { useEffect, useState } from "react";
import { getMonthLimit } from "../api/get-monthly-limit";
import type { MonthLimit } from "@/types/api";
import { Link } from "react-router";
import { paths } from "@/config/paths";

export function MonthLimitText({ refreshKey }: { refreshKey: number }) {
  const [usage, setUsage] = useState<MonthLimit>();
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    getMonthLimit()
      .then((data) => {
        if (active) {
          setUsage(data);
          setError(false);
        }
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, [refreshKey]);
  return (
    <section className="panel flex flex-col justify-center gap-4 p-6 sm:p-8">
      <h2 className="text-lg font-semibold tracking-tight">Monthly usage</h2>
      {error ? (
        <p role="alert">Usage is unavailable.</p>
      ) : usage ? (
        <>
          <p className="text-muted-foreground">
            <strong className="text-3xl font-semibold tracking-tight text-foreground">
              {usage.currLimit}
            </strong>{" "}
            / {usage.monthlyLimit} links
          </p>
          <progress
            aria-label="Monthly links used"
            value={usage.currLimit}
            max={usage.monthlyLimit}
            className="h-2.5 w-full overflow-hidden rounded-full accent-primary [&::-webkit-progress-bar]:bg-accent [&::-webkit-progress-value]:bg-primary"
          />
          <Link
            className="text-sm font-semibold text-primary hover:underline"
            to={paths.pricing.path}
          >
            Compare plans
          </Link>
        </>
      ) : (
        <p>Loading usage…</p>
      )}
    </section>
  );
}
