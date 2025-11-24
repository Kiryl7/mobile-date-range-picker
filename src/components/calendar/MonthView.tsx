"use client";

import React from "react";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  isWithinInterval,
} from "date-fns";
import type { DateRange } from "../../types/dateRange";
import { DayCell } from "./DayCell";

type MonthViewProps = {
  monthStart: Date;
  range: DateRange;
  onSelectDate: (date: Date) => void;
};

export const MonthView: React.FC<MonthViewProps> = ({
  monthStart,
  range,
  onSelectDate,
}) => {
  const monthStartDate = startOfMonth(monthStart);
  const monthEndDate = endOfMonth(monthStartDate);

  const firstDay = startOfWeek(monthStartDate, { weekStartsOn: 1 });
  const lastDay = endOfWeek(monthEndDate, { weekStartsOn: 1 });

  const weeks: Date[][] = [];
  let current = firstDay;

  while (current <= lastDay) {
    const week: Date[] = [];
    for (let i = 0; i < 7; i++) {
      week.push(current);
      current = addDays(current, 1);
    }
    weeks.push(week);
  }

  const monthLabel = monthStartDate.toLocaleDateString("ru-RU", {
    month: "long",
    year: "numeric",
  });

  const weekdayLabels = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

  return (
    <section className="px-4 py-3">
      <header className="flex items-baseline justify-between mb-2">
        <h2 className="text-base font-semibold capitalize">{monthLabel}</h2>
      </header>

      <div className="grid grid-cols-7 text-[11px] text-slate-400 mb-1">
        {weekdayLabels.map((d) => (
          <div key={d} className="text-center">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1">
        {weeks.map((week, wi) =>
          week.map((day) => {
            const isOutsideMonth = !isSameMonth(day, monthStartDate);
            const isToday = isSameDay(day, new Date());
            const { start, end } = range;

            let isInRange = false;
            let isStart = false;
            let isEnd = false;

            if (start && end) {
              isInRange = isWithinInterval(day, { start, end });
              isStart = isSameDay(day, start);
              isEnd = isSameDay(day, end);
            } else if (start && !end) {
              isStart = isSameDay(day, start);
            }

            return (
              <DayCell
                key={`${wi}-${day.toISOString()}`}
                date={day}
                label={day.getDate()}
                isInRange={isInRange}
                isStart={isStart}
                isEnd={isEnd}
                isToday={isToday}
                isOutsideMonth={isOutsideMonth}
                onSelect={onSelectDate}
              />
            );
          })
        )}
      </div>
    </section>
  );
};
