export interface CaseViewModel {
	reference: string;
	createdAt: Date | string;
	updatedAt: Date | string;
	receivedOn: Date | string;
	procedureId?: string | null;
	stageId?: string | null;
	act?: string | null;
	description?: string | null;
}

export type CaseViewModelFields = keyof CaseViewModel;
