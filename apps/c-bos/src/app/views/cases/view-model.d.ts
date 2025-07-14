import type { CaseViewModel } from '#util/case/case-view-model';

export interface CaseListViewModel extends CaseViewModel {
	type: 'Coastal Access' | 'Common Land' | 'Rights of Way';
	link: string;
	tagColour: string;
}

export function mapCaseToListViewModel(c: any): CaseListViewModel;
