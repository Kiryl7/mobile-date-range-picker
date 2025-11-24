"use client";

import { useState } from "react";
import type { DateRange } from "../types/dateRange";

export function useDateRange() {
  const [range, setRange] = useState<DateRange>({ start: null, end: null });

  const selectDate = (date: Date) => {
    const { start, end } = range;

    if (!start && !end) {
      setRange({ start: date, end: null });
      return;
    }

    if (start && !end) {
      if (date.getTime() === start.getTime()) {
        setRange({ start: null, end: null });
        return;
      }

      if (date < start) {
        setRange({ start: date, end: start });
      } else {
        setRange({ start, end: date });
      }
      return;
    }

    setRange({ start: date, end: null });
  };

  const reset = () => setRange({ start: null, end: null });

  return { range, selectDate, reset };
}
