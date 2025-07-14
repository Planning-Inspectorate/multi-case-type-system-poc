/**
 * Add configuration values to locals.
 * @returns {import('express').Handler}
 */
export function addLocalsConfiguration() {
	const links = [
		{
			text: 'Cases',
			href: '/items'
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
				link.current = link.href === path;
				return link;
			})
		};
		next();
	};
}
