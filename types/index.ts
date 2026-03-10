export interface Student {
  id: string;
  name: string;
  rank: number;
}

export interface SeatPosition {
  row: number; // 0-5 (0=前排)
  col: number; // 0-8
}

export interface Seat {
  position: SeatPosition;
  student: Student | null;
  priority: number;
}

export type SeatingMap = Map<string, Student | null>;

export function seatKey(row: number, col: number): string {
  return `${row}-${col}`;
}
