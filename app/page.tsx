"use client";

import { useState, useCallback, useRef } from "react";
import { toPng } from "html-to-image";
import { Student } from "@/types";
import { createStudents, createStudent } from "@/lib/students";
import { assignSeats } from "@/lib/seating-algorithm";
import SeatingChart from "@/components/SeatingChart";
import AddStudentForm from "@/components/AddStudentForm";

const initialStudents = createStudents();
const RANDOMNESS = 8; // 重新排列时的随机抖动幅度

export default function Home() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [seatingMap, setSeatingMap] = useState(() =>
    assignSeats(initialStudents)
  );
  const chartRef = useRef<HTMLDivElement>(null);

  const handleSwap = useCallback((seatA: string, seatB: string) => {
    setSeatingMap((prev) => {
      const next = new Map(prev);
      const a = next.get(seatA) ?? null;
      const b = next.get(seatB) ?? null;
      next.set(seatA, b);
      next.set(seatB, a);
      return next;
    });
  }, []);

  const handleAddStudent = useCallback(
    (name: string) => {
      const rank = students.length + 1;
      const newStudent = createStudent(name, rank);
      const newStudents = [...students, newStudent];
      setStudents(newStudents);
      setSeatingMap(assignSeats(newStudents, RANDOMNESS));
    },
    [students]
  );

  const handleReset = useCallback(() => {
    setSeatingMap(assignSeats(students, RANDOMNESS));
  }, [students]);

  const handleExport = useCallback(async () => {
    if (!chartRef.current) return;
    try {
      const dataUrl = await toPng(chartRef.current, {
        pixelRatio: 2,
        backgroundColor: "#f5f1eb",
      });
      const link = document.createElement("a");
      link.download = "座位表.png";
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("导出失败:", err);
    }
  }, []);

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-6 animate-in">
          <h1
            className="text-2xl font-bold tracking-wide"
            style={{ color: "var(--text)", letterSpacing: "0.08em" }}
          >
            九年级7班 · 座位排列
          </h1>
          <p
            className="text-sm mt-1.5"
            style={{ color: "var(--text-secondary)" }}
          >
            拖拽学生卡片交换座位 · 点击重新排列随机分配
          </p>
        </header>

        {/* Actions */}
        <div className="flex items-center justify-between mb-5 gap-3 flex-wrap animate-in animate-in-delay-1">
          <div className="flex items-center gap-2">
            <button type="button" onClick={handleReset} className="btn-primary">
              重新排列
            </button>
            <button type="button" onClick={handleExport} className="btn-secondary">
              导出图片
            </button>
          </div>
          <AddStudentForm onAdd={handleAddStudent} />
        </div>

        {/* Seating chart */}
        <SeatingChart
          ref={chartRef}
          seatingMap={seatingMap}
          onSwap={handleSwap}
        />

        {/* Footer */}
        <p
          className="text-center mt-6 text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          共 {students.length} 名学生 · 含讲台两侧共 56 个座位
        </p>
      </div>
    </div>
  );
}
