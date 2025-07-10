/**
 * @type {Readonly<{TEMPORARY: string, PERMANENT: string, MIXED: string}>}
 */
export const WORKS_DURATION_TYPE_ID = Object.freeze({
	TEMPORARY: 'temporary',
	PERMANENT: 'permanent',
	MIXED: 'mixed'
});

/**
 * @type {import('@prisma/client').Prisma.WorksDurationTypeCreateInput[]}
 */
export const WORKS_DURATION_TYPE = [
	{
		id: WORKS_DURATION_TYPE_ID.TEMPORARY,
		displayName: 'Temporary'
	},
	{
		id: WORKS_DURATION_TYPE_ID.PERMANENT,
		displayName: 'Permanent'
	},
	{
		id: WORKS_DURATION_TYPE_ID.MIXED,
		displayName: 'Mixed'
	}
];

/**
 * @type {Readonly<{DAYS: string, MONTHS: string, YEARS: string}>}
 */
export const WORKS_DURATION_UNIT_ID = Object.freeze({
	DAYS: 'days',
	MONTHS: 'months',
	YEARS: 'years'
});

/**
 * @type {import('@prisma/client').Prisma.WorksDurationUnitCreateInput[]}
 */
export const WORKS_DURATION_UNIT = [
	{
		id: WORKS_DURATION_UNIT_ID.DAYS,
		displayName: 'Days'
	},
	{
		id: WORKS_DURATION_UNIT_ID.MONTHS,
		displayName: 'Months'
	},
	{
		id: WORKS_DURATION_UNIT_ID.YEARS,
		displayName: 'Years'
	}
];

/**
 * @type {Readonly<{HEARING: string, INQUIRY: string, WRITTEN_REPS: string}>}
 */
export const PROCEDURE_ID = Object.freeze({
	HEARING: 'hearing',
	INQUIRY: 'inquiry',
	WRITTEN_REPS: 'written-reps'
});

/**
 * @type {import('@prisma/client').Prisma.ProcedureCreateInput[]}
 */
export const PROCEDURE = [
	{
		id: PROCEDURE_ID.HEARING,
		displayName: 'Hearing'
	},
	{
		id: PROCEDURE_ID.INQUIRY,
		displayName: 'Inquiry'
	},
	{
		id: PROCEDURE_ID.WRITTEN_REPS,
		displayName: 'Written Representations'
	}
];

/**
 * @type {Readonly<{RECEIVED: string, ACCEPTED: string, DECISION: string}>}
 */
export const STAGE_ID = Object.freeze({
	RECEIVED: 'received',
	ACCEPTED: 'accepted',
	DECISION: 'decision'
});

/**
 * @type {import('@prisma/client').Prisma.StageCreateInput[]}
 */
export const STAGE = [
	{
		id: STAGE_ID.RECEIVED,
		displayName: 'Received'
	},
	{
		id: STAGE_ID.ACCEPTED,
		displayName: 'Accepted'
	},
	{
		id: STAGE_ID.DECISION,
		displayName: 'Decision'
	}
];
