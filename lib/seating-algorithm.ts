import { Student, seatKey } from "@/types";

const ROWS = 6;
const COLS = 9;

// 讲台两侧特殊座位 key
export const PODIUM_LEFT = "podium-left";
export const PODIUM_RIGHT = "podium-right";

interface SeatEntry {
  key: string;
  distance: number;
}

// 中心辐射距离：从前排中间(row=0, col=4)向外辐射
function seatDistance(row: number, col: number): number {
  return row * 2 + Math.abs(col - 4);
}

// 生成所有座位（含讲台两侧）并按距离升序
function buildSeatList(): SeatEntry[] {
  const seats: SeatEntry[] = [];

  // 常规 9×6 座位
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      seats.push({
        key: seatKey(row, col),
        distance: seatDistance(row, col),
      });
    }
  }

  // 讲台左右两侧座位（前排级别，但在最边上，距离=5）
  seats.push({ key: PODIUM_LEFT, distance: 5 });
  seats.push({ key: PODIUM_RIGHT, distance: 5 });

  // 距离升序，距离相同时随机排（打破固定顺序）
  seats.sort((a, b) => a.distance - b.distance);
  return seats;
}

const SEAT_LIST = buildSeatList();

// 所有座位的 key 列表（用于初始化）
export function allSeatKeys(): string[] {
  return SEAT_LIST.map((s) => s.key);
}

// 将学生分配到座位
// randomness: 0 = 完全固定, 越大越随机（建议 6~12）
export function assignSeats(
  students: Student[],
  randomness: number = 0
): Map<string, Student | null> {
  const seatingMap = new Map<string, Student | null>();

  // 初始化所有座位为空
  for (const seat of SEAT_LIST) {
    seatingMap.set(seat.key, null);
  }

  // 给每个学生加随机抖动后排序
  const withJitter = students.map((s) => ({
    student: s,
    effectiveRank: s.rank + (randomness > 0 ? (Math.random() - 0.5) * randomness : 0),
  }));
  withJitter.sort((a, b) => a.effectiveRank - b.effectiveRank);

  // 座位列表也加抖动（同距离内打乱）
  const shuffledSeats = [...SEAT_LIST];
  if (randomness > 0) {
    shuffledSeats.sort((a, b) => {
      if (a.distance !== b.distance) return a.distance - b.distance;
      return Math.random() - 0.5;
    });
  }

  withJitter.forEach(({ student }, index) => {
    if (index < shuffledSeats.length) {
      seatingMap.set(shuffledSeats[index].key, student);
    }
  });

  return seatingMap;
}

export { ROWS, COLS };
