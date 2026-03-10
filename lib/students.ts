import { Student } from "@/types";

const STUDENT_NAMES = [
  "孟子涵", "李子彤", "张拂晓", "丁展翊", "李伊晗",
  "陈淇", "朱烁博", "揣紫轩", "张乐驹", "罗子珩",
  "石迅帆", "梁少博", "蔡爽", "张博涵", "周玉孟",
  "邓瑾萱", "徐欣悦", "牛同乐", "李雅涵", "焦文嘉",
  "李妍琦", "胡家硕", "冯诗浩", "马行远", "冯凯硕",
  "张王嘉蕾", "侯诗雅", "张浩冉", "李涵豫", "李雨欣",
  "王雨佳", "仇好", "彭寅玺", "谢家兴", "刘佳宁",
  "张语嫣", "张新怡", "王欣怡", "王子行", "韦坤",
  "张皓轩", "张婉婷", "李怡帆", "梁若惜", "陶煜臻",
  "郑凯欣", "杨文博", "李思澄", "杨一", "李明帅",
  "孙亦涵", "孔钦祥", "崔嘉旺", "李依若",
];

export function createStudents(): Student[] {
  return STUDENT_NAMES.map((name, index) => ({
    id: `student-${index + 1}`,
    name,
    rank: index + 1,
  }));
}

export function createStudent(name: string, rank: number): Student {
  return {
    id: `student-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    rank,
  };
}
