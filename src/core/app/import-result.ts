import type { Stream } from '$core';
import type { ErrorObject } from 'ajv';

export type ParseImportResult =
	| { status: 'blocking'; message: string }
	| { status: 'loadable'; data: Stream.Data; fixable: ErrorObject[] };
