"use client";

import { memo, useCallback } from "react";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { Student } from "@/types";

interface SeatCardProps {
  seatId: string;
  student: Student | null;
  isOverlay?: boolean;
}

const SeatCard = memo(function SeatCard({
  seatId,
  student,
  isOverlay,
}: SeatCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef: setDragRef,
    isDragging,
  } = useDraggable({
    id: `drag-${seatId}`,
    data: { seatId },
    disabled: !student || !!isOverlay,
  });

  const { setNodeRef: setDropRef, isOver } = useDroppable({
    id: seatId,
    data: { seatId },
    disabled: !!isOverlay,
  });

  const combinedRef = useCallback(
    (node: HTMLElement | null) => {
      setDragRef(node);
      setDropRef(node);
    },
    [setDragRef, setDropRef]
  );

  if (!student) {
    return (
      <div
        ref={isOverlay ? undefined : combinedRef}
        className={`seat-empty h-full flex items-center justify-center ${isOver ? "drop-hover" : ""}`}
      >
        <span style={{ color: "var(--text-muted)", fontSize: "11px" }}>
          空
        </span>
      </div>
    );
  }

  const classes = [
    "seat-card",
    isDragging && !isOverlay ? "is-dragging" : "",
    isOverlay ? "is-overlay" : "",
    isOver && !isOverlay ? "drop-hover" : "",
    "h-full flex items-center justify-center px-1 py-1",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={isOverlay ? undefined : combinedRef}
      className={classes}
      aria-label={`${student.name}，可拖拽交换座位`}
      {...(isOverlay ? {} : { ...attributes, ...listeners })}
    >
      <span
        style={{
          fontSize: "13px",
          fontWeight: 500,
          lineHeight: 1.3,
          whiteSpace: "nowrap",
          color: "var(--text)",
        }}
      >
        {student.name}
      </span>
    </div>
  );
});

export default SeatCard;
