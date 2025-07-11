import { caseToListViewModel } from '#util/case/case-view-model.js';

/**
 * @param {import('#service').App2Service} service
 * @returns {import('express').Handler}
 */
export function buildCommonLandList(service) {
	const { db, logger } = service;
	return async (req, res) => {
		logger.info('list items');

		// Fetch a few cases from the database
		const cases = await db.case.findMany({
			where: { CommonLand: { isNot: null } },
			orderBy: { receivedOn: 'desc' },
			take: 10
		});

		return res.render('views/common-land/list/view.njk', {
			pageHeading: 'Common Land Cases',
			cases: cases.map(caseToListViewModel)
		});
	};
}
