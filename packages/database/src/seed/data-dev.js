import { WORKS_DURATION_TYPE_ID, WORKS_DURATION_UNIT_ID, PROCEDURE_ID, STAGE_ID } from './reference.js';

/**
 * @type {import('@pins/ops-5-poc-database/src/client').Prisma.CaseCreateInput[]}
 */
export const rightOfWayCases = [
	{
		id: 'b1e1a1a0-0001-4000-8000-000000000001',
		reference: 'ROW-001',
		receivedOn: '2025-01-01T00:00:00.000Z',
		procedureId: PROCEDURE_ID.HEARING,
		stageId: STAGE_ID.RECEIVED,
		act: 'Highways Act 1980',
		description: 'Right of way diversion for footpath 1',
		RightsOfWay: {
			connectOrCreate: {
				where: { caseId: 'b1e1a1a0-0001-4000-8000-000000000001' },
				create: {}
			}
		}
	},
	{
		id: 'b1e1a1a0-0002-4000-8000-000000000002',
		reference: 'ROW-002',
		receivedOn: '2025-02-01T00:00:00.000Z',
		procedureId: PROCEDURE_ID.INQUIRY,
		stageId: STAGE_ID.ACCEPTED,
		act: 'Wildlife and Countryside Act 1981',
		description: 'Upgrade bridleway to byway',
		RightsOfWay: {
			connectOrCreate: {
				where: { caseId: 'b1e1a1a0-0002-4000-8000-000000000002' },
				create: {}
			}
		}
	},
	{
		id: 'b1e1a1a0-0003-4000-8000-000000000003',
		reference: 'ROW-003',
		receivedOn: '2025-03-01T00:00:00.000Z',
		procedureId: PROCEDURE_ID.HEARING,
		stageId: STAGE_ID.RECEIVED,
		act: 'Highways Act 1980',
		description: 'Right of way diversion for footpath 2',
		RightsOfWay: {
			connectOrCreate: {
				where: { caseId: 'b1e1a1a0-0003-4000-8000-000000000003' },
				create: {}
			}
		}
	},
	{
		id: 'b1e1a1a0-0004-4000-8000-000000000004',
		reference: 'ROW-004',
		receivedOn: '2025-01-02T00:00:00.000Z',
		procedureId: PROCEDURE_ID.INQUIRY,
		stageId: STAGE_ID.ACCEPTED,
		act: 'Wildlife and Countryside Act 1981',
		description: 'Upgrade bridleway to byway 2',
		RightsOfWay: {
			connectOrCreate: {
				where: { caseId: 'b1e1a1a0-0004-4000-8000-000000000004' },
				create: {}
			}
		}
	},
	{
		id: 'b1e1a1a0-0005-4000-8000-000000000005',
		reference: 'ROW-005',
		receivedOn: '2025-02-02T00:00:00.000Z',
		procedureId: PROCEDURE_ID.HEARING,
		stageId: STAGE_ID.RECEIVED,
		act: 'Highways Act 1980',
		description: 'Right of way creation for footpath 3',
		RightsOfWay: {
			connectOrCreate: {
				where: { caseId: 'b1e1a1a0-0005-4000-8000-000000000005' },
				create: {}
			}
		}
	},
	{
		id: 'b1e1a1a0-0006-4000-8000-000000000006',
		reference: 'ROW-006',
		receivedOn: '2025-03-02T00:00:00.000Z',
		procedureId: PROCEDURE_ID.INQUIRY,
		stageId: STAGE_ID.ACCEPTED,
		act: 'Wildlife and Countryside Act 1981',
		description: 'Downgrade byway to bridleway',
		RightsOfWay: {
			connectOrCreate: {
				where: { caseId: 'b1e1a1a0-0006-4000-8000-000000000006' },
				create: {}
			}
		}
	},
	{
		id: 'b1e1a1a0-0007-4000-8000-000000000007',
		reference: 'ROW-007',
		receivedOn: '2025-01-03T00:00:00.000Z',
		procedureId: PROCEDURE_ID.HEARING,
		stageId: STAGE_ID.RECEIVED,
		act: 'Highways Act 1980',
		description: 'Right of way diversion for footpath 4',
		RightsOfWay: {
			connectOrCreate: {
				where: { caseId: 'b1e1a1a0-0007-4000-8000-000000000007' },
				create: {}
			}
		}
	},
	{
		id: 'b1e1a1a0-0008-4000-8000-000000000008',
		reference: 'ROW-008',
		receivedOn: '2025-02-03T00:00:00.000Z',
		procedureId: PROCEDURE_ID.INQUIRY,
		stageId: STAGE_ID.ACCEPTED,
		act: 'Wildlife and Countryside Act 1981',
		description: 'Upgrade bridleway to byway 3',
		RightsOfWay: {
			connectOrCreate: {
				where: { caseId: 'b1e1a1a0-0008-4000-8000-000000000008' },
				create: {}
			}
		}
	},
	{
		id: 'b1e1a1a0-0009-4000-8000-000000000009',
		reference: 'ROW-009',
		receivedOn: '2025-03-03T00:00:00.000Z',
		procedureId: PROCEDURE_ID.HEARING,
		stageId: STAGE_ID.RECEIVED,
		act: 'Highways Act 1980',
		description: 'Right of way creation for footpath 5',
		RightsOfWay: {
			connectOrCreate: {
				where: { caseId: 'b1e1a1a0-0009-4000-8000-000000000009' },
				create: {}
			}
		}
	},
	{
		id: 'b1e1a1a0-0010-4000-8000-000000000010',
		reference: 'ROW-010',
		receivedOn: '2025-01-04T00:00:00.000Z',
		procedureId: PROCEDURE_ID.INQUIRY,
		stageId: STAGE_ID.ACCEPTED,
		act: 'Wildlife and Countryside Act 1981',
		description: 'Downgrade byway to bridleway 2',
		RightsOfWay: {
			connectOrCreate: {
				where: { caseId: 'b1e1a1a0-0010-4000-8000-000000000010' },
				create: {}
			}
		}
	}
];

/**
 * @type {import('@pins/ops-5-poc-database/src/client').Prisma.CaseCreateInput[]}
 */
export const commonLandCases = [
	{
		id: 'c2e2b2b0-0001-4000-8000-000000000011',
		reference: 'CL-001',
		receivedOn: '2025-02-01T00:00:00.000Z',
		procedureId: PROCEDURE_ID.WRITTEN_REPS,
		stageId: STAGE_ID.RECEIVED,
		act: 'Commons Act 2006',
		description: 'Works on common land for fencing',
		CommonLand: {
			connectOrCreate: {
				where: { caseId: 'c2e2b2b0-0001-4000-8000-000000000011' },
				create: {
					commonLandNumber: 'CL123',
					landArea: 12.5,
					commonRightsExercised: true,
					proposedWorks: 'fencing',
					worksDurationTypeId: WORKS_DURATION_TYPE_ID.TEMPORARY,
					worksDuration: 30,
					worksDurationUnitId: WORKS_DURATION_UNIT_ID.DAYS
				}
			}
		}
	},
	{
		id: 'c2e2b2b0-0002-4000-8000-000000000012',
		reference: 'CL-002',
		receivedOn: '2025-02-02T00:00:00.000Z',
		procedureId: PROCEDURE_ID.HEARING,
		stageId: STAGE_ID.ACCEPTED,
		act: 'Commons Act 2006',
		description: 'Works on common land for building',
		CommonLand: {
			connectOrCreate: {
				where: { caseId: 'c2e2b2b0-0002-4000-8000-000000000012' },
				create: {
					commonLandNumber: 'CL124',
					landArea: 8.2,
					commonRightsExercised: false,
					proposedWorks: 'building',
					worksDurationTypeId: WORKS_DURATION_TYPE_ID.PERMANENT,
					worksDuration: 12,
					worksDurationUnitId: WORKS_DURATION_UNIT_ID.MONTHS
				}
			}
		}
	},
	{
		id: 'c2e2b2b0-0003-4000-8000-000000000013',
		reference: 'CL-003',
		receivedOn: '2025-02-03T00:00:00.000Z',
		procedureId: PROCEDURE_ID.WRITTEN_REPS,
		stageId: STAGE_ID.RECEIVED,
		act: 'Commons Act 2006',
		description: 'Works on common land for grazing',
		CommonLand: {
			connectOrCreate: {
				where: { caseId: 'c2e2b2b0-0003-4000-8000-000000000013' },
				create: {
					commonLandNumber: 'CL125',
					landArea: 15.0,
					commonRightsExercised: true,
					proposedWorks: 'grazing',
					worksDurationTypeId: WORKS_DURATION_TYPE_ID.TEMPORARY,
					worksDuration: 60,
					worksDurationUnitId: WORKS_DURATION_UNIT_ID.DAYS
				}
			}
		}
	},
	{
		id: 'c2e2b2b0-0004-4000-8000-000000000014',
		reference: 'CL-004',
		receivedOn: '2025-02-04T00:00:00.000Z',
		procedureId: PROCEDURE_ID.HEARING,
		stageId: STAGE_ID.ACCEPTED,
		act: 'Commons Act 2006',
		description: 'Works on common land for planting',
		CommonLand: {
			connectOrCreate: {
				where: { caseId: 'c2e2b2b0-0004-4000-8000-000000000014' },
				create: {
					commonLandNumber: 'CL126',
					landArea: 10.0,
					commonRightsExercised: false,
					proposedWorks: 'planting',
					worksDurationTypeId: WORKS_DURATION_TYPE_ID.PERMANENT,
					worksDuration: 24,
					worksDurationUnitId: WORKS_DURATION_UNIT_ID.MONTHS
				}
			}
		}
	},
	{
		id: 'c2e2b2b0-0005-4000-8000-000000000015',
		reference: 'CL-005',
		receivedOn: '2025-02-05T00:00:00.000Z',
		procedureId: PROCEDURE_ID.WRITTEN_REPS,
		stageId: STAGE_ID.RECEIVED,
		act: 'Commons Act 2006',
		description: 'Works on common land for drainage',
		CommonLand: {
			connectOrCreate: {
				where: { caseId: 'c2e2b2b0-0005-4000-8000-000000000015' },
				create: {
					commonLandNumber: 'CL127',
					landArea: 20.0,
					commonRightsExercised: true,
					proposedWorks: 'drainage',
					worksDurationTypeId: WORKS_DURATION_TYPE_ID.TEMPORARY,
					worksDuration: 90,
					worksDurationUnitId: WORKS_DURATION_UNIT_ID.DAYS
				}
			}
		}
	},
	{
		id: 'c2e2b2b0-0006-4000-8000-000000000016',
		reference: 'CL-006',
		receivedOn: '2025-02-06T00:00:00.000Z',
		procedureId: PROCEDURE_ID.HEARING,
		stageId: STAGE_ID.ACCEPTED,
		act: 'Commons Act 2006',
		description: 'Works on common land for access',
		CommonLand: {
			connectOrCreate: {
				where: { caseId: 'c2e2b2b0-0006-4000-8000-000000000016' },
				create: {
					commonLandNumber: 'CL128',
					landArea: 5.0,
					commonRightsExercised: false,
					proposedWorks: 'access',
					worksDurationTypeId: WORKS_DURATION_TYPE_ID.PERMANENT,
					worksDuration: 12,
					worksDurationUnitId: WORKS_DURATION_UNIT_ID.MONTHS
				}
			}
		}
	},
	{
		id: 'c2e2b2b0-0007-4000-8000-000000000017',
		reference: 'CL-007',
		receivedOn: '2025-02-07T00:00:00.000Z',
		procedureId: PROCEDURE_ID.WRITTEN_REPS,
		stageId: STAGE_ID.RECEIVED,
		act: 'Commons Act 2006',
		description: 'Works on common land for conservation',
		CommonLand: {
			connectOrCreate: {
				where: { caseId: 'c2e2b2b0-0007-4000-8000-000000000017' },
				create: {
					commonLandNumber: 'CL129',
					landArea: 18.0,
					commonRightsExercised: true,
					proposedWorks: 'conservation',
					worksDurationTypeId: WORKS_DURATION_TYPE_ID.TEMPORARY,
					worksDuration: 180,
					worksDurationUnitId: WORKS_DURATION_UNIT_ID.DAYS
				}
			}
		}
	},
	{
		id: 'c2e2b2b0-0008-4000-8000-000000000018',
		reference: 'CL-008',
		receivedOn: '2025-02-08T00:00:00.000Z',
		procedureId: PROCEDURE_ID.HEARING,
		stageId: STAGE_ID.ACCEPTED,
		act: 'Commons Act 2006',
		description: 'Works on common land for restoration',
		CommonLand: {
			connectOrCreate: {
				where: { caseId: 'c2e2b2b0-0008-4000-8000-000000000018' },
				create: {
					commonLandNumber: 'CL130',
					landArea: 22.0,
					commonRightsExercised: false,
					proposedWorks: 'restoration',
					worksDurationTypeId: WORKS_DURATION_TYPE_ID.PERMANENT,
					worksDuration: 36,
					worksDurationUnitId: WORKS_DURATION_UNIT_ID.MONTHS
				}
			}
		}
	},
	{
		id: 'c2e2b2b0-0009-4000-8000-000000000019',
		reference: 'CL-009',
		receivedOn: '2025-02-09T00:00:00.000Z',
		procedureId: PROCEDURE_ID.WRITTEN_REPS,
		stageId: STAGE_ID.RECEIVED,
		act: 'Commons Act 2006',
		description: 'Works on common land for improvement',
		CommonLand: {
			connectOrCreate: {
				where: { caseId: 'c2e2b2b0-0009-4000-8000-000000000019' },
				create: {
					commonLandNumber: 'CL131',
					landArea: 14.0,
					commonRightsExercised: true,
					proposedWorks: 'improvement',
					worksDurationTypeId: WORKS_DURATION_TYPE_ID.TEMPORARY,
					worksDuration: 120,
					worksDurationUnitId: WORKS_DURATION_UNIT_ID.DAYS
				}
			}
		}
	},
	{
		id: 'c2e2b2b0-0010-4000-8000-000000000020',
		reference: 'CL-010',
		receivedOn: '2025-02-10T00:00:00.000Z',
		procedureId: PROCEDURE_ID.HEARING,
		stageId: STAGE_ID.ACCEPTED,
		act: 'Commons Act 2006',
		description: 'Works on common land for maintenance',
		CommonLand: {
			connectOrCreate: {
				where: { caseId: 'c2e2b2b0-0010-4000-8000-000000000020' },
				create: {
					commonLandNumber: 'CL132',
					landArea: 9.0,
					commonRightsExercised: false,
					proposedWorks: 'maintenance',
					worksDurationTypeId: WORKS_DURATION_TYPE_ID.PERMANENT,
					worksDuration: 24,
					worksDurationUnitId: WORKS_DURATION_UNIT_ID.MONTHS
				}
			}
		}
	}
];

/**
 * @type {import('@pins/ops-5-poc-database/src/client').Prisma.CaseCreateInput[]}
 */
export const coastalAccessCases = [
	{
		id: 'd3e3c3c0-0001-4000-8000-000000000021',
		reference: 'CA-001',
		receivedOn: '2025-03-01T00:00:00.000Z',
		procedureId: PROCEDURE_ID.INQUIRY,
		stageId: STAGE_ID.RECEIVED,
		act: 'Marine and Coastal Access Act 2009',
		description: 'Establish new coastal path',
		CoastalAccess: {
			connectOrCreate: {
				where: { caseId: 'd3e3c3c0-0001-4000-8000-000000000021' },
				create: {}
			}
		}
	},
	{
		id: 'd3e3c3c0-0002-4000-8000-000000000022',
		reference: 'CA-002',
		receivedOn: '2025-03-02T00:00:00.000Z',
		procedureId: PROCEDURE_ID.HEARING,
		stageId: STAGE_ID.ACCEPTED,
		act: 'Marine and Coastal Access Act 2009',
		description: 'Realign coastal path',
		CoastalAccess: {
			connectOrCreate: {
				where: { caseId: 'd3e3c3c0-0002-4000-8000-000000000022' },
				create: {}
			}
		}
	},
	{
		id: 'd3e3c3c0-0003-4000-8000-000000000023',
		reference: 'CA-003',
		receivedOn: '2025-03-03T00:00:00.000Z',
		procedureId: PROCEDURE_ID.INQUIRY,
		stageId: STAGE_ID.RECEIVED,
		act: 'Marine and Coastal Access Act 2009',
		description: 'Establish new coastal path section 2',
		CoastalAccess: {
			connectOrCreate: {
				where: { caseId: 'd3e3c3c0-0003-4000-8000-000000000023' },
				create: {}
			}
		}
	},
	{
		id: 'd3e3c3c0-0004-4000-8000-000000000024',
		reference: 'CA-004',
		receivedOn: '2025-03-04T00:00:00.000Z',
		procedureId: PROCEDURE_ID.HEARING,
		stageId: STAGE_ID.ACCEPTED,
		act: 'Marine and Coastal Access Act 2009',
		description: 'Realign coastal path section 2',
		CoastalAccess: {
			connectOrCreate: {
				where: { caseId: 'd3e3c3c0-0004-4000-8000-000000000024' },
				create: {}
			}
		}
	},
	{
		id: 'd3e3c3c0-0005-4000-8000-000000000025',
		reference: 'CA-005',
		receivedOn: '2025-03-05T00:00:00.000Z',
		procedureId: PROCEDURE_ID.INQUIRY,
		stageId: STAGE_ID.RECEIVED,
		act: 'Marine and Coastal Access Act 2009',
		description: 'Establish new coastal path section 3',
		CoastalAccess: {
			connectOrCreate: {
				where: { caseId: 'd3e3c3c0-0005-4000-8000-000000000025' },
				create: {}
			}
		}
	},
	{
		id: 'd3e3c3c0-0006-4000-8000-000000000026',
		reference: 'CA-006',
		receivedOn: '2025-03-06T00:00:00.000Z',
		procedureId: PROCEDURE_ID.HEARING,
		stageId: STAGE_ID.ACCEPTED,
		act: 'Marine and Coastal Access Act 2009',
		description: 'Realign coastal path section 3',
		CoastalAccess: {
			connectOrCreate: {
				where: { caseId: 'd3e3c3c0-0006-4000-8000-000000000026' },
				create: {}
			}
		}
	},
	{
		id: 'd3e3c3c0-0007-4000-8000-000000000027',
		reference: 'CA-007',
		receivedOn: '2025-03-07T00:00:00.000Z',
		procedureId: PROCEDURE_ID.INQUIRY,
		stageId: STAGE_ID.RECEIVED,
		act: 'Marine and Coastal Access Act 2009',
		description: 'Establish new coastal path section 4',
		CoastalAccess: {
			connectOrCreate: {
				where: { caseId: 'd3e3c3c0-0007-4000-8000-000000000027' },
				create: {}
			}
		}
	},
	{
		id: 'd3e3c3c0-0008-4000-8000-000000000028',
		reference: 'CA-008',
		receivedOn: '2025-03-08T00:00:00.000Z',
		procedureId: PROCEDURE_ID.HEARING,
		stageId: STAGE_ID.ACCEPTED,
		act: 'Marine and Coastal Access Act 2009',
		description: 'Realign coastal path section 4',
		CoastalAccess: {
			connectOrCreate: {
				where: { caseId: 'd3e3c3c0-0008-4000-8000-000000000028' },
				create: {}
			}
		}
	},
	{
		id: 'd3e3c3c0-0009-4000-8000-000000000029',
		reference: 'CA-009',
		receivedOn: '2025-03-09T00:00:00.000Z',
		procedureId: PROCEDURE_ID.INQUIRY,
		stageId: STAGE_ID.RECEIVED,
		act: 'Marine and Coastal Access Act 2009',
		description: 'Establish new coastal path section 5',
		CoastalAccess: {
			connectOrCreate: {
				where: { caseId: 'd3e3c3c0-0009-4000-8000-000000000029' },
				create: {}
			}
		}
	},
	{
		id: 'd3e3c3c0-0010-4000-8000-000000000030',
		reference: 'CA-010',
		receivedOn: '2025-03-10T00:00:00.000Z',
		procedureId: PROCEDURE_ID.HEARING,
		stageId: STAGE_ID.ACCEPTED,
		act: 'Marine and Coastal Access Act 2009',
		description: 'Realign coastal path section 5',
		CoastalAccess: {
			connectOrCreate: {
				where: { caseId: 'd3e3c3c0-0010-4000-8000-000000000030' },
				create: {}
			}
		}
	}
];

/**
 * Upsert an array of cases
 * @param {import('@pins/ops-5-poc-database/src/client').PrismaClient} dbClient
 * @param {import('@pins/ops-5-poc-database/src/client').Prisma.CaseCreateInput[]} cases
 */
async function upsertCases(dbClient, cases) {
	for (const caseData of cases) {
		await dbClient.case.upsert({
			where: { id: caseData.id },
			update: caseData,
			create: caseData
		});
	}
}

/**
 * @param {import('@pins/ops-5-poc-database/src/client').PrismaClient} dbClient
 */
export async function seedDev(dbClient) {
	await upsertCases(dbClient, rightOfWayCases);
	await upsertCases(dbClient, commonLandCases);
	await upsertCases(dbClient, coastalAccessCases);

	console.log('dev seed complete');
}
