import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'picsum.photos', // Exemplo: coloque o domínio do link aqui
                port: '',
                pathname: '/**', // Permite todas as pastas dentro do domínio
            },
        ],
    },
}

export default nextConfig;
