import { buildGetJourneyMiddleware, buildUpdateCase } from './controller.js';
import { createCaseViewRoutes } from '#util/case/case-view.js';

/**
 * @param {import('#service').App2Service} service
 * @returns {import('express').Router}
 */
export function createRoutes(service) {
	return createCaseViewRoutes(service, buildGetJourneyMiddleware, buildUpdateCase);
}
