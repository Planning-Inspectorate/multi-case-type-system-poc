import { mapCaseToListViewModel } from './view-model.js';

/**
 * @param {import('#service').App2Service} service
 * @returns {import('express').Handler}
 */
export function buildCasesList(service) {
	const { db, logger } = service;
	return async (req, res) => {
		logger.info('list all cases');

		// Fetch a few cases from the database, including type info
		const cases = await db.case.findMany({
			orderBy: { receivedOn: 'desc' },
			take: 20,
			include: {
				CoastalAccess: true,
				CommonLand: true,
				RightsOfWay: true
			}
		});

		return res.render('views/cases/view.njk', {
			pageHeading: 'All Cases',
			cases: cases.map(mapCaseToListViewModel)
		});
	};
}
