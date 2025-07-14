import { caseToListViewModel } from '#util/case/case-view-model.js';
import { CASE_NAMES } from '#util/consts.js';

/**
 * @param {import('#service').App2Service} service
 * @returns {import('express').Handler}
 */
export function buildCoastalAccessList(service) {
	const { db, logger } = service;
	return async (req, res) => {
		logger.info('list items');

		// Fetch a few cases from the database
		const cases = await db.case.findMany({
			where: { CoastalAccess: { isNot: null } },
			orderBy: { receivedOn: 'desc' },
			take: 10
		});

		return res.render('views/coastal-access/list/view.njk', {
			pageHeading: CASE_NAMES.COASTAL_ACCESS + ' Cases',
			cases: cases.map(caseToListViewModel)
		});
	};
}
