import { WORKS_DURATION_TYPE, WORKS_DURATION_UNIT, PROCEDURE, STAGE } from './reference.js';

/**
 * @param {import('@pins/ops-5-poc-database/src/client').PrismaClient} dbClient
 */
export async function seedStaticData(dbClient) {
	// Seed WorksDurationType
	for (const data of WORKS_DURATION_TYPE) {
		await dbClient.worksDurationType.upsert({
			where: { id: data.id },
			update: data,
			create: data
		});
	}
	// Seed WorksDurationUnit
	for (const data of WORKS_DURATION_UNIT) {
		await dbClient.worksDurationUnit.upsert({
			where: { id: data.id },
			update: data,
			create: data
		});
	}
	// Seed Procedure
	for (const data of PROCEDURE) {
		await dbClient.procedure.upsert({
			where: { id: data.id },
			update: data,
			create: data
		});
	}
	// Seed Stage
	for (const data of STAGE) {
		await dbClient.stage.upsert({
			where: { id: data.id },
			update: data,
			create: data
		});
	}

	console.log('static data seed complete');
}
