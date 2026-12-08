import { expect, test } from '@playwright/test';

// Шляхи відносні (без / на початку): так вони працюють і з підшляхом GitHub Pages.

const OVERVIEW = 'track/';
const MODULE = 'track/t01-typescript/';
const LESSON = 'track/t01-typescript/01-setup-tsconfig/';

test.describe('Трек «Шлях до Senior SDET»', () => {
	test('огляд показує ціль, правила й усі модулі треку', async ({ page }) => {
		await page.goto(OVERVIEW);
		await expect(page.getByRole('heading', { name: 'Шлях до Senior SDET', level: 1 })).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Правила навчання' })).toBeVisible();
		// 13 карток модулів (12 кроків плану + «Запуск»).
		await expect(page.locator('a.card')).toHaveCount(13);
		await expect(page.getByRole('link', { name: /TypeScript глибше/ }).first()).toBeVisible();
	});

	test('на сторінках треку немає персональних даних і зарплатних цифр', async ({ page }) => {
		for (const path of [OVERVIEW, 'track/portfolio/', 'track/schedule/', MODULE]) {
			await page.goto(path);
			const text = await page.locator('main').innerText();
			expect(text, `${path}: зарплатні цифри`).not.toMatch(/\d\s?€|€\s?\d|\$\s?\d{4}/);
			expect(text, `${path}: JDG/B2B`).not.toMatch(/JDG|B2B/);
		}
	});

	test('сторінка модуля: години, передумови, міні-завдання й ресурси', async ({ page }) => {
		await page.goto(MODULE);
		await expect(page.getByText('Перед стартом:')).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Міні-завдання для портфоліо' })).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Безкоштовні ресурси' })).toBeVisible();
		await expect(page.getByRole('list', { name: 'Уроки' }).getByRole('listitem')).toHaveCount(12);
	});

	test('розклад по тижнях розкладає всі уроки', async ({ page }) => {
		await page.goto('track/schedule/');
		await expect(page.getByText(/годин загалом/)).toBeVisible();
		await expect(page.locator('main details').first()).toContainText('Тиждень 1');
	});

	test('відмітка уроку треку оновлює прогрес треку, але не курсу', async ({ page }) => {
		await page.goto(LESSON);
		await page.getByRole('complementary', { name: 'Як у тебе з цим уроком?' }).getByRole('button', { name: 'Пройдено ✓' }).click();

		await page.goto(OVERVIEW);
		await expect(page.getByText('1%', { exact: true })).toBeVisible();
		// Кнопки експорту/імпорту/скидання на сторінці треку сховані (вони є на «Мій прогрес»).
		await expect(page.getByRole('button', { name: 'Експортувати прогрес (JSON)' })).toBeHidden();

		await page.goto('progress/');
		await expect(page.getByText('0%', { exact: true })).toBeVisible();
	});
});
