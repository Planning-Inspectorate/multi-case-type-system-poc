import type { CaseViewModel } from '#util/case/case-view-model';

export interface CommonLandCaseViewModel extends CaseViewModel {
	commonLandNumber?: string | null;
	/** area in hectares */
	landArea?: string | number | null;
	commonRightsExercised?: boolean | null;
	/** csv of proposed works, e.g. "fencing,building,trenches" */
	proposedWorks?: string | null;
	worksDurationTypeId?: string | null;
	worksDuration?: string | number | null;
	worksDurationUnitId?: string | null;
}

export type CommonLandCaseViewModelFields = keyof CommonLandCaseViewModel;
