import { describe, expect, it } from 'vitest';
import { addDays } from '../src/core/date';
import { buildDaily, buildPractice, shuffledOptions } from '../src/core/quiz';
import { clearsPoints, dailyClearId, practiceClearId, scorePoints } from '../src/core/rewards';
import { GRADES, fitsGrade } from '../src/core/types';
import { CARDS } from '../src/data/cards';
import { UNITS } from '../src/data/units';

describe('今日のチャレンジ', () => {
  it('どの学年でも 10 問で、同じ問題は入らず、その学年の問題だけ', () => {
    for (const g of GRADES) {
      const items = buildDaily(UNITS, '2026-11-10', g);
      expect(items).toHaveLength(10);
      expect(new Set(items.map((it) => it.q.id)).size).toBe(10);
      for (const it of items) expect(fitsGrade(it.q, g)).toBe(true);
    }
  });

  it('同じ日・同じ学年なら同じ問題。日がかわると問題もかわる', () => {
    const ids = (d: string) => buildDaily(UNITS, d, 4).map((it) => it.q.id);
    expect(ids('2026-11-10')).toEqual(ids('2026-11-10'));
    const a = new Set(ids('2026-11-10'));
    expect(ids('2026-11-11').filter((id) => a.has(id)).length).toBeLessThan(3);
  });

  it('できるだけ別々の単元から出す', () => {
    for (const g of [3, 4, 5, 6] as const) {
      const units = buildDaily(UNITS, '2026-11-10', g).map((it) => it.unit.id);
      expect(new Set(units).size).toBe(10);
    }
  });

  it('1 か月の間に、同じ問題が何度も出すぎない', () => {
    // 1 年生は問題の数が少ないので、少しゆるめる
    for (const g of GRADES) {
      const count = new Map<string, number>();
      for (let i = 0; i < 30; i++) for (const it of buildDaily(UNITS, addDays('2026-11-01', i), g)) count.set(it.q.id, (count.get(it.q.id) ?? 0) + 1);
      expect(Math.max(...count.values()), `${g} 年生`).toBeLessThanOrEqual(g === 1 ? 5 : 3);
    }
  });
});

describe('練習', () => {
  it('その単元の、その学年の問題だけ (最大 10 問)', () => {
    for (const unit of UNITS) {
      for (const g of GRADES) {
        const items = buildPractice(unit, g);
        expect(items.length).toBe(Math.min(10, unit.questions.filter((q) => fitsGrade(q, g)).length));
        for (const it of items) expect(it.unit).toBe(unit);
      }
    }
  });

  it('まだ答えていない問題を先に出す。全部答えていたら古いものから', () => {
    const unit = UNITS.find((u) => u.id === 'yoji')!;
    const pool = unit.questions.filter((q) => fitsGrade(q, 5));
    // 10 問をのこして、全部答えたことにする
    const seen: Record<string, number> = {};
    pool.slice(10).forEach((q, i) => (seen[q.id] = 1000 + i));
    const fresh = new Set(pool.slice(0, 10).map((q) => q.id));
    for (let i = 0; i < 20; i++) {
      const ids = buildPractice(unit, 5, Math.random, seen).map((it) => it.q.id);
      expect(new Set(ids).size).toBe(10);
      for (const id of ids) expect(fresh.has(id), id).toBe(true);
    }
    // 全部答えていたら、いちばん古い 10 問
    pool.forEach((q, i) => (seen[q.id] = 1000 + i));
    const oldest = new Set(pool.slice(0, 10).map((q) => q.id));
    for (const it of buildPractice(unit, 5, Math.random, seen)) expect(oldest.has(it.q.id)).toBe(true);
  });

  it('続けて練習しても、母集団を使い切るまで同じ問題は出ない', () => {
    const unit = UNITS.find((u) => u.id === 'kanyoku')!;
    const seen: Record<string, number> = {};
    const all = new Set<string>();
    for (let round = 0; round < 5; round++) {
      for (const it of buildPractice(unit, 4, Math.random, seen)) {
        expect(all.has(it.q.id)).toBe(false);
        all.add(it.q.id);
        seen[it.q.id] = 1000 + round;
      }
    }
  });
});

describe('選択肢のならびかえ', () => {
  it('正解の位置をおぼえている', () => {
    for (let i = 0; i < 50; i++) {
      const { options, answer } = shuffledOptions(['正', 'a', 'b', 'c'], `seed${i}`);
      expect(options[answer]).toBe('正');
      expect([...options].sort()).toEqual(['a', 'b', 'c', '正'].sort());
    }
  });
});

describe('ポイント', () => {
  it('1 問 10pt、全問正解で 50pt 足す', () => {
    expect(scorePoints(0)).toBe(0);
    expect(scorePoints(7)).toBe(70);
    expect(scorePoints(10)).toBe(150);
  });

  it('同じ日の記録は、よいほう 1 つだけ数える。練習はポイントにならない', () => {
    expect(clearsPoints([dailyClearId('2026-11-10', 4), dailyClearId('2026-11-10', 9), dailyClearId('2026-11-11', 10), 'unit-yoji-g4-2026-11-10'])).toBe(90 + 150);
  });

  it('練習は正解 1 問 1pt。1 つの単元で 1 日 1 回分だけ', () => {
    const d = '2026-11-11';
    expect(clearsPoints([practiceClearId(d, 'kanyoku', 7)])).toBe(7);
    // 2 台で同じ日・同じ単元をやって記録が 2 つあっても、よいほう 1 つだけ
    expect(clearsPoints([practiceClearId(d, 'kanyoku', 7), practiceClearId(d, 'kanyoku', 9)])).toBe(9);
    // 別の単元・別の日は、別に数える
    expect(clearsPoints([practiceClearId(d, 'kanyoku', 7), practiceClearId(d, 'yoji', 10), practiceClearId('2026-11-12', 'kanyoku', 5)])).toBe(22);
    // チャレンジといっしょでも、それぞれ数える。はなまるは 0pt
    expect(clearsPoints([dailyClearId(d, 8), practiceClearId(d, 'yoji', 4), `unit-yoji-g4-${d}`])).toBe(84);
  });

  it('カードを全部集めるには時間がかかる (練習で毎日 16 単元ぜんぶやっても 1.5 か月より長く、ふつうに遊べば 2 か月以上)', () => {
    const total = CARDS.reduce((s, c) => s + c.price, 0);
    const bonus = 4 * 500 + 3000;
    const most = 30 * (150 + UNITS.length * 10) + bonus;
    expect(total / most).toBeGreaterThan(1.5);
    // チャレンジを毎日全問正解し、練習を 1 日 3 単元
    const usual = 30 * (150 + 3 * 10) + bonus;
    expect(total / usual).toBeGreaterThan(2);
    // はじめのカードは 1 日目に手に入る
    expect(CARDS[0].price).toBeLessThanOrEqual(scorePoints(5));
  });
});
