import { getCollection } from 'astro:content';
import type { Locale } from '../data/curriculum';
import { localeFromPath } from '../data/ui';
import { isTrackId } from '../data/track';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Абсолютне посилання всередині сайту з урахуванням base (GitHub Pages). */
export const href = (path: string) => `${base}/${path.replace(/^\//, '')}`;

export const localeOf = (url: URL): Locale => localeFromPath(url.pathname, import.meta.env.BASE_URL);

export const prefix = (locale: Locale) => (locale === 'en' ? 'en/' : '');

/** Модулі треку (`t01-…`) живуть у `track/`, модулі курсу — у `modules/`. */
const section = (moduleId: string) => (isTrackId(moduleId) ? 'track' : 'modules');

export const moduleUrl = (locale: Locale, moduleId: string) => href(`${prefix(locale)}${section(moduleId)}/${moduleId}/`);

export const lessonUrl = (locale: Locale, moduleId: string, lessonId: string) =>
	href(`${prefix(locale)}${section(moduleId)}/${moduleId}/${lessonId}/`);

let cache: Set<string> | undefined;

/** Урок «готовий», якщо існує його українська сторінка (англійська підтягується як fallback). */
export async function writtenLessons(): Promise<Set<string>> {
	if (!cache) {
		const docs = await getCollection('docs');
		cache = new Set(
			docs
				.map((d) => d.id)
				.filter((id) => /^(modules|track)\//.test(id) && !id.endsWith('/index') && id.split('/').length === 3)
				.map((id) => id.replace(/^(modules|track)\//, '')),
		);
	}
	return cache;
}
