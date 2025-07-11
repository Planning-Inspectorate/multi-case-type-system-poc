/**
 * Add configuration values to locals.
 * @returns {import('express').Handler}
 */
export function addLocalsConfiguration() {
	const links = [
		{
			text: 'Rights of Way',
			href: '/rights-of-way'
		},
		{
			text: 'Coastal Access',
			href: '/coastal-access'
		},
		{
			text: 'Common Land',
			href: '/common-land'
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
