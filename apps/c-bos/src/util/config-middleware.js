import { CASE_BASE_ROUTE, CASE_NAMES } from '#util/consts.js';

/**
 * Add configuration values to locals.
 * @returns {import('express').Handler}
 */
export function addLocalsConfiguration() {
	const links = [
		{
			text: 'Cases',
			href: '/'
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
				const link = { current: false, ...l };
				link.current = path.startsWith(link.href);
				return link;
			})
		};
		next();
	};
}
