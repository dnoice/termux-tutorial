/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Series Map (Termux for Beginners Edition - v1.0)
 *     - File Name: series.ts
 *     - Relative Path: termux-tutorial-for-beginners/src/lib/series.ts
 *     - Artifact Type: typescript
 *     - Version: 1.0.0
 *     - Date: 12/07/2026
 *     - Update: Monday, December 07, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Code (model of record: see the
 *       commit trailer)
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.0.0 (12/07/2026) [dendogg + Anthropic - Claude Code] — First version,
 *       built to Dennis's brief to move the course switcher out of the header
 *       and into a collapsible left rail with an interactive breadcrumb. The
 *       course list used to live inside SiteTitle.astro with a hand-edited
 *       CURRENT constant; it now lives here, and CURRENT is derived.
 *
 * ✒ Description:
 *     The one list of courses in the series, and the paths between them. The
 *     series rail, the phone menu's course row and the breadcrumb all read it,
 *     so the three of them cannot disagree about what the courses are called
 *     or where they live.
 *
 * ✒ Key Features:
 *     - Every path is derived from this course's own `base`, never hardcoded,
 *       so the series works under any repository name or a custom domain
 *     - Works out which course it is from the last segment of `base`, so this
 *       file is identical below its header in all three courses
 *     - Fails the build, loudly, if that segment is not a course id, instead
 *       of silently rendering a switcher with no current course
 *     - Typed course ids, so a misspelt id is a typecheck error
 *
 * ✒ Usage Instructions:
 *     import { SERIES_COURSES, seriesPaths } from '../../lib/series';
 *
 *     const { hub, current, courseHref } = seriesPaths();
 *     // hub        '/termux-tutorial/'
 *     // current    'beginner'
 *     // courseHref('advanced')  '/termux-tutorial/advanced/'
 *
 * ✒ Other Important Information:
 *     - Dependencies: none; reads import.meta.env.BASE_URL from Astro/Vite
 *     - Compatible platforms: build time (Astro frontmatter); nothing here
 *       ships to the browser
 *     - Keep in step: identical below the header in all three courses. The
 *       hub keeps its own longer blurbs in hub/src/lib/courses.ts; the short
 *       `topics` lines here are the rail's, and should name the same things.
 *     - Adding a course: add it here in all three courses, and see the root
 *       CLAUDE.md for the other places the layout is held by hand.
 * ----------------------------------------------------------------------------
 */

/** The course ids, which are also the URL segments each course is served at. */
export type CourseId = 'beginner' | 'intermediate' | 'advanced';

export interface SeriesCourse {
	id: CourseId;
	/** The numeral shown on the tile; it is the course's place in the order. */
	num: string;
	label: string;
	/** A few words naming what the course covers, shown when the rail is open. */
	topics: string;
}

/** In reading order. Each course assumes the one before it. */
export const SERIES_COURSES: readonly SeriesCourse[] = [
	{ id: 'beginner', num: '1', label: 'Beginner', topics: 'Install, shell, files, packages' },
	{ id: 'intermediate', num: '2', label: 'Intermediate', topics: 'Termux:API, scripts, servers' },
	{ id: 'advanced', num: '3', label: 'Advanced', topics: 'Debian, desktop, GPU, builds' },
];

export interface SeriesPaths {
	/** The series home, the hub: this course's base minus its own segment. */
	hub: string;
	/** Which course this build is. */
	current: CourseId;
	/** This course's own home page. */
	home: string;
	courseHref(id: CourseId): string;
}

/**
 * Derive every series path from a course's base URL.
 *
 * @param baseUrl Defaults to this build's `base`, e.g. `/termux-tutorial/beginner/`.
 */
export function seriesPaths(baseUrl: string = import.meta.env.BASE_URL): SeriesPaths {
	const base = baseUrl.replace(/\/$/, '');
	const root = base.replace(/\/[^/]*$/, '');
	const segment = base.slice(root.length + 1);
	const course = SERIES_COURSES.find((c) => c.id === segment);
	if (!course) {
		throw new Error(
			`series.ts: this course's base (${baseUrl}) ends in "${segment}", which is not ` +
				`one of ${SERIES_COURSES.map((c) => c.id).join(', ')}. The series rail and ` +
				`breadcrumb work out which course they are in from that segment.`
		);
	}
	const courseHref = (id: CourseId) => `${root}/${id}/`;
	return { hub: `${root}/`, current: course.id, home: courseHref(course.id), courseHref };
}
