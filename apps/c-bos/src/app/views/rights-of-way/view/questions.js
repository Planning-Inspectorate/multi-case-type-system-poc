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
	...caseQuestionProps
};
