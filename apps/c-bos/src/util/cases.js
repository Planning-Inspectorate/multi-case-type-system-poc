import { formatDateForDisplay } from '@planning-inspectorate/dynamic-forms/src/lib/date-utils.js';

/**
 *
 * @param {import('@pins/ops-3-poc-database/src/client').Case} caseData
 * @returns {*}
 */
export function caseToViewModel(caseData) {
	return {
		...caseData,
		receivedOn: caseData.receivedOn ? formatDateForDisplay(caseData.receivedOn) : null
	};
}
