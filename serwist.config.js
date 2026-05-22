// @ts-check
import { spawnSync } from "node:child_process";
import { serwist } from "@serwist/next/config";

// Hash para gerenciar o cache das páginas
const revision = spawnSync("git", ["rev-parse", "HEAD"], { encoding: "utf-8" }).stdout ?? crypto.randomUUID();

export default serwist({
    swSrc: "src/app/sw.ts", // Caminho do seu código do Service Worker
    swDest: "public/sw.js",  // Destino do arquivo compilado final
    // Força o cacheamento de outras rotas
    additionalPrecacheEntries: [{ url: "/~offline", revision }],
});
