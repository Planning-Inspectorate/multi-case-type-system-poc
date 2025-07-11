import { Router as createRouter } from 'express';
import { asyncHandler } from '@pins/ops-5-poc-lib/util/async-handler.js';
import { buildCoastalAccessList } from './list/controller.js';
import { createRoutes as createViewRoutes } from './view/index.js';

/**
 * @param {import('#service').App2Service} service
 * @returns {import('express').Router}
 */
export function createRoutes(service) {
	const router = createRouter({ mergeParams: true });
	const listItems = buildCoastalAccessList(service);
	const caseRoutes = createViewRoutes(service);

	router.get('/', asyncHandler(listItems));
	router.use('/:id', caseRoutes);

	return router;
}
