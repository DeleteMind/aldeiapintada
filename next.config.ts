import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	agentRules: false,
	experimental: { agentUpgrade: false },
	outputFileTracingIncludes: {
		'/arquivo': ['./outstatic/content/**/*'],
		'/arquivo/[slug]': ['./outstatic/content/**/*'],
		'/pintura-mural': ['./outstatic/content/**/*'],
		'/pintura-mural/[slug]': ['./outstatic/content/**/*'],
		'/programacao': ['./outstatic/content/**/*'],
		'/programacao/[slug]': ['./outstatic/content/**/*'],
	},
};

export default nextConfig;
