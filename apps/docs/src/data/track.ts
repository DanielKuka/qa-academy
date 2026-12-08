/**
 * Трек «Шлях до Senior SDET» — єдине джерело правди про його модулі й уроки.
 *
 * Трек живе поруч із основним курсом (`curriculum.ts`) і користується тією самою механікою
 * прогресу: ключ уроку = `<module.id>/<lesson.id>`, id модулів треку починаються з `t<NN>-`.
 *
 *   src/content/docs/track/<module.id>/<lesson.id>.mdx   (українська)
 *
 * Порядок уроків — це порядок залежностей: кожен урок спирається лише на попередні.
 * Жодних персональних даних тут не тримаємо: репозиторій публічний.
 */

import type { Module, Lesson, Text } from './curriculum';

export interface Resource {
	title: string;
	url: string;
}

export interface TrackLesson extends Lesson {
	/** Реалістична кількість годин: читання + практика + повторення. */
	hours: number;
}

export type TrackPhase = 'foundation' | 'backend' | 'infra' | 'finish';

export interface TrackModule extends Module {
	/** Номер кроку в плані (1–13). */
	step: number;
	phase: TrackPhase;
	lessons: TrackLesson[];
	/** Для чого модуль у шляху до Senior SDET. */
	goal: Text;
	/** id модулів (курсу або треку), які варто знати до старту. */
	prereqs: string[];
	/** Що додається в портфоліо-репозиторій наприкінці модуля. */
	portfolio: Text;
	resources: Resource[];
}

export const TRACK_START = '2026-12-09';
/** Базовий темп для розрахунку тижнів: 2 год на день + довший вікенд. */
export const WEEKLY_HOURS = 12;

export const phases: Record<TrackPhase, { title: Text; period: Text }> = {
	foundation: {
		title: { uk: 'Фундамент: TypeScript, Node, HTTP, SQL', en: 'Foundation: TypeScript, Node, HTTP, SQL' },
		period: { uk: 'грудень 2026 — лютий 2027', en: 'Dec 2026 – Feb 2027' },
	},
	backend: {
		title: { uk: 'Бекенд і власний фреймворк', en: 'Backend and your own framework' },
		period: { uk: 'березень — травень 2027', en: 'Mar – May 2027' },
	},
	infra: {
		title: { uk: 'Інфраструктура: Docker, CI/CD, продуктивність', en: 'Infrastructure: Docker, CI/CD, performance' },
		period: { uk: 'червень — серпень 2027', en: 'Jun – Aug 2027' },
	},
	finish: {
		title: { uk: 'AI, архітектура, запуск на ринок', en: 'AI, architecture, going to market' },
		period: { uk: 'вересень — грудень 2027', en: 'Sep – Dec 2027' },
	},
};

const t = (uk: string, en: string): Text => ({ uk, en });
const L = (id: string, uk: string, en: string, hours: number): TrackLesson => ({ id, title: { uk, en }, hours });

export const trackModules: TrackModule[] = [
	// ───────────────────────── 1. TypeScript ─────────────────────────
	{
		id: 't01-typescript',
		step: 1,
		phase: 'foundation',
		level: 'sdet',
		title: t('TypeScript глибше', 'TypeScript in depth'),
		outcome: t(
			'Ти пишеш типобезпечний async-код, власні типи й generics, і розумієш помилки компілятора.',
			'You write type-safe async code, your own types and generics, and understand compiler errors.',
		),
		goal: t(
			'Увесь фреймворк, API-клієнти й бекенд будуть на TypeScript. Сильні типи — це вбудована перевірка контрактів.',
			'The whole framework, API clients and backend are TypeScript. Strong types are built-in contract checking.',
		),
		prereqs: ['01-javascript', '02-async'],
		lessons: [
			L('01-setup-tsconfig', 'Проєкт на TS: tsconfig, strict, запуск (tsx, tsc)', 'TS project: tsconfig, strict, running (tsx, tsc)', 3),
			L('02-basic-types', 'Типи, анотації та inference, union і literal types', 'Types, annotations and inference, unions and literals', 4),
			L('03-objects-interfaces', 'Об’єкти: interface і type, optional, readonly', 'Objects: interface vs type, optional, readonly', 4),
			L('04-functions', 'Типізація функцій: параметри, callback, overloads', 'Typing functions: parameters, callbacks, overloads', 4),
			L('05-generics', 'Generics: параметри типів, обмеження, значення за замовчуванням', 'Generics: type parameters, constraints, defaults', 5),
			L('06-utility-types', 'Utility types: Partial, Pick, Omit, Record, ReturnType та ін.', 'Utility types: Partial, Pick, Omit, Record, ReturnType…', 4),
			L('07-narrowing', 'Звуження типів: type guards, discriminated unions, unknown, never', 'Narrowing: type guards, discriminated unions, unknown, never', 5),
			L('08-async-ts', 'async/await у TS: Promise<T>, паралельність, таймаути', 'async/await in TS: Promise<T>, concurrency, timeouts', 5),
			L('09-errors', 'Обробка помилок: власні Error, unknown у catch, Result-патерн', 'Error handling: custom errors, unknown in catch, Result pattern', 4),
			L('10-classes-modules', 'Класи, модулі, enum проти union, satisfies', 'Classes, modules, enum vs union, satisfies', 4),
			L('11-runtime-validation', 'Валідація на межі системи: zod і виведення типів зі схеми', 'Validation at the boundary: zod and schema-inferred types', 3),
			L('12-cheatsheet', 'Шпаргалка модуля і підсумкова практика', 'Module cheatsheet and capstone practice', 3),
		],
		checkpoints: [
			t('Я налаштовую tsconfig зі strict і розумію, що вмикає кожен прапорець', 'I configure tsconfig with strict and know what each flag does'),
			t('Я пишу generic-функції з обмеженнями без any', 'I write generic functions with constraints and no any'),
			t('Я звужую union через type guards і discriminated unions', 'I narrow unions via type guards and discriminated unions'),
			t('Я типізую async-код і помилки (unknown у catch)', 'I type async code and errors (unknown in catch)'),
			t('Я виводжу тип зі схеми zod, а не дублюю його руками', 'I infer types from a zod schema instead of duplicating them'),
		],
		portfolio: t(
			'Створи репозиторій портфоліо: TS-проєкт зі strict, ESLint і теку `src/utils` з типобезпечними утилітами (retry, sleep з таймаутом, parse із zod).',
			'Create the portfolio repository: a strict TS project with ESLint and a `src/utils` folder with typed utilities (retry, sleep with timeout, zod parse).',
		),
		resources: [
			{ title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
			{ title: 'TypeScript Cheat Sheets', url: 'https://www.typescriptlang.org/cheatsheets' },
			{ title: 'Full Stack Open, частина 9 (TypeScript)', url: 'https://fullstackopen.com/en/part9' },
			{ title: 'roadmap.sh: TypeScript', url: 'https://roadmap.sh/typescript' },
		],
	},

	// ───────────────────────── 2. Node.js ─────────────────────────
	{
		id: 't02-nodejs',
		step: 2,
		phase: 'foundation',
		level: 'sdet',
		title: t('Node.js', 'Node.js'),
		outcome: t(
			'Ти розумієш, як працює Node.js, і пишеш скрипти й невеликі сервіси: файли, змінні оточення, HTTP, тести.',
			'You understand how Node.js works and write scripts and small services: files, env vars, HTTP, tests.',
		),
		goal: t(
			'Тестовий фреймворк і бекенд працюють у Node. Event loop, env-конфіги й файли — щоденні інструменти SDET.',
			'The test framework and backend run on Node. Event loop, env config and files are daily SDET tools.',
		),
		prereqs: ['t01-typescript'],
		lessons: [
			L('01-runtime-event-loop', 'Runtime і event loop: що робить Node під капотом', 'Runtime and event loop: what Node does under the hood', 4),
			L('02-modules', 'Модулі: ESM проти CommonJS і як вони живуть разом', 'Modules: ESM vs CommonJS and how they coexist', 3),
			L('03-npm-scripts', 'npm: package.json, lock-файл, scripts, workspaces', 'npm: package.json, lock file, scripts, workspaces', 3),
			L('04-env-config', 'Змінні оточення й конфіги: .env, node --env-file, валідація', 'Env vars and config: .env, node --env-file, validation', 3),
			L('05-fs-path-streams', 'Файли й шляхи: fs/promises, path, streams', 'Files and paths: fs/promises, path, streams', 4),
			L('06-async-patterns', 'Async у Node: таймери, AbortController, пулі завдань', 'Async in Node: timers, AbortController, task pools', 4),
			L('07-http-fetch', 'HTTP у Node: fetch, мінімальний http-сервер', 'HTTP in Node: fetch, a minimal http server', 4),
			L('08-child-process-cli', 'Процеси й CLI: child_process, аргументи, exit codes', 'Processes and CLI: child_process, arguments, exit codes', 4),
			L('09-test-runner-debug', 'node:test, налагодження та логування', 'node:test, debugging and logging', 4),
			L('10-cheatsheet', 'Шпаргалка модуля і підсумкова практика', 'Module cheatsheet and capstone practice', 3),
		],
		checkpoints: [
			t('Я поясню event loop і чому блокуючий код «вішає» сервер', 'I can explain the event loop and why blocking code freezes a server'),
			t('Я читаю конфіг із env і валідую його при старті', 'I read config from env and validate it at startup'),
			t('Я працюю з файлами через fs/promises і path', 'I work with files through fs/promises and path'),
			t('Я пишу CLI-скрипт, що повертає правильний exit code', 'I write a CLI script that returns a proper exit code'),
		],
		portfolio: t(
			'Додай у репозиторій `src/config` (типізований конфіг із env, zod) і CLI-скрипт `scripts/wait-for-url.ts`, що чекає готовності сервісу.',
			'Add `src/config` (typed env config with zod) and a CLI script `scripts/wait-for-url.ts` that waits for a service to be ready.',
		),
		resources: [
			{ title: 'Node.js: Learn', url: 'https://nodejs.org/en/learn' },
			{ title: 'Node.js API reference', url: 'https://nodejs.org/docs/latest/api/' },
			{ title: 'Full Stack Open, частина 3 (Node/Express)', url: 'https://fullstackopen.com/en/part3' },
			{ title: 'roadmap.sh: Node.js', url: 'https://roadmap.sh/nodejs' },
		],
	},

	// ───────────────────────── 3. HTTP і REST ─────────────────────────
	{
		id: 't03-http-rest',
		step: 3,
		phase: 'foundation',
		level: 'sdet',
		title: t('HTTP і REST', 'HTTP and REST'),
		outcome: t(
			'Ти читаєш і складаєш HTTP-запити, розумієш статус-коди, cookies, CORS, JWT та OAuth, і оцінюєш дизайн REST API.',
			'You read and build HTTP requests, understand status codes, cookies, CORS, JWT and OAuth, and review REST API design.',
		),
		goal: t(
			'API-тести й бекенд стоять на HTTP. Без нього неможливо ні знайти справжню причину бага, ні спроєктувати тест.',
			'API tests and the backend stand on HTTP. Without it you can neither find a bug’s real cause nor design a test.',
		),
		prereqs: ['t02-nodejs', '04-web'],
		lessons: [
			L('01-http-basics', 'Модель HTTP: запит, відповідь, версії, TLS', 'The HTTP model: request, response, versions, TLS', 3),
			L('02-methods-idempotency', 'Методи, безпечність та ідемпотентність', 'Methods, safety and idempotency', 3),
			L('03-status-codes', 'Статус-коди: що означають і що повертати', 'Status codes: what they mean and what to return', 3),
			L('04-headers-content', 'Заголовки, content negotiation, кешування', 'Headers, content negotiation, caching', 3),
			L('05-cookies-cors', 'Cookies, сесії та CORS', 'Cookies, sessions and CORS', 3),
			L('06-auth-jwt-oauth', 'Автентифікація: Basic, Bearer, JWT, OAuth 2.0', 'Authentication: Basic, Bearer, JWT, OAuth 2.0', 4),
			L('07-rest-openapi', 'Дизайн REST і контракт OpenAPI', 'REST design and the OpenAPI contract', 3),
			L('08-cheatsheet', 'Шпаргалка модуля і підсумкова практика', 'Module cheatsheet and capstone practice', 2),
		],
		checkpoints: [
			t('Я поясню різницю між PUT, PATCH, POST та ідемпотентність', 'I can explain PUT vs PATCH vs POST and idempotency'),
			t('Я знаю, коли 401, 403, 404, 409, 422 і 429', 'I know when to expect 401, 403, 404, 409, 422 and 429'),
			t('Я розбираю JWT (header, payload, signature) і знаю, що в ньому не можна зберігати', 'I decode a JWT and know what must not be stored in it'),
			t('Я прочитаю OpenAPI-специфікацію й знайду в ній невідповідності', 'I can read an OpenAPI spec and spot inconsistencies'),
		],
		portfolio: t(
			'Додай `docs/api-notes.md` у репозиторій: перелік методів, кодів і заголовків майбутнього бекенду + перші HTTP-перевірки на публічному API через fetch.',
			'Add `docs/api-notes.md` to the repo: methods, codes and headers of the future backend + first HTTP checks against a public API via fetch.',
		),
		resources: [
			{ title: 'MDN: HTTP', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP' },
			{ title: 'RFC 9110 (HTTP Semantics)', url: 'https://www.rfc-editor.org/rfc/rfc9110' },
			{ title: 'jwt.io: Introduction', url: 'https://jwt.io/introduction' },
			{ title: 'OAuth 2.0 Simplified', url: 'https://www.oauth.com/' },
			{ title: 'Learn OpenAPI', url: 'https://learn.openapis.org/' },
		],
	},

	// ───────────────────────── 4. SQL і PostgreSQL ─────────────────────────
	{
		id: 't04-sql-postgres',
		step: 4,
		phase: 'foundation',
		level: 'sdet',
		title: t('SQL і PostgreSQL', 'SQL and PostgreSQL'),
		outcome: t(
			'Ти пишеш SQL-запити різної складності, розумієш індекси й транзакції та працюєш з БД у тестах.',
			'You write SQL of varying complexity, understand indexes and transactions, and work with the DB in tests.',
		),
		goal: t(
			'Реальні баги часто живуть у даних. SDET має вміти підготувати стан у БД, перевірити його й знайти повільний запит.',
			'Real bugs often live in the data. An SDET must prepare DB state, verify it and find a slow query.',
		),
		prereqs: ['t02-nodejs'],
		lessons: [
			L('01-relational-setup', 'Реляційна модель і запуск PostgreSQL', 'The relational model and running PostgreSQL', 3),
			L('02-select-filter', 'SELECT, WHERE, ORDER BY, LIMIT, NULL', 'SELECT, WHERE, ORDER BY, LIMIT, NULL', 4),
			L('03-joins', 'JOIN: INNER, LEFT та інші, підзапити', 'JOINs: INNER, LEFT and others, subqueries', 5),
			L('04-group-by', 'GROUP BY, агрегати, HAVING, віконні функції', 'GROUP BY, aggregates, HAVING, window functions', 4),
			L('05-dml-constraints', 'INSERT, UPDATE, DELETE та обмеження цілісності', 'INSERT, UPDATE, DELETE and integrity constraints', 4),
			L('06-schema-design', 'Проєктування схеми: типи, ключі, нормалізація', 'Schema design: types, keys, normalization', 4),
			L('07-indexes-explain', 'Індекси та EXPLAIN: чому запит повільний', 'Indexes and EXPLAIN: why a query is slow', 4),
			L('08-transactions', 'Транзакції, ACID, рівні ізоляції та блокування', 'Transactions, ACID, isolation levels and locks', 4),
			L('09-db-in-tests', 'БД у тестах: node-postgres, seed, очищення, ізоляція', 'DB in tests: node-postgres, seeding, cleanup, isolation', 4),
			L('10-cheatsheet', 'Шпаргалка модуля і підсумкова практика', 'Module cheatsheet and capstone practice', 3),
		],
		checkpoints: [
			t('Я пишу JOIN на 3 таблиці й GROUP BY з HAVING без підглядання', 'I write a 3-table JOIN and GROUP BY with HAVING from memory'),
			t('Я читаю EXPLAIN і знаю, коли індекс допоможе, а коли ні', 'I read EXPLAIN and know when an index helps and when it doesn’t'),
			t('Я поясню ACID та що таке dirty/non-repeatable read', 'I can explain ACID and dirty/non-repeatable reads'),
			t('Я готую й очищаю дані в БД з TS-тесту', 'I prepare and clean DB data from a TS test'),
		],
		portfolio: t(
			'Додай `db/schema.sql` + `db/seed.sql` для домену «клуб переглядів фільмів» (events, members, votes) і TS-модуль `src/db` з типізованими запитами.',
			'Add `db/schema.sql` + `db/seed.sql` for a “movie club” domain (events, members, votes) and a TS module `src/db` with typed queries.',
		),
		resources: [
			{ title: 'PostgreSQL: Tutorial', url: 'https://www.postgresql.org/docs/current/tutorial.html' },
			{ title: 'SQLBolt', url: 'https://sqlbolt.com/' },
			{ title: 'PostgreSQL Exercises', url: 'https://pgexercises.com/' },
			{ title: 'Use The Index, Luke', url: 'https://use-the-index-luke.com/' },
			{ title: 'node-postgres', url: 'https://node-postgres.com/' },
		],
	},

	// ───────────────────────── 5. NestJS ─────────────────────────
	{
		id: 't05-nestjs',
		step: 5,
		phase: 'backend',
		level: 'sdet',
		title: t('Бекенд на NestJS', 'Backend with NestJS'),
		outcome: t(
			'Ти будуєш невеликий API на NestJS + PostgreSQL + Prisma з авторизацією, валідацією й тестами.',
			'You build a small API with NestJS + PostgreSQL + Prisma with auth, validation and tests.',
		),
		goal: t(
			'Власний бекенд — об’єкт тестування й шлях до розуміння, що саме ти тестуєш. Це також запасний вихід у розробку.',
			'Your own backend is the system under test and the path to understanding what you test. It is also a fallback into development.',
		),
		prereqs: ['t01-typescript', 't03-http-rest', 't04-sql-postgres'],
		lessons: [
			L('01-nest-intro', 'Знайомство: Nest CLI, структура проєкту, життєвий цикл запиту', 'Intro: Nest CLI, project structure, request lifecycle', 4),
			L('02-controllers', 'Controllers і маршрутизація: параметри, query, body', 'Controllers and routing: params, query, body', 5),
			L('03-providers-di', 'Providers і dependency injection', 'Providers and dependency injection', 5),
			L('04-modules', 'Модулі: структура застосунку й кордони', 'Modules: app structure and boundaries', 4),
			L('05-dto-validation', 'DTO і валідація: pipes, class-validator', 'DTOs and validation: pipes, class-validator', 5),
			L('06-prisma-setup', 'Prisma: схема, міграції, клієнт', 'Prisma: schema, migrations, client', 6),
			L('07-crud-relations', 'CRUD і зв’язки, пагінація й фільтри', 'CRUD and relations, pagination and filters', 6),
			L('08-auth-guards', 'Автентифікація: JWT, guards, ролі', 'Authentication: JWT, guards, roles', 7),
			L('09-errors-logging', 'Помилки: exception filters, interceptors, логування', 'Errors: exception filters, interceptors, logging', 4),
			L('10-config-swagger', 'Конфіг і документація: @nestjs/config, OpenAPI/Swagger', 'Config and docs: @nestjs/config, OpenAPI/Swagger', 4),
			L('11-nest-testing', 'Тести бекенду: unit, e2e з supertest', 'Backend tests: unit, e2e with supertest', 7),
			L('12-cheatsheet', 'Шпаргалка модуля і підсумкова практика', 'Module cheatsheet and capstone practice', 3),
		],
		checkpoints: [
			t('Я поясню DI в Nest і чому провайдери, а не `new`', 'I can explain DI in Nest and why providers instead of `new`'),
			t('Я розкладаю API на модулі, DTO і сервіси', 'I split an API into modules, DTOs and services'),
			t('Я пишу міграції Prisma й зв’язки між моделями', 'I write Prisma migrations and model relations'),
			t('Я захищаю маршрути через JWT guard і ролі', 'I protect routes with a JWT guard and roles'),
			t('Я покриваю власний API e2e-тестами', 'I cover my own API with e2e tests'),
		],
		portfolio: t(
			'Створи в портфоліо `apps/api`: NestJS + PostgreSQL + Prisma («клуб переглядів»: реєстрація, події, голосування) з Swagger і e2e-тестами.',
			'Create `apps/api` in the portfolio: NestJS + PostgreSQL + Prisma (“movie club”: sign-up, events, voting) with Swagger and e2e tests.',
		),
		resources: [
			{ title: 'NestJS: документація', url: 'https://docs.nestjs.com/' },
			{ title: 'Prisma: документація', url: 'https://www.prisma.io/docs' },
			{ title: 'Full Stack Open, частина 4 (тестування Express-застосунку)', url: 'https://fullstackopen.com/en/part4' },
			{ title: 'roadmap.sh: Backend', url: 'https://roadmap.sh/backend' },
		],
	},

	// ───────────────────────── 6. Playwright на рівні архітектури ─────────────────────────
	{
		id: 't06-playwright-architecture',
		step: 6,
		phase: 'backend',
		level: 'sdet',
		title: t('Playwright TS на рівні архітектури', 'Playwright TS at the architecture level'),
		outcome: t(
			'Ти проєктуєш стабільні UI+API тести: Page Object, фікстури, моки, паралельність, ретраї й діагностика флейків.',
			'You design stable UI+API tests: Page Object, fixtures, mocks, parallelism, retries and flake diagnosis.',
		),
		goal: t(
			'Playwright — основний інструмент. Різниця між «пишу тести» і «будую систему» починається з фікстур, ізоляції й стабільності.',
			'Playwright is the main tool. The gap between “writing tests” and “building a system” starts with fixtures, isolation and stability.',
		),
		prereqs: ['t01-typescript', 't03-http-rest', '06-playwright-core'],
		lessons: [
			L('01-recap-locators', 'Повторення: локатори, auto-wait, web-first assertions', 'Recap: locators, auto-waiting, web-first assertions', 4),
			L('02-page-object', 'Page Object: межі відповідальності й компоненти', 'Page Object: responsibility boundaries and components', 5),
			L('03-fixtures', 'Фікстури: власні fixtures, scope, залежності', 'Fixtures: custom fixtures, scope, dependencies', 6),
			L('04-api-testing', 'API-тести з request: контекст, схеми, ланцюжки викликів', 'API tests with request: context, schemas, call chains', 5),
			L('05-network-mocking', 'Мокування мережі: route, HAR, контроль стану', 'Network mocking: route, HAR, state control', 5),
			L('06-auth-storage-state', 'Авторизація: storageState, setup-проєкти, ролі', 'Authorization: storageState, setup projects, roles', 4),
			L('07-parallel-config', 'Паралельність і конфіг: workers, projects, sharding', 'Parallelism and config: workers, projects, sharding', 4),
			L('08-retries-flakiness', 'Ретраї й флейки: причини, діагностика, лікування', 'Retries and flakiness: causes, diagnosis, remedies', 5),
			L('09-test-data', 'Тестові дані: фабрики, ізоляція, очищення', 'Test data: factories, isolation, cleanup', 4),
			L('10-traces-reports', 'Trace Viewer, відео й звіти для налагодження', 'Trace Viewer, video and reports for debugging', 3),
			L('11-cheatsheet', 'Шпаргалка модуля і підсумкова практика', 'Module cheatsheet and capstone practice', 3),
		],
		checkpoints: [
			t('Я проєктую Page Object без бізнес-логіки й асертів у ньому', 'I design Page Objects without business logic or asserts inside'),
			t('Я пишу власні фікстури й розумію їхній scope', 'I write custom fixtures and understand their scope'),
			t('Я ізолюю тести: кожен готує й чистить свої дані', 'I isolate tests: each prepares and cleans its own data'),
			t('Я діагностую флейк за trace і не «лікую» його sleep’ом', 'I diagnose a flake from the trace and don’t “cure” it with sleep'),
		],
		portfolio: t(
			'Напиши в портфоліо перший набір тестів проти `apps/api` + його UI: Page Objects, фікстури, API-сетап даних, мок зовнішнього сервісу.',
			'Write the first test suite in the portfolio against `apps/api` + its UI: Page Objects, fixtures, API data setup, an external service mock.',
		),
		resources: [
			{ title: 'Playwright: Best Practices', url: 'https://playwright.dev/docs/best-practices' },
			{ title: 'Playwright: Page Object Models', url: 'https://playwright.dev/docs/pom' },
			{ title: 'Playwright: Fixtures', url: 'https://playwright.dev/docs/test-fixtures' },
			{ title: 'Playwright: API testing', url: 'https://playwright.dev/docs/api-testing' },
			{ title: 'Playwright: Mock APIs', url: 'https://playwright.dev/docs/mock' },
		],
	},

	// ───────────────────────── 7. Власний фреймворк ─────────────────────────
	{
		id: 't07-own-framework',
		step: 7,
		phase: 'backend',
		level: 'sdet',
		title: t('Власний тестовий фреймворк з нуля', 'Your own test framework from scratch'),
		outcome: t(
			'Ти збираєш шаровий фреймворк UI + API + БД зі звітами Allure, конфігами під середовища й документацією англійською.',
			'You assemble a layered UI + API + DB framework with Allure reports, per-environment configs and English docs.',
		),
		goal: t(
			'Це головний артефакт портфоліо: показує, що ти будуєш систему якості, а не лише пишеш тести.',
			'This is the portfolio’s centrepiece: it shows you build a quality system, not just write tests.',
		),
		prereqs: ['t05-nestjs', 't06-playwright-architecture'],
		lessons: [
			L('01-architecture-layers', 'Архітектура: шари, залежності, структура репозиторію', 'Architecture: layers, dependencies, repo structure', 4),
			L('02-config-environments', 'Конфіги під середовища: dev, staging, ci', 'Per-environment configs: dev, staging, ci', 4),
			L('03-api-client-layer', 'Шар API: типізовані клієнти й схеми відповідей', 'API layer: typed clients and response schemas', 6),
			L('04-ui-layer', 'Шар UI: компоненти, сторінки, потоки (flows)', 'UI layer: components, pages, flows', 5),
			L('05-db-layer', 'Шар БД: доступ до даних, seed, очищення', 'DB layer: data access, seeding, cleanup', 6),
			L('06-data-builders', 'Builders і фабрики тестових даних', 'Test data builders and factories', 4),
			L('07-allure-reporting', 'Звіти Allure: кроки, вкладення, історія', 'Allure reports: steps, attachments, history', 5),
			L('08-logging-tags', 'Логування, теги, анотації та конвенції', 'Logging, tags, annotations and conventions', 4),
			L('09-lint-hooks', 'Якість коду: ESLint, Prettier, husky', 'Code quality: ESLint, Prettier, husky', 3),
			L('10-readme-docs', 'Документація фреймворку англійською: README і ADR', 'Framework docs in English: README and ADRs', 3),
			L('11-cheatsheet', 'Шпаргалка модуля і підсумкова практика', 'Module cheatsheet and capstone practice', 3),
		],
		checkpoints: [
			t('Я поясню шари фреймворку й що кому дозволено імпортувати', 'I can explain the framework layers and who may import what'),
			t('Я перемикаю середовища одним параметром без зміни коду', 'I switch environments with one parameter and no code change'),
			t('Тести комбінують UI, API й БД в одному сценарії', 'Tests combine UI, API and DB in a single scenario'),
			t('Allure-звіт показує кроки й вкладення при падінні', 'The Allure report shows steps and attachments on failure'),
		],
		portfolio: t(
			'Перенеси тести в `packages/framework`: шари api/ui/db, builders, Allure, конфіги під середовища, README англійською з діаграмою архітектури.',
			'Move tests into `packages/framework`: api/ui/db layers, builders, Allure, per-env configs, an English README with an architecture diagram.',
		),
		resources: [
			{ title: 'Allure Report: Playwright', url: 'https://allurereport.org/docs/playwright/' },
			{ title: 'Playwright: Test configuration', url: 'https://playwright.dev/docs/test-configuration' },
			{ title: 'ESLint: документація', url: 'https://eslint.org/docs/latest/' },
			{ title: 'Architecture Decision Records', url: 'https://adr.github.io/' },
		],
	},

	// ───────────────────────── 8. Docker ─────────────────────────
	{
		id: 't08-docker',
		step: 8,
		phase: 'infra',
		level: 'sdet',
		title: t('Docker і docker-compose', 'Docker and docker-compose'),
		outcome: t(
			'Ти піднімаєш застосунок, БД і тести в контейнерах однією командою та розумієш, що відбувається всередині.',
			'You bring up the app, DB and tests in containers with one command and understand what happens inside.',
		),
		goal: t(
			'Відтворюване середовище — основа тестової інфраструктури: однаково локально, у CI і в колеги.',
			'A reproducible environment is the base of test infrastructure: the same locally, in CI and for a colleague.',
		),
		prereqs: ['t05-nestjs', 't07-own-framework'],
		lessons: [
			L('01-containers-concepts', 'Контейнери: образи, шари, чим відрізняються від VM', 'Containers: images, layers, how they differ from VMs', 3),
			L('02-dockerfile', 'Dockerfile для Node-застосунку: multi-stage, кеш, розмір', 'Dockerfile for a Node app: multi-stage, cache, size', 5),
			L('03-volumes-networks', 'Volumes і мережі: дані, порти, DNS між контейнерами', 'Volumes and networks: data, ports, DNS between containers', 4),
			L('04-compose', 'docker-compose: сервіси, залежності, env', 'docker-compose: services, dependencies, env', 6),
			L('05-app-db-tests-compose', 'Стек «API + PostgreSQL + тести» в Compose', 'The “API + PostgreSQL + tests” stack in Compose', 6),
			L('06-healthchecks-profiles', 'Healthcheck, порядок старту, profiles і override', 'Healthchecks, start order, profiles and overrides', 4),
			L('07-playwright-docker', 'Playwright в Docker: офіційний образ, нюанси', 'Playwright in Docker: the official image, caveats', 4),
			L('08-cheatsheet', 'Шпаргалка модуля і підсумкова практика', 'Module cheatsheet and capstone practice', 3),
		],
		checkpoints: [
			t('Я пишу Dockerfile з multi-stage і розумію кеш шарів', 'I write a multi-stage Dockerfile and understand layer caching'),
			t('Я піднімаю API+БД+тести через `docker compose up` з healthcheck', 'I bring up API+DB+tests via `docker compose up` with healthchecks'),
			t('Я пояснюю, чому «працює в мене» не аргумент, і як Docker це лікує', 'I explain why “works on my machine” isn’t an argument and how Docker fixes it'),
		],
		portfolio: t(
			'Додай у портфоліо `Dockerfile`, `docker-compose.yml` (api + postgres + tests) і команду `npm run test:docker`.',
			'Add `Dockerfile`, `docker-compose.yml` (api + postgres + tests) and an `npm run test:docker` command to the portfolio.',
		),
		resources: [
			{ title: 'Docker: Get started', url: 'https://docs.docker.com/get-started/' },
			{ title: 'Docker Compose', url: 'https://docs.docker.com/compose/' },
			{ title: 'Playwright: Docker', url: 'https://playwright.dev/docs/docker' },
			{ title: 'Full Stack Open, частина 12 (контейнери)', url: 'https://fullstackopen.com/en/part12' },
		],
	},

	// ───────────────────────── 9. CI/CD ─────────────────────────
	{
		id: 't09-github-actions',
		step: 9,
		phase: 'infra',
		level: 'sdet',
		title: t('CI/CD у GitHub Actions', 'CI/CD in GitHub Actions'),
		outcome: t(
			'Ти будуєш пайплайни: запуск тестів, матриці, шардинг, кеш, артефакти, секрети, розклад і публікацію звітів.',
			'You build pipelines: test runs, matrices, sharding, caching, artifacts, secrets, schedules and report publishing.',
		),
		goal: t(
			'Тести без CI не працюють. SDET відповідає, щоб якість перевірялась автоматично й швидко на кожну зміну.',
			'Tests without CI don’t work. An SDET makes sure quality is checked automatically and quickly on every change.',
		),
		prereqs: ['t08-docker', '10-git-teamwork'],
		lessons: [
			L('01-actions-basics', 'Основи: workflow, jobs, steps, runners, події', 'Basics: workflows, jobs, steps, runners, events', 4),
			L('02-triggers-matrix', 'Тригери й матриці: PR, push, schedule, matrix', 'Triggers and matrices: PR, push, schedule, matrix', 5),
			L('03-cache-artifacts', 'Кеш і артефакти: швидкість і збереження результатів', 'Cache and artifacts: speed and keeping results', 5),
			L('04-secrets-environments', 'Секрети, змінні й environments', 'Secrets, variables and environments', 4),
			L('05-services-ci', 'Сервіси в CI: PostgreSQL як service, Compose у пайплайні', 'Services in CI: PostgreSQL as a service, Compose in a pipeline', 6),
			L('06-sharding-reports', 'Шардинг Playwright і публікація звітів (Pages)', 'Playwright sharding and report publishing (Pages)', 6),
			L('07-schedule-notifications', 'Нічні прогони й сповіщення про падіння', 'Nightly runs and failure notifications', 4),
			L('08-reusable-workflows', 'Reusable workflows і composite actions', 'Reusable workflows and composite actions', 5),
			L('09-quality-gates', 'Quality gates: branch protection, обов’язкові перевірки', 'Quality gates: branch protection, required checks', 4),
			L('10-cheatsheet', 'Шпаргалка модуля і підсумкова практика', 'Module cheatsheet and capstone practice', 3),
		],
		checkpoints: [
			t('Я пишу workflow із матрицею, кешем і артефактами', 'I write a workflow with a matrix, cache and artifacts'),
			t('Я шаблюю прогін на N shard’ів і зливаю звіти', 'I split a run into N shards and merge reports'),
			t('Я не пускаю секрети в логи й розумію їхній scope', 'I keep secrets out of logs and understand their scope'),
			t('Я блокую merge, якщо тести червоні', 'I block merging when tests are red'),
		],
		portfolio: t(
			'Додай `.github/workflows`: PR-перевірка (lint + API-тести), повний прогін зі шардингом, нічний прогін і публікація Allure на Pages.',
			'Add `.github/workflows`: PR check (lint + API tests), a sharded full run, a nightly run and Allure publishing to Pages.',
		),
		resources: [
			{ title: 'GitHub Actions: документація', url: 'https://docs.github.com/en/actions' },
			{ title: 'Playwright: CI', url: 'https://playwright.dev/docs/ci-intro' },
			{ title: 'Playwright: Sharding', url: 'https://playwright.dev/docs/test-sharding' },
		],
	},

	// ───────────────────────── 10. k6 ─────────────────────────
	{
		id: 't10-performance-k6',
		step: 10,
		phase: 'infra',
		level: 'sdet',
		title: t('Тестування продуктивності: k6', 'Performance testing: k6'),
		outcome: t(
			'Ти проєктуєш і запускаєш k6-сценарії, ставиш пороги, аналізуєш метрики й інтегруєш performance у CI.',
			'You design and run k6 scenarios, set thresholds, analyse metrics and integrate performance into CI.',
		),
		goal: t(
			'Продуктивність — окрема якість. Уміння виміряти й пояснити вузьке місце вирізняє Senior від виконавця.',
			'Performance is a quality of its own. Measuring and explaining a bottleneck separates a Senior from an executor.',
		),
		prereqs: ['t03-http-rest', 't04-sql-postgres', 't09-github-actions'],
		lessons: [
			L('01-perf-concepts', 'Концепції: типи навантаження, латентність, percentiles, throughput', 'Concepts: load types, latency, percentiles, throughput', 4),
			L('02-k6-basics', 'k6: перший скрипт, VU, iterations, запуск', 'k6: first script, VUs, iterations, running', 5),
			L('03-scenarios-executors', 'Scenarios і executors: open/closed моделі', 'Scenarios and executors: open vs closed models', 6),
			L('04-checks-thresholds', 'Checks і thresholds: критерії успіху', 'Checks and thresholds: success criteria', 5),
			L('05-api-flows-data', 'Складні API-сценарії: авторизація, дані, ланцюжки', 'Complex API flows: auth, data, chains', 6),
			L('06-metrics-tags', 'Метрики, теги й власні лічильники', 'Metrics, tags and custom counters', 5),
			L('07-load-patterns', 'Патерни: smoke, load, stress, spike, soak', 'Patterns: smoke, load, stress, spike, soak', 6),
			L('08-bottleneck-analysis', 'Аналіз вузьких місць: від p95 до повільного SQL', 'Bottleneck analysis: from p95 to a slow SQL query', 6),
			L('09-k6-ci-dashboards', 'k6 у CI і дашборди (Grafana)', 'k6 in CI and dashboards (Grafana)', 6),
			L('10-test-design-reporting', 'Дизайн перф-тесту та звіт для команди', 'Perf test design and a report for the team', 5),
			L('11-cheatsheet', 'Шпаргалка модуля і підсумкова практика', 'Module cheatsheet and capstone practice', 3),
		],
		checkpoints: [
			t('Я поясню p95/p99 і чому середнє значення вводить в оману', 'I can explain p95/p99 and why the mean is misleading'),
			t('Я пишу k6-сценарій із checks і thresholds', 'I write a k6 scenario with checks and thresholds'),
			t('Я вибираю executor під модель навантаження', 'I pick an executor for the load model'),
			t('Я знаходжу вузьке місце й підтверджую його даними', 'I find the bottleneck and confirm it with data'),
		],
		portfolio: t(
			'Додай `perf/` із k6-сценаріями (smoke у PR, load у нічному прогоні), thresholds і короткий performance-звіт у `docs/`.',
			'Add `perf/` with k6 scenarios (smoke on PR, load nightly), thresholds and a short performance report in `docs/`.',
		),
		resources: [
			{ title: 'k6: документація', url: 'https://grafana.com/docs/k6/latest/' },
			{ title: 'k6: Test types', url: 'https://grafana.com/docs/k6/latest/testing-guides/test-types/' },
			{ title: 'k6: Thresholds', url: 'https://grafana.com/docs/k6/latest/using-k6/thresholds/' },
		],
	},

	// ───────────────────────── 11. AI в тестуванні ─────────────────────────
	{
		id: 't11-ai-testing',
		step: 11,
		phase: 'finish',
		level: 'sdet',
		title: t('AI в тестуванні', 'AI in testing'),
		outcome: t(
			'Ти використовуєш LLM і агентів у тестуванні, будуєш власного агента й тестуєш LLM-функції — і розумієш обмеження.',
			'You use LLMs and agents in testing, build your own agent and test LLM features, and understand the limits.',
		),
		goal: t(
			'AI генерує тести — ринок платить за інженера, який будує систему навколо нього: контроль якості, агенти, eval-и.',
			'AI generates tests, but the market pays the engineer who builds the system around it: quality control, agents, evals.',
		),
		prereqs: ['t01-typescript', 't07-own-framework', 't09-github-actions'],
		lessons: [
			L('01-llm-basics', 'LLM для тестувальника: токени, контекст, температура, галюцинації', 'LLMs for testers: tokens, context, temperature, hallucinations', 5),
			L('02-prompting', 'Промптинг для тестової роботи: ролі, формат, приклади', 'Prompting for test work: roles, format, examples', 5),
			L('03-llm-api-structured', 'LLM API: виклики, structured output, валідація через zod', 'LLM API: calls, structured output, zod validation', 8),
			L('04-ai-test-generation', 'Генерація тестів із AI: від специфікації до рев’ю', 'AI test generation: from spec to review', 8),
			L('05-mcp-basics', 'MCP: протокол, сервери й клієнти, безпека', 'MCP: protocol, servers and clients, security', 6),
			L('06-playwright-mcp-agents', 'Playwright MCP і тестові агенти', 'Playwright MCP and test agents', 8),
			L('07-build-agent', 'Власний агент: tool use, цикл, підтримка тестів', 'Your own agent: tool use, the loop, test maintenance', 12),
			L('08-testing-llm-features', 'Тестування LLM-функцій: evals, golden sets, недетермінізм', 'Testing LLM features: evals, golden sets, non-determinism', 10),
			L('09-ai-in-ci', 'AI-воркфлоу в CI: тріаж падінь, вартість, guardrails', 'AI workflows in CI: failure triage, cost, guardrails', 8),
			L('10-security-limits', 'Безпека й межі: prompt injection, секрети, приватність', 'Security and limits: prompt injection, secrets, privacy', 5),
			L('11-cheatsheet', 'Шпаргалка модуля і підсумкова практика', 'Module cheatsheet and capstone practice', 3),
		],
		checkpoints: [
			t('Я пояснюю, чому вихід LLM треба валідувати, а не довіряти', 'I explain why LLM output must be validated, not trusted'),
			t('Я генерую тести з AI і рев’ювлю кожен рядок', 'I generate tests with AI and review every line'),
			t('Я пишу MCP-інтеграцію або агента з tool use', 'I write an MCP integration or an agent with tool use'),
			t('Я проєктую eval для LLM-функції', 'I design an eval for an LLM feature'),
		],
		portfolio: t(
			'Додай `tools/test-agent`: агент, що за специфікацією генерує тест, запускає його, аналізує падіння й пропонує виправлення через PR (з обов’язковим рев’ю людини).',
			'Add `tools/test-agent`: an agent that generates a test from a spec, runs it, analyses failures and proposes fixes via PR (human review required).',
		),
		resources: [
			{ title: 'Claude API: документація', url: 'https://docs.claude.com/' },
			{ title: 'Model Context Protocol', url: 'https://modelcontextprotocol.io/' },
			{ title: 'Playwright MCP', url: 'https://github.com/microsoft/playwright-mcp' },
			{ title: 'Playwright: AI/Agents', url: 'https://playwright.dev/docs/getting-started-mcp' },
		],
	},

	// ───────────────────────── 12. Архітектура ─────────────────────────
	{
		id: 't12-architecture',
		step: 12,
		phase: 'finish',
		level: 'sdet',
		title: t('Основи архітектури', 'Architecture fundamentals'),
		outcome: t(
			'Ти розумієш мікросервіси, черги, кеші, логи, метрики й трасування і вмієш тестувати розподілені системи.',
			'You understand microservices, queues, caches, logs, metrics and tracing and can test distributed systems.',
		),
		goal: t(
			'Senior-інженер якості бачить систему цілком: де вона ламається, як це спостерігати й як її тестувати.',
			'A senior quality engineer sees the whole system: where it breaks, how to observe it and how to test it.',
		),
		prereqs: ['t05-nestjs', 't08-docker', 't10-performance-k6'],
		lessons: [
			L('01-monolith-microservices', 'Моноліт і мікросервіси: компроміси й межі', 'Monolith and microservices: trade-offs and boundaries', 5),
			L('02-service-communication', 'Взаємодія сервісів: REST, події, контракти', 'Service communication: REST, events, contracts', 6),
			L('03-queues-bullmq', 'Черги: BullMQ і Redis, ретраї, dead letters', 'Queues: BullMQ and Redis, retries, dead letters', 8),
			L('04-caching-redis', 'Кешування: Redis, стратегії, інвалідація', 'Caching: Redis, strategies, invalidation', 6),
			L('05-logging', 'Логування: структуровані логи, кореляція', 'Logging: structured logs, correlation', 5),
			L('06-metrics', 'Метрики: Prometheus і Grafana', 'Metrics: Prometheus and Grafana', 6),
			L('07-tracing-otel', 'Трасування: OpenTelemetry', 'Tracing: OpenTelemetry', 6),
			L('08-resilience', 'Стійкість: таймаути, ретраї, circuit breaker, ідемпотентність', 'Resilience: timeouts, retries, circuit breakers, idempotency', 5),
			L('09-testing-distributed', 'Тестування розподілених систем: контракти, тестованість', 'Testing distributed systems: contracts, testability', 6),
			L('10-cheatsheet', 'Шпаргалка модуля і підсумкова практика', 'Module cheatsheet and capstone practice', 3),
		],
		checkpoints: [
			t('Я поясню, коли мікросервіси — біль, а не користь', 'I can explain when microservices are pain rather than gain'),
			t('Я додаю чергу з ретраями й тестую її поведінку', 'I add a queue with retries and test its behaviour'),
			t('Я знаходжу причину збою за логами, метриками й трейсом', 'I find a failure’s cause from logs, metrics and traces'),
			t('Я використовую контрактні тести замість зв’язаних e2e', 'I use contract tests instead of coupled e2e'),
		],
		portfolio: t(
			'Додай у `apps/api` фонову чергу (BullMQ) для сповіщень, структуровані логи з correlation id й тести асинхронної поведінки; опиши архітектуру в `docs/architecture.md`.',
			'Add a background queue (BullMQ) for notifications to `apps/api`, structured logs with a correlation id and async-behaviour tests; document it in `docs/architecture.md`.',
		),
		resources: [
			{ title: 'BullMQ: документація', url: 'https://docs.bullmq.io/' },
			{ title: 'Redis: документація', url: 'https://redis.io/docs/latest/' },
			{ title: 'OpenTelemetry', url: 'https://opentelemetry.io/docs/' },
			{ title: 'Prometheus', url: 'https://prometheus.io/docs/introduction/overview/' },
			{ title: 'Pact: контрактні тести', url: 'https://docs.pact.io/' },
		],
	},

	// ───────────────────────── 13. Запуск ─────────────────────────
	{
		id: 't13-launch',
		step: 13,
		phase: 'finish',
		level: 'sdet',
		title: t('Запуск: портфоліо, резюме, пошук', 'Launch: portfolio, résumé, job search'),
		outcome: t(
			'Ти маєш відшліфоване портфоліо англійською, резюме й підготовку до співбесід на позиції Senior QA Automation / SDET.',
			'You have a polished English portfolio, résumé and interview prep for Senior QA Automation / SDET roles.',
		),
		goal: t(
			'Кінцева мета треку — позиція. Цей модуль перетворює знання на видимий результат і конкретні кроки пошуку.',
			'The track’s endgame is a position. This module turns knowledge into visible results and concrete search steps.',
		),
		prereqs: ['t07-own-framework', 't09-github-actions', 't11-ai-testing', '14-interview'],
		lessons: [
			L('01-portfolio-polish', 'Шліфування портфоліо: структура, демо, чистий git-історія', 'Polishing the portfolio: structure, demo, clean git history', 8),
			L('02-readme-english', 'README англійською: архітектура, як запустити, рішення', 'English README: architecture, how to run, decisions', 6),
			L('03-resume-linkedin', 'Резюме й LinkedIn: результати замість обов’язків', 'Résumé and LinkedIn: results instead of duties', 6),
			L('04-job-search', 'Пошук позиції: канали, фільтри, відгуки, трекінг', 'Job search: channels, filters, applications, tracking', 6),
			L('05-technical-interview', 'Технічна співбесіда: live coding на TS, дизайн тестової системи', 'Technical interview: live coding in TS, test system design', 10),
			L('06-english-interview', 'Англійська на співбесіді: розповідь про проєкти й поведінкові питання', 'English in the interview: project walkthroughs and behavioural questions', 6),
		],
		checkpoints: [
			t('Я за 5 хвилин англійською поясню архітектуру свого фреймворку', 'I can explain my framework’s architecture in English in 5 minutes'),
			t('Резюме показує результати з цифрами, а не перелік технологій', 'My résumé shows measurable results, not a technology list'),
			t('Я пройшов mock-співбесіду й виправив слабкі місця', 'I did a mock interview and fixed the weak spots'),
		],
		portfolio: t(
			'Фінал портфоліо: відео-демо або GIF, бейджі CI, README англійською, тег релізу `v1.0` і закріплений репозиторій у профілі GitHub.',
			'Portfolio finale: a demo video or GIF, CI badges, an English README, a `v1.0` release tag and the repo pinned on your GitHub profile.',
		),
		resources: [
			{ title: 'roadmap.sh: QA', url: 'https://roadmap.sh/qa' },
			{ title: 'GitHub: Pinning items to your profile', url: 'https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/pinning-items-to-your-profile' },
		],
	},
];

export const findTrackModule = (id: string) => trackModules.find((m) => m.id === id);

/** Ідентифікатор модуля треку: `t01-…`. */
export const isTrackId = (id: string) => /^t\d{2}-/.test(id);

export const trackHours = (m: TrackModule) => m.lessons.reduce((sum, ls) => sum + ls.hours, 0);

export interface ScheduledLesson {
	moduleId: string;
	lessonId: string;
	hours: number;
	/** Тиждень (з 1), у якому урок починається за базовим темпом. */
	week: number;
}

/** Розкладає всі уроки по тижнях за базовим темпом WEEKLY_HOURS. */
export function scheduleTrack(weeklyHours = WEEKLY_HOURS): ScheduledLesson[] {
	const out: ScheduledLesson[] = [];
	let cursor = 0;
	for (const m of trackModules) {
		for (const ls of m.lessons) {
			out.push({ moduleId: m.id, lessonId: ls.id, hours: ls.hours, week: Math.floor(cursor / weeklyHours) + 1 });
			cursor += ls.hours;
		}
	}
	return out;
}

export const totalTrackHours = () => trackModules.reduce((sum, m) => sum + trackHours(m), 0);

/** Дата початку тижня N (1 = TRACK_START). */
export function weekStart(week: number): Date {
	const d = new Date(`${TRACK_START}T00:00:00Z`);
	d.setUTCDate(d.getUTCDate() + (week - 1) * 7);
	return d;
}
