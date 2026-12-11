import type { Schema as JSONSchema } from '@sjsf/form';

import { cloneDeep } from 'lodash';

import type { Data } from './types.js';

import { Schema } from './schema.js';

//

type Entity = keyof typeof Schema.$defs;

export function getEntitySchema(entity: Entity): JSONSchema {
	const schema = cloneDeep({ ...Schema }) as unknown as JSONSchema & { $ref?: string };
	schema.$ref = `#/$defs/${entity}`;
	return schema;
}

//

export function createTestSample(): Data {
	return {
		workflow: { name: 'Test', steps: [] },
		organizations: [{ slug: 'd1', name: 'Dept' }],
		roles: [],
		dpp: {
			enabled: false,
			gtin: '',
			lotInputKey: '',
			lotDefault: '',
			serialInputKey: '',
			serialStrategy: '',
			productName: '',
			productDescription: '',
			ownerName: ''
		}
	};
}
