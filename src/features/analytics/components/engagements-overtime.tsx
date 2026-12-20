import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Filler,
} from "chart.js";
import { useEgagementByOvertime } from "../api/get-by-overtime";
import { useParams } from "react-router";
import type { DateRange } from "@/types/types";
import type { GetTotalEngagementByOvertime } from "@/types/api";
import { format } from "date-fns";
ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Filler,
);

export function EngagementOvertime({ dateRange }: { dateRange?: DateRange }) {
  const { linkId } = useParams();
  const { totalEgagements, error } = useEgagementByOvertime(
    linkId ?? "",
    dateRange,
  );
  return error ? (
    <p role="alert">Couldn’t load click history.</p>
  ) : (
    <Timeline items={totalEgagements} />
  );
}
export function Timeline({ items }: { items: GetTotalEngagementByOvertime[] }) {
  if (!items.length)
    return (
      <p className="mt-6 text-muted-foreground">No clicks for this period.</p>
    );
  const labels = items.map((i) => format(new Date(i.date), "MMM d"));
  return (
    <div className="relative mt-6 h-52">
      <Line
        role="img"
        aria-label={items
          .map((d, i) => labels[i] + ": " + d.clicks + " clicks")
          .join(", ")}
        data={{
          labels,
          datasets: [
            {
              label: "Clicks",
              data: items.map((i) => i.clicks),
              fill: true,
              backgroundColor: "#6d38e012",
              borderColor: "#6d38e0",
              borderWidth: 2.5,
              pointBackgroundColor: "#6d38e0",
              pointRadius: items.length > 20 ? 0 : 3,
              pointHoverRadius: 5,
              cubicInterpolationMode: "monotone",
            },
          ],
        }}
        options={{
          animation: false,
          maintainAspectRatio: false,
          interaction: { intersect: false, mode: "index" },
          plugins: { legend: { display: false } },
          scales: {
            x: {
              grid: { display: false },
              ticks: { maxRotation: 0, maxTicksLimit: 9 },
            },
            y: {
              beginAtZero: true,
              border: { display: false },
              grid: { color: "#eeeef6" },
              ticks: { precision: 0, maxTicksLimit: 5 },
            },
          },
        }}
      />
    </div>
  );
}
