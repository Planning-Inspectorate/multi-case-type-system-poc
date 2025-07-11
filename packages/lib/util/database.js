import { Prisma } from '@pins/ops-5-poc-database/src/client/index.js';

/**
 * @param {string} [id]
 * @returns {undefined|{id: string}}
 */
export function optionalWhere(id) {
	if (id) {
		return { id };
	}
	return undefined;
}

/**
 * Wrap common Prisma errors so they aren't shown to the user
 * @param {Object} opts
 * @param {Error|*} opts.error
 * @param {import('pino').Logger} opts.logger
 * @param {string} opts.message
 * @param {Object<string, *>} opts.logParams
 */
export function wrapPrismaError({ error, logger, message, logParams }) {
	// don't show Prisma errors to the user
	if (error instanceof Prisma.PrismaClientKnownRequestError) {
		logger.error({ error, ...logParams }, `error ${message}`);
		throw new Error(`Error ${message} (${error.code})`);
	}
	if (error instanceof Prisma.PrismaClientValidationError) {
		logger.error({ error, ...logParams }, `error ${message}`);
		throw new Error(`Error ${message} (${error.name})`);
	}
	throw error;
}

/**
 * Check if a given string is in a valid UUID format
 *
 * @see https://learn.microsoft.com/en-us/sql/t-sql/data-types/uniqueidentifier-transact-sql?view=sql-server-ver16#remarks
 * @see https://stackoverflow.com/a/6640851
 *
 * @param {*} str
 * @returns {boolean}
 */
export function isValidUuidFormat(str) {
	if (typeof str !== 'string') {
		return false;
	}
	// case-insensitive
	return Boolean(str.match(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i));
}
