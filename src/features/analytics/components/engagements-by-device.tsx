import { Chart as ChartJS, ArcElement, Tooltip } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { useParams } from "react-router";
import { useEngagementByDevice } from "../api/get-by-device";
import type { DateRange } from "@/types/types";
import type { GetTotalEngagementByDevice } from "@/types/api";
ChartJS.register(ArcElement, Tooltip);
export function EngagementByDevice({ dateRange }: { dateRange?: DateRange }) {
  const { linkId } = useParams();
  const { engagementByDevice, error } = useEngagementByDevice(
    linkId ?? "",
    dateRange,
  );
  return error ? (
    <p role="alert">Couldn’t load devices.</p>
  ) : (
    <Devices items={engagementByDevice} />
  );
}
const palette = ["#6d38e0", "#28b4a4", "#f9a556", "#adc0df"];
export function Devices({ items }: { items: GetTotalEngagementByDevice[] }) {
  const labels = items.map((i) => i.device?.trim() || "Unknown");
  const total = items.reduce((sum, i) => sum + i.clicks, 0);
  return (
    <section className="panel p-6">
      <h2 className="text-lg font-semibold tracking-tight">Clicks by device</h2>
      {total ? (
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <div className="relative mx-auto size-40">
            <Doughnut
              aria-hidden="true"
              data={{
                labels,
                datasets: [
                  {
                    label: "Clicks",
                    data: items.map((i) => i.clicks),
                    backgroundColor: palette,
                    borderWidth: 3,
                  },
                ],
              }}
              options={{
                animation: false,
                cutout: "72%",
                plugins: { legend: { display: false } },
              }}
            />
          </div>
          <ul className="min-w-36 flex-1 space-y-3 text-sm">
            {items.map((item, i) => (
              <li key={i} className="flex items-center gap-2 capitalize">
                <span
                  className="size-2.5 rounded-full"
                  style={{ background: palette[i % palette.length] }}
                />
                {labels[i]}
                <strong className="ml-auto font-semibold tabular-nums">
                  {item.clicks.toLocaleString()}
                </strong>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-5 text-muted-foreground">
          No device data for this period.
        </p>
      )}
    </section>
  );
}
