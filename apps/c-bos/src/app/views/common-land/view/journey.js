import { Section } from '@planning-inspectorate/dynamic-forms/src/section.js';
import { Journey } from '@planning-inspectorate/dynamic-forms/src/journey/journey.js';

export const JOURNEY_ID = 'common-land-case-details';

/**
 * @param {{[questionType: string]: import('@planning-inspectorate/dynamic-forms/src/questions/question.js').Question}} questions
 * @param {import('@planning-inspectorate/dynamic-forms/src/journey/journey-response.js').JourneyResponse} response
 * @param {import('express').Request} req
 * @returns {Journey}
 */
export function createJourney(questions, response, req) {
	if (!req.params.id) {
		throw new Error(`not a valid request for the ${JOURNEY_ID} journey (no id param)`);
	}
	if (!req.baseUrl?.includes(req.params.id)) {
		throw new Error(`not a valid request for the ${JOURNEY_ID} journey (invalid baseUrl)`);
	}

	return new Journey({
		journeyId: JOURNEY_ID,
		sections: [
			new Section('Overview', 'overview')
				.addQuestion(questions.reference)
				.addQuestion(questions.commonLandNumber)
				.addQuestion(questions.landArea)
				.addQuestion(questions.procedureId)
				.addQuestion(questions.stageId)
				.addQuestion(questions.receivedOn)
				.addQuestion(questions.act)
				.addQuestion(questions.description),
			new Section('Details', 'details')
				.addQuestion(questions.commonRightsExercised)
				.addQuestion(questions.proposedWorks)
				.addQuestion(questions.worksDurationType)
				.addQuestion(questions.worksDuration)
				.addQuestion(questions.worksDurationUnit)
		],
		taskListUrl: '',
		journeyTemplate: 'views/layouts/forms-question.njk',
		listingPageViewPath: 'views/layouts/case-view.njk',
		journeyTitle: 'Case details',
		returnToListing: true,
		makeBaseUrl: () => req.baseUrl,
		response
	});
}
