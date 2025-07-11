import RequiredValidator from '@planning-inspectorate/dynamic-forms/src/validator/required-validator.js';
import StringValidator from '@planning-inspectorate/dynamic-forms/src/validator/string-validator.js';
import NumericValidator from '@planning-inspectorate/dynamic-forms/src/validator/numeric-validator.js';
import { COMPONENT_TYPES } from '@planning-inspectorate/dynamic-forms';
import { referenceDataToRadioOptions } from '@pins/ops-5-poc-lib/util/questions.js';
import { WORKS_DURATION_TYPE, WORKS_DURATION_UNIT } from '@pins/ops-5-poc-database/src/seed/reference.js';
import { createQuestions } from '@planning-inspectorate/dynamic-forms/src/questions/create-questions.js';
import { questionClasses } from '@planning-inspectorate/dynamic-forms/src/questions/questions.js';
import { caseQuestionProps } from '#util/case/case-questions.js';

/**
 * @returns {{[p: string]: *}}
 */
export function getQuestions() {
	return createQuestions(questionProps, questionClasses, {});
}

/** @type {Record<string, import('@planning-inspectorate/dynamic-forms/src/questions/question-props.js').QuestionProps>} */
const questionProps = {
	...caseQuestionProps,
	commonLandNumber: {
		type: COMPONENT_TYPES.SINGLE_LINE_INPUT,
		title: 'Common Land Number',
		question: 'What is the common land number?',
		fieldName: 'commonLandNumber',
		url: 'common-land-number',
		validators: [new RequiredValidator()]
	},
	landArea: {
		type: COMPONENT_TYPES.NUMBER,
		title: 'Land Area (hectares)',
		question: 'What is the area of the land (in hectares)?',
		fieldName: 'landArea',
		url: 'land-area',
		validators: [new NumericValidator({ min: 0 })]
	},
	commonRightsExercised: {
		type: COMPONENT_TYPES.BOOLEAN,
		title: 'Common Rights Exercised',
		question: 'Are common rights exercised?',
		fieldName: 'commonRightsExercised',
		url: 'common-rights-exercised',
		validators: []
	},
	proposedWorks: {
		type: COMPONENT_TYPES.TEXT_ENTRY,
		title: 'Proposed Works',
		question: 'List the proposed works (comma separated)',
		fieldName: 'proposedWorks',
		url: 'proposed-works',
		validators: [new StringValidator({ maxLength: { maxLength: 500, message: 'Too long' } })]
	},
	worksDurationType: {
		type: COMPONENT_TYPES.RADIO,
		title: 'Works Duration Type',
		question: 'What is the type of works duration?',
		fieldName: 'worksDurationTypeId',
		url: 'works-duration-type',
		validators: [new RequiredValidator()],
		options: referenceDataToRadioOptions(WORKS_DURATION_TYPE)
	},
	worksDuration: {
		type: COMPONENT_TYPES.NUMBER,
		title: 'Works Duration',
		question: 'What is the duration of the works?',
		fieldName: 'worksDuration',
		url: 'works-duration',
		validators: [new NumericValidator({ min: 0 })]
	},
	worksDurationUnit: {
		type: COMPONENT_TYPES.RADIO,
		title: 'Works Duration Unit',
		question: 'What is the unit for works duration?',
		fieldName: 'worksDurationUnitId',
		url: 'works-duration-unit',
		validators: [new RequiredValidator()],
		options: referenceDataToRadioOptions(WORKS_DURATION_UNIT)
	}
};
