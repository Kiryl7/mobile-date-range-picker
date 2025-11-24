"use client";

import React, { useMemo } from "react";
import { addMonths, startOfMonth } from "date-fns";
import { useDateRange } from "../../hooks/useDateRange";
import { MonthView } from "./MonthView";

const MONTHS_BEFORE = 4;
const MONTHS_AFTER = 8;

function formatRange(start: Date | null, end: Date | null) {
  if (!start && !end) return "Выберите даты";
  if (start && !end) {
    return `С ${start.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "short",
    })}`;
  }
  if (start && end) {
    return `${start.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "short",
    })} — ${end.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "short",
    })}`;
  }
  return "";
}

export const MobileDateRangePicker: React.FC = () => {
  const { range, selectDate, reset } = useDateRange();
  const today = new Date();

  const months = useMemo(() => {
    const list: Date[] = [];
    for (let i = -MONTHS_BEFORE; i <= MONTHS_AFTER; i++) {
      list.push(startOfMonth(addMonths(today, i)));
    }
    return list;
  }, [today]);

  return (
    <div className="flex flex-col h-[100vh] max-h-[100vh] bg-white">
      <header className="px-4 pt-4 pb-3 border-b border-slate-100 flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-[11px] uppercase tracking-wide text-slate-400">
            Даты поездки
          </span>
          <span className="text-sm font-semibold">
            {formatRange(range.start, range.end)}
          </span>
        </div>
        {range.start && (
          <button
            onClick={reset}
            className="text-xs text-blue-600 font-medium active:scale-95 transition-transform"
          >
            Сбросить
          </button>
        )}
      </header>

      <div className="flex-1 overflow-y-auto [scroll-behavior:smooth] [-webkit-overflow-scrolling:touch]">
        {months.map((monthStart) => (
          <MonthView
            key={monthStart.toISOString()}
            monthStart={monthStart}
            range={range}
            onSelectDate={selectDate}
          />
        ))}

        <div className="h-6" />
      </div>

      <footer className="border-t border-slate-100 p-4 bg-white shadow-[0_-4px_10px_rgba(15,23,42,0.04)]">
        <button
          className="w-full py-3 rounded-xl bg-blue-500 text-white text-sm font-semibold active:scale-95 transition-transform disabled:bg-slate-200 disabled:text-slate-400"
          disabled={!range.start || !range.end}
        >
          Продолжить
        </button>
      </footer>
    </div>
  );
};
