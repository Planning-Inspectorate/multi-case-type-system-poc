import { BaseConfig } from '@pins/ops-5-poc-lib/app/config-types';

interface Config extends BaseConfig {
	auth: {
		authority: string;
		clientId: string;
		clientSecret: string;
		disabled: boolean;
		groups: {
			// group ID for accessing the application
			applicationAccess: string;
		};
		redirectUri: string;
		signoutUrl: string;
	};
}
