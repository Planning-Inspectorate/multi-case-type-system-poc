import RequiredValidator from '@planning-inspectorate/dynamic-forms/src/validator/required-validator.js';
import StringValidator from '@planning-inspectorate/dynamic-forms/src/validator/string-validator.js';
import { COMPONENT_TYPES } from '@planning-inspectorate/dynamic-forms';
import { referenceDataToRadioOptions } from '@pins/ops-5-poc-lib/util/questions.js';
import { PROCEDURE, STAGE } from '@pins/ops-5-poc-database/src/seed/reference.js';

/** @type {Record<string, import('@planning-inspectorate/dynamic-forms/src/questions/question-props.js').QuestionProps>} */
export const caseQuestionProps = {
	reference: {
		type: COMPONENT_TYPES.SINGLE_LINE_INPUT,
		title: 'Case Reference',
		question: 'not editable',
		fieldName: 'reference',
		url: '',
		validators: [],
		editable: false
	},
	description: {
		type: COMPONENT_TYPES.TEXT_ENTRY,
		title: 'Description',
		question: 'Describe the coastal access case',
		fieldName: 'description',
		url: 'description',
		validators: [
			new RequiredValidator(),
			new StringValidator({
				maxLength: {
					maxLength: 1000,
					maxLengthMessage: 'Description must be less than 1000 characters'
				}
			})
		]
	},
	act: {
		type: COMPONENT_TYPES.SINGLE_LINE_INPUT,
		title: 'Act',
		question: 'Which act applies?',
		fieldName: 'act',
		url: 'act',
		validators: []
	},
	procedureId: {
		type: COMPONENT_TYPES.RADIO,
		title: 'Procedure',
		question: 'What is the procedure?',
		fieldName: 'procedureId',
		url: 'procedure',
		validators: [new RequiredValidator()],
		options: referenceDataToRadioOptions(PROCEDURE)
	},
	stageId: {
		type: COMPONENT_TYPES.RADIO,
		title: 'Stage',
		question: 'What is the stage?',
		fieldName: 'stageId',
		url: 'stage',
		validators: [new RequiredValidator()],
		options: referenceDataToRadioOptions(STAGE)
	},
	receivedOn: {
		type: COMPONENT_TYPES.DATE,
		title: 'Received On',
		question: 'When was the case received?',
		fieldName: 'receivedOn',
		url: 'received-on',
		validators: [new RequiredValidator()]
	}
};
