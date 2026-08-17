# Renommages successifs — ce que sed ne couvre pas

> **Deux étapes.** D'abord Uber's Clap → Cadance, puis Cadance → **Cadence**
> (avec un e), l'orthographe définitive. Ce fichier conserve l'ancienne
> graphie là où elle décrit l'historique : la corriger rendrait le récit
> incompréhensible.

## Étape 2 — Cadance → Cadence

Fait automatiquement :

- packages workspace `@cadance/*` → `@cadence/*` (5 `package.json`, 104
  imports, `pnpm-lock.yaml` régénéré) ;
- `packages/shared/src/brand.ts` : `BRAND_NAME = 'Cadence'` ;
- nom affiché, documentation, `app.json` (`name`, permission contacts),
  producteur des PDF, User-Agent Nominatim ;
- clés de stockage local mobile : `cadence.db`, `cadence.accessToken`,
  `cadence.refreshToken`, `cadence.reactQuery` — sans migration, le
  développeur se reconnecte, rien de plus.

Vérifié : `pnpm typecheck` et `pnpm build` verts sur les 5 packages,
`pnpm verify` vert côté web, rendu contrôlé au navigateur (0 occurrence de
l'ancienne graphie dans la page).

**Volontairement NON renommé** — voir le tableau ci-dessous, dont les
entrées restent valables en remplaçant Cadance par Cadence :

| Élément | Valeur | Pourquoi |
|---|---|---|
| `ios.bundleIdentifier` | `app.cadance.ios` | Une fiche App Store existe (`ascAppId` 6794410771 dans `eas.json`). Changer le bundle id après un premier build crée une **nouvelle app** côté Apple, et les testeurs TestFlight ne suivent pas. À trancher avant la première soumission, pas après. |
| Conteneurs et base NAS | `cadance-db`, `cadance-api`, `cadance-net`, user/db `cadance` | Renommer casse les volumes Postgres existants sur le NAS. Sans enjeu de marque (invisible des utilisateurs) : à faire lors d'une migration planifiée. |
| `cadance.micdev.fr` | sous-domaine de l'API | Câblé dans `eas.json` et servi par NPM. À migrer en même temps que le DNS et le host, pas avant. |

---

## Étape 1 — Uber's Clap → Cadance (historique)

> Phase 0 du SETUP_PLAN.md. Le renommage textuel est fait (nom affiché,
> docs, packages `@ubersclap/*` → `@cadence/*`, clés de stockage local).
> Ce fichier liste ce qui reste volontairement inchangé et pourquoi.

## Fait automatiquement

- « Uber's Clap » / « Ubers Clap » → « Cadance » dans tous les fichiers (docs, code, `app.json` `name`, permission contacts).
- Packages workspace : `@ubersclap/shared|mobile|api` → `@cadence/*` (+ `pnpm-lock` régénéré, typecheck vert).
- `packages/shared/src/brand.ts` créé : `BRAND_NAME = 'Cadance'`, exporté par l'index.
- Clés locales : SecureStore `cadance.accessToken` / `cadance.refreshToken`, SQLite `cadance.db` — sans migration, l'utilisateur de dev se reconnecte, rien de plus.
- ADR-016 (00_CANON.md) et BACKLOG mis à jour : le nom est tranché.

## À décider / faire à la main — bloquant avant tout build de store

| Élément | Valeur actuelle | Pourquoi sed ne suffit pas |
|---|---|---|
| `ios.bundleIdentifier` | `dev.ubersclap.app` | Identifiant App Store. S'il existe déjà un build EAS/TestFlight, en changer crée une **nouvelle app** côté Apple. À changer en `dev.cadance.app` (ou autre domaine possédé) AVANT la première soumission — après, c'est définitif. |
| `android.package` | `dev.ubersclap.app` | Même logique côté Play Store : immuable après publication. |
| `slug` Expo | `ubersclap` | Identifie le projet sur les serveurs Expo/EAS. Le changer casse le lien avec les builds existants (`eas.json` présent). À changer en connaissance de cause. |
| `scheme` | `ubersclap` | Deep links `ubersclap://`. Changement sans risque tant qu'aucun lien n'est publié. |
| Domaines | `api.ubersclap.com`, `contact@ubersclap.dev` | Mentionnés dans 00_CANON, API.md, `.env.example`, `osm.provider.ts` (User-Agent Nominatim). À migrer quand le domaine Cadance est acheté — vérifier d'abord sa **disponibilité** (DESIGN_CONTEXT.md §15). |
| Base de données | `ubersclap` (user/db/containers docker-compose) | Renommer casse les volumes Postgres locaux de chaque dev. Sans enjeu de marque : à faire à l'occasion, pas en urgence. |
| Assets | `apps/mobile/assets/icon.png`, splash, adaptive icons | Le logo actuel peut contenir l'ancien nom en pixels — à vérifier visuellement et à refaire avec l'identité Cadance. Un PNG ne se sed pas. |
| Métadonnées stores | — | Nom affiché, description, captures : à créer directement sous Cadance, rien d'existant à migrer. |
| Dossier du repo / remote git | `~/Developer/ubersclap`, nom GitHub | Cosmétique, à renommer quand pratique. |

## Références internes conservées

- `design-tokens.ts` : mention « projet Superdesign "ubersclap" » — nom historique du projet de design, exact en tant que référence.
- `PROJECT_STRUCTURE.md` / `CODING_GUIDELINES.md` : exemples `uber-clap-*` d'une ancienne structure multi-repos, obsolètes de toute façon (le monorepo fait foi).
- Mentions d'Uber (la plateforme) dans BUSINESS, COMPETITIVE_ANALYSIS, etc. : il s'agit du concurrent, pas de la marque du produit.
