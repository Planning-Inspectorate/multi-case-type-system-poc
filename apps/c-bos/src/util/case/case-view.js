import { buildSave, list } from '@planning-inspectorate/dynamic-forms/src/controller.js';
import { Router as createRouter } from 'express';
import { question } from '@planning-inspectorate/dynamic-forms/src/controller.js';
import { asyncHandler } from '@pins/ops-5-poc-lib/util/async-handler.js';
import { validateIdFormat } from '@pins/ops-5-poc-lib/middleware/valid-id.js';
import validate from '@planning-inspectorate/dynamic-forms/src/validator/validator.js';
import { validationErrorHandler } from '@planning-inspectorate/dynamic-forms/src/validator/validation-error-handler.js';

/**
 * @typedef {function(service: import('#service').App2Service): import('express').Handler} BuildHandler
 * @typedef {function(service: import('#service').App2Service): import('@planning-inspectorate/dynamic-forms/src/controller.js').SaveDataFn} BuildSave
 */

/**
 * @param {import('#service').App2Service} service
 * @param {BuildHandler} buildGetJourneyMiddleware
 * @param {BuildSave} [buildUpdateCase]
 * @returns {import('express').Router}
 */
export function createCaseViewRoutes(service, buildGetJourneyMiddleware, buildUpdateCase) {
	const router = createRouter({ mergeParams: true });
	const getJourney = asyncHandler(buildGetJourneyMiddleware(service));
	const viewCaseDetails = buildViewCaseController();

	// view case details
	router.get('/', validateIdFormat, getJourney, asyncHandler(viewCaseDetails));

	// view question page
	router.get('/:section/:question', validateIdFormat, getJourney, asyncHandler(question));

	if (buildUpdateCase) {
		const updateCase = buildSave(buildUpdateCase(service), true);
		// submit edit
		router.post(
			'/:section/:question',
			validateIdFormat,
			getJourney,
			validate,
			validationErrorHandler,
			asyncHandler(updateCase)
		);
	}

	return router;
}

/**
 * Controller for the Coastal Access case view page
 * @returns {import('express').Handler}
 */
export function buildViewCaseController() {
	return async (req, res) => {
		const caseId = req.params.id;

		if (!caseId) {
			throw new Error('id param required');
		}

		await list(req, res, '', {
			reference: res.locals?.journeyResponse?.answers?.reference
		});
	};
}
