// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
/*
 * L'alias vers la source ne vaut QUE pour le serveur de dev : le build de
 * production fonctionne déjà avec `dist` (vérifié) et on ne change pas ce
 * qui marche. `process.argv` porte la sous-commande Astro en cours.
 */
const enDev = process.argv.includes('dev');

export default defineConfig({
  // Port de référence des consignes (CLAUDE.md racine : http://localhost:4321).
  server: { port: 4321 },

  vite: {
    /*
     * `@cadance/shared` est compilé en CommonJS (packages/shared/dist,
     * `tsc` sans `"type": "module"`). Le build de production le convertit
     * sans broncher, mais le serveur de dev le sert tel quel à un
     * navigateur qui attend de l'ESM : `exports is not defined`, page en
     * erreur 500.
     *
     * `optimizeDeps.include` ne suffit pas : le paquet est un LIEN de
     * workspace (node_modules/@cadance/shared → ../../packages/shared),
     * et Vite exclut les paquets liés de son pré-bundling pour préserver
     * le rechargement à chaud.
     *
     * On pointe donc le paquet vers sa SOURCE TypeScript, comme le fait
     * déjà Metro pour l'app mobile (voir la condition `react-native` dans
     * packages/shared/package.json). Vite compile ce TypeScript en ESM à
     * la volée, et le rechargement à chaud fonctionne sur le package
     * partagé. Rien à changer dans packages/shared, qui appartient à
     * l'app mobile et à l'API ; le build de production continue d'utiliser
     * `dist` via la condition `default`.
     */
    resolve: enDev
      ? {
          alias: {
            '@cadance/shared': new URL('../../packages/shared/src/index.ts', import.meta.url)
              .pathname,
          },
        }
      : {},
  },
});
