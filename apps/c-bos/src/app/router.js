import { Router as createRouter } from 'express';
import { createRoutesAndGuards as createAuthRoutesAndGuards } from './auth/router.js';
import { createMonitoringRoutes } from '@pins/ops-5-poc-lib/controllers/monitoring.js';
import { createRoutes as createItemRoutes } from './views/items/index.js';
import { createRoutes as createRightsOfWayRoutes } from './views/rights-of-way/index.js';
import { createRoutes as createCoastalAccessRoutes } from './views/coastal-access/index.js';
import { createRoutes as createCommonLandRoutes } from './views/common-land/index.js';
import { createErrorRoutes } from './views/static/error/index.js';
import { cacheNoCacheMiddleware } from '@pins/ops-5-poc-lib/middleware/cache.js';

/**
 * @param {import('#service').App2Service} service
 * @returns {import('express').Router}
 */
export function buildRouter(service) {
	const router = createRouter();
	const monitoringRoutes = createMonitoringRoutes(service);
	const { router: authRoutes, guards: authGuards } = createAuthRoutesAndGuards(service);
	const itemsRoutes = createItemRoutes(service);
	const rightsOfWayRoutes = createRightsOfWayRoutes(service);
	const coastalAccessRoutes = createCoastalAccessRoutes(service);
	const commonLandRoutes = createCommonLandRoutes(service);

	router.use('/', monitoringRoutes);

	// don't cache responses, note no-cache allows some caching, but with revalidation
	// see https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control#no-cache
	router.use(cacheNoCacheMiddleware);

	router.get('/unauthenticated', (req, res) => res.status(401).render('views/errors/401.njk'));

	if (!service.authDisabled) {
		service.logger.info('registering auth routes');
		router.use('/auth', authRoutes);

		// all subsequent routes require auth

		// check logged in
		router.use(authGuards.assertIsAuthenticated);
		// check group membership
		router.use(authGuards.assertGroupAccess);
	} else {
		service.logger.warn('auth disabled; auth routes and guards skipped');
	}

	router.get('/', (req, res) => res.redirect('/items'));
	router.use('/items', itemsRoutes);
	router.use('/rights-of-way', rightsOfWayRoutes);
	router.use('/coastal-access', coastalAccessRoutes);
	router.use('/common-land', commonLandRoutes);
	router.use('/error', createErrorRoutes(service));

	return router;
}
