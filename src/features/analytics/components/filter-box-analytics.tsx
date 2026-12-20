import { CalendarPicker } from "@/components/ui/calendar-picker";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import type { DateRange } from "@/types/types";

export function FilterBoxAnalytics({
  value,
  onChange,
}: {
  value?: DateRange;
  onChange: (date?: DateRange) => void;
}) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-2">
      <CalendarPicker
        value={value && { from: new Date(value.from), to: new Date(value.to) }}
        title="Filter by date"
        onDateChange={({ from, to }) => {
          onChange({ from: from.toISOString(), to: to.toISOString() });
        }}
      />
      {value && (
        <Button variant="ghost" onClick={() => onChange()}>
          <X />
          Clear filter
        </Button>
      )}
    </div>
  );
}
