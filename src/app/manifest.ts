import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Conpec Dogs',
        short_name: 'Conpec Dogs',
        description: 'Uma rede sociAU',
        start_url: '/',
        display: 'standalone', // Faz abrir como um app nativo, sem a barra de URL
        background_color: '#ffffff',
        theme_color: '#000000',
        icons: [
            {
                src: '/icons/icon-192x192.png',
                sizes: '192x192',
                type: 'image/png',
            }
        ],
    };
}