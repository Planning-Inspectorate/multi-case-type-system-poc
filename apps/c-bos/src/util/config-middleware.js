import { CASE_BASE_ROUTE, CASE_NAMES } from '#util/consts.js';

const ROOT_URL = '/';

/**
 * Add configuration values to locals.
 * @returns {import('express').Handler}
 */
export function addLocalsConfiguration() {
	const links = [
		{
			text: 'Cases',
			href: ROOT_URL
		},
		{
			text: CASE_NAMES.RIGHTS_OF_WAY,
			href: CASE_BASE_ROUTE.RIGHTS_OF_WAY
		},
		{
			text: CASE_NAMES.COASTAL_ACCESS,
			href: CASE_BASE_ROUTE.COASTAL_ACCESS
		},
		{
			text: CASE_NAMES.COMMON_LAND,
			href: CASE_BASE_ROUTE.COMMON_LAND
		},
		{
			text: 'Sign out',
			href: '/auth/sign-out'
		}
	];
	return (req, res, next) => {
		const path = req.path;
		res.locals.config = {
			headerTitle: 'Manage cases',
			primaryNavigationLinks: links.map((l) => {
				const link = { current: false, text: l.text, href: l.href };
				link.current = linkIsActive(link, path);
				return link;
			})
		};
		next();
	};
}

/**
 * @param {{href: string}} link
 * @param {string} path
 * @returns {boolean}
 */
function linkIsActive(link, path) {
	if (link.href === ROOT_URL) {
		return path === ROOT_URL;
	}
	return path.startsWith(link.href);
}
