import { JourneyResponse } from '@planning-inspectorate/dynamic-forms/src/journey/journey-response.js';
import { notFoundHandler } from '@pins/ops-5-poc-lib/middleware/errors.js';
import { coastalAccessToViewModel } from './view-model.js';
import { getQuestions } from './questions.js';
import { createJourney, JOURNEY_ID } from './journey.js';

/**
 * Fetch the case details from the database to create the journey
 *
 * @param {import('#service').App2Service} service
 * @returns {import('express').Handler}
 */
export function buildGetJourneyMiddleware(service) {
	const { db, logger } = service;
	return async (req, res, next) => {
		const id = req.params.id;
		if (!id) {
			throw new Error('id param required');
		}
		logger.info({ id }, 'view coastal access case');

		const caseData = await db.case.findUnique({
			where: { id, CoastalAccess: { isNot: null } },
			include: {
				CoastalAccess: true
			}
		});
		if (!caseData || !caseData.CoastalAccess) {
			return notFoundHandler(req, res);
		}

		// Convert DB data to answers for the journey
		const answers = coastalAccessToViewModel({
			...caseData,
			...caseData.CommonLand
		}); // You may want to map/transform as needed
		const questions = getQuestions();
		res.locals.journeyResponse = new JourneyResponse(JOURNEY_ID, caseData.reference, answers);
		res.locals.journey = createJourney(questions, res.locals.journeyResponse, req);

		if (req.originalUrl !== req.baseUrl) {
			res.locals.backLinkUrl = req.baseUrl;
		}

		next();
	};
}
