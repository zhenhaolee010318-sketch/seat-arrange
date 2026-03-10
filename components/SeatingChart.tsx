"use client";

import { useState, forwardRef } from "react";
import {
  DndContext,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { Student, seatKey } from "@/types";
import { ROWS, COLS, PODIUM_LEFT, PODIUM_RIGHT } from "@/lib/seating-algorithm";
import SeatCard from "./SeatCard";

interface SeatingChartProps {
  seatingMap: Map<string, Student | null>;
  onSwap: (seatA: string, seatB: string) => void;
}

/** Map logical column (0-8) → CSS grid column (1-11), skipping aisle columns 4 & 8. */
function gridCol(col: number): number {
  if (col < 3) return col + 1;
  if (col < 6) return col + 2;
  return col + 3;
}

const SeatingChart = forwardRef<HTMLDivElement, SeatingChartProps>(
  function SeatingChart({ seatingMap, onSwap }, ref) {
    const [activeDragSeat, setActiveDragSeat] = useState<string | null>(null);

    const sensors = useSensors(
      useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
      useSensor(TouchSensor, {
        activationConstraint: { delay: 150, tolerance: 5 },
      })
    );

    function handleDragStart(event: DragStartEvent) {
      setActiveDragSeat(event.active.data.current?.seatId ?? null);
    }

    function handleDragEnd(event: DragEndEvent) {
      setActiveDragSeat(null);
      const { active, over } = event;
      if (!over) return;

      const fromSeat = active.data.current?.seatId as string;
      const toSeat = over.data.current?.seatId as string;

      if (fromSeat && toSeat && fromSeat !== toSeat) {
        onSwap(fromSeat, toSeat);
      }
    }

    function handleDragCancel() {
      setActiveDragSeat(null);
    }

    const activeStudent = activeDragSeat
      ? seatingMap.get(activeDragSeat) ?? null
      : null;

    return (
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <div ref={ref} className="flex flex-col gap-0">
          {/* 讲台 + 两侧座位 */}
          <div className="flex items-stretch gap-2">
            {/* 讲台左座位 */}
            <div style={{ width: 72, minHeight: 54 }}>
              <SeatCard
                seatId={PODIUM_LEFT}
                student={seatingMap.get(PODIUM_LEFT) ?? null}
              />
            </div>

            {/* 讲台 */}
            <div className="chalkboard px-6 py-5 text-center flex-1" aria-hidden="true">
              <p
                style={{
                  color: "var(--chalk)",
                  fontSize: "18px",
                  fontWeight: 300,
                  letterSpacing: "0.4em",
                }}
              >
                讲 台
              </p>
            </div>

            {/* 讲台右座位 */}
            <div style={{ width: 72, minHeight: 54 }}>
              <SeatCard
                seatId={PODIUM_RIGHT}
                student={seatingMap.get(PODIUM_RIGHT) ?? null}
              />
            </div>
          </div>
          <div className="chalk-tray h-1.5 rounded-b-sm mx-1" />

          {/* Seating grid */}
          <div
            className="classroom-floor mt-4 p-4 overflow-x-auto"
            role="region"
            aria-label="座位表"
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(3, minmax(68px, 1fr)) 20px repeat(3, minmax(68px, 1fr)) 20px repeat(3, minmax(68px, 1fr))",
                gridTemplateRows: `repeat(${ROWS}, 54px)`,
                gap: "6px",
                minWidth: "660px",
              }}
            >
              {Array.from({ length: ROWS }, (_, row) =>
                Array.from({ length: COLS }, (_, col) => {
                  const key = seatKey(row, col);
                  const student = seatingMap.get(key) ?? null;
                  return (
                    <div
                      key={key}
                      style={{ gridColumn: gridCol(col), gridRow: row + 1 }}
                    >
                      <SeatCard seatId={key} student={student} />
                    </div>
                  );
                })
              )}

              {/* Aisle dividers */}
              {Array.from({ length: ROWS }, (_, row) => [
                <div
                  key={`al-${row}`}
                  style={{ gridColumn: 4, gridRow: row + 1 }}
                  className="flex items-center justify-center"
                >
                  <div
                    style={{
                      width: 1,
                      height: "50%",
                      background: "var(--border-light)",
                    }}
                  />
                </div>,
                <div
                  key={`ar-${row}`}
                  style={{ gridColumn: 8, gridRow: row + 1 }}
                  className="flex items-center justify-center"
                >
                  <div
                    style={{
                      width: 1,
                      height: "50%",
                      background: "var(--border-light)",
                    }}
                  />
                </div>,
              ])}
            </div>

            {/* Zone labels */}
            <div className="flex justify-between mt-2 px-1">
              {["左区", "中区", "右区"].map((label) => (
                <span
                  key={label}
                  style={{
                    fontSize: "10px",
                    color: "var(--text-muted)",
                    letterSpacing: "0.05em",
                  }}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Drag overlay */}
        <DragOverlay dropAnimation={null}>
          {activeDragSeat && activeStudent ? (
            <div className="seat-card is-overlay inline-flex items-center justify-center px-3 py-2">
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                  color: "var(--text)",
                }}
              >
                {activeStudent.name}
              </span>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    );
  }
);

export default SeatingChart;
