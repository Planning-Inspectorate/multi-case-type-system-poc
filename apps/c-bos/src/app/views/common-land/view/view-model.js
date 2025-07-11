import { booleanToYesNoValue } from '@planning-inspectorate/dynamic-forms/src/components/boolean/question.js';
import { caseToViewModel } from '#util/case/case-view-model.js';

// List of CommonLandCase fields to map to the view model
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
