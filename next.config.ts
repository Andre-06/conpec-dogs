import type { NextConfig } from "next";

const imgbbKey = process.env.NEXT_PUBLIC_IMGBB_KEY;

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'picsum.photos',
                port: '',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'i.ibb.co',
                port: '',
                pathname: '/**',
            },
        ],
    },

    async rewrites() {
        return [
            {
                source: '/api/upload-image',
                destination: `https://api.imgbb.com/1/upload?key=${imgbbKey}`
            }
        ]
    }
};

export default nextConfig;
