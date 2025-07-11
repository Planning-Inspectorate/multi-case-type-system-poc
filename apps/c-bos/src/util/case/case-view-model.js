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
