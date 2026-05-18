/// <reference lib="webworker" />

import { defaultCache } from "@serwist/next/worker";
import type { PrecacheEntry, SerwistGlobalConfig, RuntimeCaching } from "serwist";
import { Serwist } from "serwist";

declare global {
    interface ServiceWorkerGlobalScope extends SerwistGlobalConfig {
        __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
    }
}

declare const self: ServiceWorkerGlobalScope;

// --- AQUI ESTÃO AS SUAS REGRAS DE CACHE ---
const customCaching: RuntimeCaching[] = [
    // Regra 1: Cache First para as imagens (Cachorros do ImgBB, Picsum, etc)
    {
        matcher: ({ request }) => request.destination === "image",
        handler: "CacheFirst",
        options: {
            cacheName: "dogs-imagens-cache",
            expiration: {
                maxEntries: 150, // Salva até 150 fotos no celular do usuário
                maxAgeSeconds: 30 * 24 * 60 * 60, // Expira após 30 dias
                purgeOnQuotaError: true, // Se o celular estiver sem espaço, apaga o cache
            },
        },
    },
    // os arquivos estáticos (CSS, JS) e as navegações do App Router normalmente.
    ...defaultCache,
] as RuntimeCaching[];

const serwist = new Serwist({
    precacheEntries: self.__SW_MANIFEST,
    skipWaiting: true,
    clientsClaim: true,
    navigationPreload: true,
    runtimeCaching: customCaching, // Adicionamos a constante que criamos aqui!
    fallbacks: {
        entries: [
            {
                url: "/~offline", // Rota para pagina sem internet
                matcher({request}) {
                    return request.destination === "document"
                },
            },
        ],
    },
});

serwist.addEventListeners();