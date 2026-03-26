import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	images: {
		qualities: [75, 100],
		remotePatterns: [
			{
				protocol: "https",
				hostname: "upload.wikimedia.org",
			},
			{
				protocol: "https",
				hostname: "res.cloudinary.com",
			},
			{
				protocol: "https",
				hostname: "deifkwefumgah.cloudfront.net",
			},
		],
	},
	allowedDevOrigins: [
		"f9ce-2a00-a041-e562-b200-50a9-da8a-b7ae-4f8b.ngrok-free.app",
	],
};

export default nextConfig;
