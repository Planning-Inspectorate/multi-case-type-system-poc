import { booleanToYesNoValue } from '@planning-inspectorate/dynamic-forms/src/components/boolean/question.js';
import { caseToViewModel } from '#util/case/case-view-model.js';

// List of CommonLandCase fields to map to the view model
/**
 * @type {import('../view-model.js').CommonLandCaseViewModelFields[]}
 */
const UNMAPPED_VIEW_MODEL_FIELDS = [
	'commonLandNumber',
	'landArea',
	'commonRightsExercised',
	'proposedWorks',
	'worksDurationTypeId',
	'worksDuration',
	'worksDurationUnitId'
];

/**
 * @param {import('@pins/ops-5-poc-database/src/client').CommonLandCase} caseData
 */
export function commonLandViewModel(caseData) {
	const viewModel = caseToViewModel(caseData);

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
 * Answers/edits are received in 'view-model' form, and are mapped here to the appropriate database input.
 *
 * @param {import('../view-model.js').CommonLandCaseViewModel} edits - edited fields only
 * @returns {import('@pins/ops-5-poc-database/src/client').Prisma.CommonLandCaseUpdateWithoutCaseInput}
 */
export function commonLandEditsToDatabaseUpdates(edits) {
	/** @type {import('@pins/ops-5-poc-database/src/client').Prisma.CommonLandCaseUpdateWithoutCaseInput} */
	const updateInput = {};
	// map all the regular fields to the update input
	for (const field of UNMAPPED_VIEW_MODEL_FIELDS) {
		if (Object.hasOwn(edits, field)) {
			updateInput[field] = edits[field];
		}
	}
	if (edits.worksDuration && typeof edits.worksDuration === 'string') {
		updateInput.worksDuration = parseInt(edits.worksDuration);
	}

	return updateInput;
}
