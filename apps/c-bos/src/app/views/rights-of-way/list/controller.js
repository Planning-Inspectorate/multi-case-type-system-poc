import { caseToListViewModel } from '#util/case/case-view-model.js';
import { CASE_NAMES } from '#util/consts.js';

/**
 * @param {import('#service').App2Service} service
 * @returns {import('express').Handler}
 */
export function buildRightsOfWayList(service) {
	const { db, logger } = service;
	return async (req, res) => {
		logger.info('list items');

		// Fetch a few cases from the database
		const cases = await db.case.findMany({
			where: { RightsOfWay: { isNot: null } },
			orderBy: { receivedOn: 'desc' },
			take: 10
		});

		return res.render('views/rights-of-way/list/view.njk', {
			pageHeading: CASE_NAMES.RIGHTS_OF_WAY + ' Cases',
			cases: cases.map(caseToListViewModel)
		});
	};
}
