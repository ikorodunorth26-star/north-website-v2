import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	experimental: {
		agentUpgrade: "security",
	},
	images: {
		formats: ["image/avif", "image/webp"],
		remotePatterns: [
			{
				protocol: "https",
				hostname: "res.cloudinary.com",
				pathname: "/**",
			},
		],
	},
	poweredByHeader: false,
};

export default nextConfig;
