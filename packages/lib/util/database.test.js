import { describe, it } from 'node:test';
import { isValidUuidFormat, optionalWhere, wrapPrismaError } from './database.js';
import assert from 'node:assert';
import { Prisma } from '@pins/ops-5-poc-database/src/client/index.js';
import { mockLogger } from '../testing/mock-logger.js';

describe('database', () => {
	describe('optionalWhere', () => {
		it('should return undefined if no id', () => {
			const result = optionalWhere();
			assert.strictEqual(result, undefined);
		});
		it('should return where clause if id', () => {
			const result = optionalWhere('id-1');
			assert.deepStrictEqual(result, { id: 'id-1' });
		});
	});
	describe('wrapPrismaError', () => {
		it('should re-throw non-Prisma errors', () => {
			const error = new Error('Some other error');
			const logger = mockLogger();
			assert.throws(
				() =>
					wrapPrismaError({
						error,
						logger,
						message: 'updating case'
					}),
				(err) => {
					assert.strictEqual(err, error);
					assert.strictEqual(err.name, 'Error');
					return true;
				}
			);
		});
		it('should not throw Prisma client errors', () => {
			const error = new Prisma.PrismaClientKnownRequestError('E101', {
				code: '123'
			});
			const logger = mockLogger();
			assert.throws(
				() =>
					wrapPrismaError({
						error,
						logger,
						message: 'updating case'
					}),
				(err) => {
					assert.strictEqual(err instanceof Prisma.PrismaClientKnownRequestError, false);
					assert.strictEqual(err.name, 'Error');
					assert.match(err.message, /Error updating case/);
					assert.match(err.message, /\(123\)/);
					return true;
				}
			);
		});
		it('should not throw Prisma validation errors', () => {
			const error = new Prisma.PrismaClientValidationError('E101', {});
			const logger = mockLogger();
			assert.throws(
				() =>
					wrapPrismaError({
						error,
						logger,
						message: 'updating case'
					}),
				(err) => {
					assert.strictEqual(err instanceof Prisma.PrismaClientValidationError, false);
					assert.strictEqual(err.name, 'Error');
					assert.match(err.message, /Error updating case/);
					return true;
				}
			);
		});
	});
	describe('isValidUuidFormat', () => {
		const tests = [
			{ str: true, valid: false },
			{ str: 578, valid: false },
			{ str: {}, valid: false },
			{ str: '', valid: false },
			{ str: 'abc', valid: false },
			{ str: '166c1754-f7dd-440a-b6f1-0f535ea008d5', valid: true },
			{ str: '166C1754-F7DD-440A-B6F1-0F535EA008D5', valid: true }
		];
		for (const test of tests) {
			it(`should return ${test.valid} for '${test.str}'`, () => {
				assert.strictEqual(isValidUuidFormat(test.str), test.valid);
			});
		}
	});
});
