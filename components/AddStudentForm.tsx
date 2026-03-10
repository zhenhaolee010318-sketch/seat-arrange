"use client";

import { useState, FormEvent } from "react";

interface AddStudentFormProps {
  onAdd: (name: string) => void;
}

export default function AddStudentForm({ onAdd }: AddStudentFormProps) {
  const [name, setName] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setName("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 items-center">
      <label htmlFor="new-student-name" className="sr-only">
        学生姓名
      </label>
      <input
        id="new-student-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="输入学生姓名"
        className="input-field w-32"
      />
      <button type="submit" className="btn-primary">
        添加
      </button>
    </form>
  );
}
