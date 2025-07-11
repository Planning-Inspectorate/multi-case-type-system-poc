import { caseToViewModel } from '#util/case/case-view-model.js';

/**
 * @param {import('@pins/ops-5-poc-database/src/client').CommonLandCase} caseData
 */
export function coastalAccessToViewModel(caseData) {
	/** @type {Record<string, any>} */
	const viewModel = caseToViewModel(caseData);

	// todo: case specific fields

	return viewModel;
}
