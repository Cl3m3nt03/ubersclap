/**
 * Le nom de marque, côté web.
 *
 * L'orthographe retenue est **Cadence** (avec un e), pas « Cadance ».
 *
 * Pourquoi une constante locale plutôt que `BRAND_NAME` de
 * `@cadance/shared` : le package partagé appartient à l'app mobile et à
 * l'API, sur lesquelles un autre développeur travaille en parallèle. Le
 * modifier ici créerait un conflit sur son périmètre. Cette constante
 * porte donc l'orthographe pour la landing seule, en attendant que le
 * renommage soit fait en amont.
 *
 * QUAND `packages/shared` SERA RENOMMÉ : supprimer ce fichier et
 * réimporter `BRAND_NAME` depuis le package partagé. Les six points
 * d'usage (Navbar, Footer, Layout, styleguide) redeviennent alors des
 * imports directs, et le garde-fou `check-hardcoded-values.mjs` retrouve
 * sa source unique.
 */
export const BRAND_NAME = 'Cadence';
