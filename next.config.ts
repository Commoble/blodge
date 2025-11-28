import type { NextConfig } from "next";
import createMDX from '@next/mdx';

const nextConfig = {
	// support mdx files as pages
	pageExtensions: [
		'md',
		'mdx',
		'ts',
		'tsx',
		'js',
		'jsx',
	],
};

const withMDX = createMDX({
	options: {
		rehypePlugins: [
			'rehype-highlight',
		],
	}
});

export default withMDX(nextConfig);
