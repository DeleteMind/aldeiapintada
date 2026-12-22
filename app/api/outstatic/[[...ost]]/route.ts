import { OutstaticApi } from 'outstatic';

const { fetch } = globalThis;

// Workers send no User-Agent, and GitHub's API rejects requests without one, which breaks the login.
globalThis.fetch = (input, init) => {
	const headers = new Headers(init?.headers ?? (input as Request).headers);
	if (!headers.has('User-Agent')) headers.set('User-Agent', 'aldeiapintada');
	return fetch(input, { ...init, headers });
};

export const GET = OutstaticApi.GET;

export const POST = OutstaticApi.POST;
