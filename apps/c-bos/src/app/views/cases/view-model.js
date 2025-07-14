import { caseToListViewModel } from '#util/case/case-view-model.js';
import { CASE_NAMES, CASE_BASE_ROUTE } from '#util/consts.js';

/**
 * Maps a raw case from the database to a list view model with type, link, and tagColour.
 * Throws if the case is not one of the expected types.
 * @param {any} c
 * @returns {import('./view-model').CaseListViewModel}
 */
export function mapCaseToListViewModel(c) {
	let type = '';
	let link = '';
	let tagColour = '';
	if (c.CoastalAccess) {
		type = CASE_NAMES.COASTAL_ACCESS;
		link = `${CASE_BASE_ROUTE.COASTAL_ACCESS}/${c.id}`;
		tagColour = 'blue';
	} else if (c.CommonLand) {
		type = CASE_NAMES.COMMON_LAND;
		link = `${CASE_BASE_ROUTE.COMMON_LAND}/${c.id}`;
		tagColour = 'green';
	} else if (c.RightsOfWay) {
		type = CASE_NAMES.RIGHTS_OF_WAY;
		link = `${CASE_BASE_ROUTE.RIGHTS_OF_WAY}/${c.id}`;
		tagColour = 'yellow';
	} else {
		throw new Error(`Unexpected case type for case id ${c.id}`);
	}
	return {
		...caseToListViewModel(c),
		type,
		link,
		tagColour
	};
}
