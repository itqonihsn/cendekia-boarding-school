import type { APIRoute } from 'astro';
import { getTentangContent, saveTentangContent } from '../../../lib/content';
import { parseIndexedStringList, parseValuesFromForm } from '../../../lib/admin-repeat';

export const prerender = false;

export const POST: APIRoute = async ({ request, redirect }) => {
  const form = await request.formData();
  const current = getTentangContent();

  const visionParsed = parseIndexedStringList(form, 'vision');
  const visionItems = visionParsed.length ? visionParsed : current.visionItems;
  const visionText = visionItems.join(' ').trim() || String(form.get('visionText') || current.visionText);

  const missionParsed = parseIndexedStringList(form, 'mission');
  const missionItems = missionParsed.length ? missionParsed : current.missionItems;

  const valuesParsed = parseValuesFromForm(form);
  const values = valuesParsed.length ? valuesParsed : current.values;

  saveTentangContent({
    hero: {
      eyebrow: String(form.get('heroEyebrow') || current.hero.eyebrow),
      title: String(form.get('heroTitle') || current.hero.title),
      subtitle: String(form.get('heroSubtitle') || current.hero.subtitle),
    },
    whoEyebrow: String(form.get('whoEyebrow') || current.whoEyebrow),
    whoTitle: String(form.get('whoTitle') || current.whoTitle),
    whoLead: String(form.get('whoLead') || current.whoLead),
    whoFoundationNote: String(form.get('whoFoundationNote') || current.whoFoundationNote),
    visionTitle: String(form.get('visionTitle') || current.visionTitle),
    visionText,
    visionItems,
    missionTitle: String(form.get('missionTitle') || current.missionTitle),
    missionItems,
    valuesEyebrow: String(form.get('valuesEyebrow') || current.valuesEyebrow),
    valuesTitle: String(form.get('valuesTitle') || current.valuesTitle),
    values,
  });

  return redirect('/admin/tentang?saved=1');
};
