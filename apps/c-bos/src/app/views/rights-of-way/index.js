import { Router as createRouter } from 'express';
import { asyncHandler } from '@pins/ops-5-poc-lib/util/async-handler.js';
import { buildRightsOfWayList } from './list/controller.js';

/**
 * @param {import('#service').App2Service} service
 * @returns {import('express').Router}
 */
export function createRoutes(service) {
	const router = createRouter({ mergeParams: true });
	const listItems = buildRightsOfWayList(service);

	router.get('/', asyncHandler(listItems));

	return router;
}
