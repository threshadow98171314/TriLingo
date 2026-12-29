// 網站會朗讀的全部日文（標了讀音的原文）。只給 scripts/speech.mjs 檢查朗讀用，App 不要引用（會把題目全部打包進來）。
import { exactKana } from '../src/core/jaSpeech';
import { clozeSentence, sayOf } from '../src/engine/exercises';
import { COUNTERS } from '../src/engine/drills/jaCounters';
import { ADV_FORMS, BASIC_FORMS, canForm, conjugate, VERBS } from '../src/engine/drills/jaConj';
import { COURSES } from '../src/content/all';
import { PROVERBS } from '../src/content/proverbs';
import { CLASSICS } from '../src/content/songs';

export function spokenJa(): string[] {
  const out = new Set<string>();
  const add = (s: string | undefined) => {
    for (const line of (s ?? '').split('\n')) if (line.trim()) out.add(line.replace(/^[MF]: ?/, '').trim());
  };
  const c = COURSES.ja;
  for (const u of c.stages.flatMap((s) => s.units)) {
    for (const l of u.lessons) for (const n of l.notes ?? []) for (const e of n.examples ?? []) add(e.furi ?? e.s);
    for (const i of u.items) {
      if (i.kind === 'sentence') add(i.furi ?? i.s);
      else if (i.kind === 'cloze') add(clozeSentence(i));
      else if (i.kind === 'qa') {
        if (!i.read) add(i.q);
        add(i.opts[i.a]);
      } else {
        add(sayOf(i));
        for (const e of [i.ex, ...(i.more ?? [])]) add(e?.furi ?? e?.s);
      }
    }
  }
  for (const s of c.mocks.flatMap((m) => m.sections))
    for (const g of s.groups) {
      g.script?.forEach(add);
      if (s.listening) for (const q of g.qs) q.opts.forEach(add);
    }
  for (const k of c.concepts) {
    for (const s of k.sections) for (const e of s.examples ?? []) add(e.furi ?? e.s);
    for (const q of k.quiz) add(clozeSentence(q));
  }
  for (const p of PROVERBS.ja) add(p.text);
  for (const x of CLASSICS) for (const l of x.lines) add(l.ja);
  for (const v of VERBS) for (const f of [...BASIC_FORMS, ...ADV_FORMS]) if (canForm(v, f)) add(conjugate(v, f));
  for (const x of COUNTERS) for (const r of Object.values(x.r)) add(exactKana(r));
  return [...out];
}
