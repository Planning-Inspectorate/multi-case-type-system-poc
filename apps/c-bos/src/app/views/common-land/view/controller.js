import { JourneyResponse } from '@planning-inspectorate/dynamic-forms/src/journey/journey-response.js';
import { notFoundHandler } from '@pins/ops-5-poc-lib/middleware/errors.js';
import { commonLandEditsToDatabaseUpdates, commonLandViewModel } from './view-model.js';
import { getQuestions } from './questions.js';
import { createJourney, JOURNEY_ID } from './journey.js';
import { caseEditsToDatabaseUpdates } from '#util/case/case-view-model.js';
import { wrapPrismaError } from '@pins/ops-5-poc-lib/util/database.js';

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
		logger.info({ id }, 'view common land case');

		const caseData = await db.case.findUnique({
			where: { id, CommonLand: { isNot: null } },
			include: {
				CommonLand: {
					include: {
						WorksDurationType: true,
						WorksDurationUnit: true
					}
				}
			}
		});
		if (!caseData || !caseData.CommonLand) {
			return notFoundHandler(req, res);
		}

		// Convert DB data to answers for the journey
		const answers = commonLandViewModel({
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

/**
 * @param {import('#service').App2Service} service
 * @returns {import('@planning-inspectorate/dynamic-forms/src/controller.js').SaveDataFn}
 */
export function buildUpdateCase(service) {
	return async ({ req, data }) => {
		const { db, logger } = service;
		const { id } = req.params;
		if (!id) {
			throw new Error(`invalid update case request, id param required (id:${id})`);
		}
		logger.info({ id }, 'case update');
		/** @type {import('../view-model.js').CommonLandCaseViewModel} */
		const toSave = data?.answers || {};
		if (Object.keys(toSave).length === 0) {
			logger.info({ id }, 'no case updates to apply');
			return;
		}

		const updateInput = caseEditsToDatabaseUpdates(toSave);
		const commandLandUpdateInput = commonLandEditsToDatabaseUpdates(toSave);
		if (Object.keys(commandLandUpdateInput).length > 0) {
			updateInput.CommonLand = { update: commandLandUpdateInput };
		}

		logger.info({ fields: Object.keys(toSave) }, 'update common land case input');

		try {
			await db.case.update({
				where: { id },
				data: updateInput
			});
		} catch (error) {
			wrapPrismaError({
				error,
				logger,
				message: 'updating common land case',
				logParams: { id }
			});
		}

		logger.info({ id }, 'common land case updated');
	};
}
