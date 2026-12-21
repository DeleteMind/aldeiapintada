declare module 'cloudflare:workers' {
	export const env: {
		EMAIL: {
			send(message: {
				from: { name: string; email: string };
				to: string;
				subject: string;
				html: string;
			}): Promise<{ messageId: string }>;
		};
	};
}
