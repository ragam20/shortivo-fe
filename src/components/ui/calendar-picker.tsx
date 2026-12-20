import { Calendar as CalendarIcon } from "lucide-react";
import { Button } from "./button";
import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "./dialog";
import { Calendar } from "./calendar";
import { isValidDateRange, toDateRange } from "@/utils/date-util";
import type { DateRange } from "react-day-picker";
import { endOfDay, format, startOfDay } from "date-fns";

type CalendarPickerProps = {
  value?: DateRange;
  onDateChange: (date: { from: Date; to: Date }) => void;
  title: string;
};

const presets = [
  ["Last hour", "1h"],
  ["Last 24 hours", "24h"],
  ["Last 7 days", "7d"],
  ["Last 30 days", "30d"],
  ["Last 60 days", "60d"],
  ["Last 90 days", "90d"],
];
function label(range?: DateRange) {
  if (!range?.from || !range.to) return "";
  if (range.to.getTime() - range.from.getTime() <= 3600000)
    return (
      format(range.from, "MMM d, HH:mm") +
      " – " +
      format(range.to, "MMM d, HH:mm")
    );
  return (
    format(range.from, "MMM d, yyyy") + " – " + format(range.to, "MMM d, yyyy")
  );
}
export function CalendarPicker({
  onDateChange,
  title,
  value: applied,
}: CalendarPickerProps) {
  const [range, setRange] = useState<DateRange>();
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(new Date());
  const valid = isValidDateRange(range?.from, range?.to);
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) {
          setRange(applied);
          setMonth(applied?.from ?? new Date());
        }
        setOpen(next);
      }}
    >
      <DialogTrigger asChild>
        <Button variant="outline" className="max-w-full">
          <CalendarIcon />
          <span className="truncate">{label(applied) || title}</span>
        </Button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="gap-4 sm:max-w-[430px]"
      >
        <DialogTitle>{title}</DialogTitle>
        <div className="flex flex-wrap gap-2">
          {presets.map(([name, value]) => (
            <Button
              key={value}
              size="sm"
              variant="secondary"
              onClick={() => {
                const next = toDateRange(value);
                setMonth(next.from);
                setRange(next);
              }}
            >
              {name}
            </Button>
          ))}
        </div>
        <Calendar
          mode="range"
          month={month}
          onMonthChange={setMonth}
          selected={range}
          onSelect={(next) =>
            setRange(
              next?.from && next.to
                ? { from: startOfDay(next.from), to: endOfDay(next.to) }
                : next,
            )
          }
          className="w-full p-0"
        />
        <p
          role="status"
          className={valid ? "text-muted-foreground" : "text-destructive"}
        >
          {valid
            ? label(range) || "Select a date range."
            : "Select a range of up to 90 days."}
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            disabled={!range?.from || !range.to || !valid}
            onClick={() => {
              if (range?.from && range.to) {
                onDateChange({ from: range.from, to: range.to });
                setOpen(false);
              }
            }}
          >
            Apply dates
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
