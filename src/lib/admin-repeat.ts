/** Collect sorted indices from form fields like `pillarTitle0`, `aboutBullet3`. */
export function indicesFromForm(form: FormData, ...namePrefixes: string[]): number[] {
  const set = new Set<number>();
  for (const key of form.keys()) {
    for (const prefix of namePrefixes) {
      if (!key.startsWith(prefix)) continue;
      const rest = key.slice(prefix.length);
      if (/^\d+$/.test(rest)) set.add(Number.parseInt(rest, 10));
    }
  }
  return [...set].sort((a, b) => a - b);
}

/** e.g. aboutBullet0, mission1 */
export function parseIndexedStringList(form: FormData, namePrefix: string, trimEmpty = true): string[] {
  const items = indicesFromForm(form, namePrefix).map((i) =>
    String(form.get(`${namePrefix}${i}`) ?? ''),
  );
  return trimEmpty ? items.filter((s) => s.trim()) : items;
}

export function parsePillarsFromForm(form: FormData): { title: string; desc: string }[] {
  const indices = indicesFromForm(form, 'pillarTitle', 'pillarDesc');
  const pillars: { title: string; desc: string }[] = [];
  for (const i of indices) {
    const title = String(form.get(`pillarTitle${i}`) ?? '');
    const desc = String(form.get(`pillarDesc${i}`) ?? '');
    if (!title.trim() && !desc.trim()) continue;
    pillars.push({ title, desc });
  }
  return pillars;
}

export function parseValuesFromForm(form: FormData): { label: string; title: string; desc: string }[] {
  const indices = indicesFromForm(form, 'valueLabel', 'valueTitle', 'valueDesc');
  const values: { label: string; title: string; desc: string }[] = [];
  for (const i of indices) {
    const label = String(form.get(`valueLabel${i}`) ?? '');
    const title = String(form.get(`valueTitle${i}`) ?? '');
    const desc = String(form.get(`valueDesc${i}`) ?? '');
    if (!label.trim() && !title.trim() && !desc.trim()) continue;
    values.push({ label, title, desc });
  }
  return values;
}