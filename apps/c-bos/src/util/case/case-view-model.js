import { booleanToYesNoValue } from '@planning-inspectorate/dynamic-forms/src/components/boolean/question.js';
import { formatDateForDisplay } from '@planning-inspectorate/dynamic-forms/src/lib/date-utils.js';

// List of Case fields to map to the view model with specific mappings
/**
 *
 * @type {import('./case-view-model.js').CaseViewModelFields[]}
 */
const UNMAPPED_VIEW_MODEL_FIELDS = [
	'reference',
	'createdAt',
	'updatedAt',
	'receivedOn',
	'procedureId',
	'stageId',
	'act',
	'description'
];

/**
 * @param {import('@pins/ops-5-poc-database/src/client/index.js').Case} caseData
 * @returns {import('./case-view-model.js').CaseViewModel}
 */
export function caseToViewModel(caseData) {
	if (!caseData || typeof caseData !== 'object') {
		throw new Error('Invalid case data provided');
	}
	/** @type {import('./case-view-model.js').CaseViewModel} */
	const viewModel = {};

	for (const field of UNMAPPED_VIEW_MODEL_FIELDS) {
		let value = caseData[field];
		if (typeof value === 'boolean') {
			value = booleanToYesNoValue(value);
		}
		viewModel[field] = value;
	}
	return viewModel;
}

/**
 *
 * @param {import('@pins/ops-5-poc-database/src/client/index.js').Case} caseData
 * @returns {import('./case-view-model.js').CaseViewModel}
 */
export function caseToListViewModel(caseData) {
	return {
		...caseData,
		createdAt: caseData.createdAt && formatDateForDisplay(caseData.createdAt),
		updatedAt: caseData.updatedAt && formatDateForDisplay(caseData.updatedAt),
		receivedOn: caseData.receivedOn && formatDateForDisplay(caseData.receivedOn)
	};
}

/**
 * Answers/edits are received in 'view-model' form, and are mapped here to the appropriate database input.
 *
 * @param {import('./case-view-model.js').CaseViewModel} edits - edited fields only
 * @returns {import('@pins/ops-5-poc-database/src/client').Prisma.CaseUpdateInput}
 */
export function caseEditsToDatabaseUpdates(edits) {
	/** @type {import('@pins/ops-5-poc-database/src/client').Prisma.CaseUpdateInput} */
	const caseUpdateInput = {};
	// map all the regular fields to the update input
	for (const field of UNMAPPED_VIEW_MODEL_FIELDS) {
		if (Object.hasOwn(edits, field)) {
			caseUpdateInput[field] = edits[field];
		}
	}
	// don't support updating these fields
	delete caseUpdateInput.reference;
	delete caseUpdateInput.updatedAt;

	return caseUpdateInput;
}
