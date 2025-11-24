"use client";

import React, { useRef } from "react";

type DayCellProps = {
  date: Date;
  label: number;
  isInRange: boolean;
  isStart: boolean;
  isEnd: boolean;
  isToday: boolean;
  isOutsideMonth: boolean;
  onSelect: (date: Date) => void;
};

type TouchState = {
  pointerId: number;
  startY: number;
} | null;

export const DayCell: React.FC<DayCellProps> = ({
  date,
  label,
  isInRange,
  isStart,
  isEnd,
  isToday,
  isOutsideMonth,
  onSelect,
}) => {
  const touchState = useRef<TouchState>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    // Мышь: просто сразу выбираем дату (десктоп)
    if (e.pointerType === "mouse") {
      onSelect(date);
      return;
    }

    // Тач/стилус: запоминаем начальную точку
    touchState.current = {
      pointerId: e.pointerId,
      startY: e.clientY,
    };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    // Для мыши уже обработали в pointerdown
    if (e.pointerType === "mouse") return;

    if (!touchState.current) return;
    if (touchState.current.pointerId !== e.pointerId) return;

    const delta = Math.abs(e.clientY - touchState.current.startY);

    // Если палец почти не двигался — считаем жестом "тап", а не скроллом
    if (delta < 20) {
      onSelect(date);
    }

    touchState.current = null;
  };

  const baseText = isOutsideMonth ? "text-slate-300" : "text-slate-900";
  const inRangeBg = isInRange ? "bg-blue-50" : "";
  const startEndBg = isStart || isEnd ? "bg-blue-500 text-white" : "";
  const todayRing = isToday && !isStart && !isEnd ? "ring ring-blue-400" : "";

  return (
    <button
      type="button"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className={[
        "relative flex items-center justify-center aspect-square text-sm select-none",
        "transition-transform active:scale-95",
        "[touch-action:manipulation]",
        baseText,
        inRangeBg,
        todayRing,
      ].join(" ")}
    >
      <div
        className={[
          "flex items-center justify-center w-8 h-8 rounded-full",
          startEndBg,
        ].join(" ")}
      >
        <span>{label}</span>
      </div>
    </button>
  );
};
