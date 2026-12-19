import type { Question } from '../../core/types';

/** id をのぞいた問題の形 */
export type Draft = Question extends infer T ? (T extends Question ? Omit<T, 'id'> : never) : never;

/**
 * もとからある問題 (base) のあとに、追加の問題をつなげる。
 * 追加の問題には、base の id のいちばん大きい番号の続きから、単元の id + 3 けたの番号を付ける
 * (とちゅうで ぬけた番号があっても、重ならないように)
 */
export function withMore(unit: string, base: readonly Question[], drafts: readonly Draft[]): Question[] {
  const last = Math.max(0, ...base.map((q) => Number(q.id.slice(unit.length + 1)) || 0));
  return [...base, ...drafts.map((d, i) => ({ ...d, id: `${unit}-${String(last + 1 + i).padStart(3, '0')}` }) as Question)];
}

/** 正解を先頭にして、のこりから重ならないように選択肢をならべる */
export const withAnswer = (answer: string, others: readonly string[]): string[] => [answer, ...others.filter((o) => o !== answer)];
