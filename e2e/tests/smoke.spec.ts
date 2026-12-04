// Parcours @smoke : court et représentatif, joué sur chaque PR qui touche l'interface et sur main.
// Ajouter une page publique à PAGES ; les parcours propres à une fonctionnalité vont dans leur fichier
// (`f05-lieux.spec.ts`…), sans étiquette @smoke sauf s'ils protègent le chemin principal.
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Dette d'accessibilité connue, actée par Mylène le 2026-12-04 : contraste de .text-encre-600 et liens
// de texte sans soulignement (hover:text-lapis-600). À corriger, puis retirer cette liste.
const DETTE_AXE = ['color-contrast', 'link-in-text-block'];

const PAGES = [
  { id: 'accueil', path: '/' },
  { id: 'connexion', path: '/connexion' },
  { id: 'inscription', path: '/inscription' },
];

for (const { id, path } of PAGES) {
  test(`@smoke ${id} : répond, ne déborde pas, sans violation axe`, async ({ page }) => {
    const reponse = await page.goto(path);
    expect(reponse?.status()).toBeLessThan(400);

    const debordement = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(debordement, 'défilement horizontal').toBeLessThanOrEqual(0);

    const resultat = await new AxeBuilder({ page }).exclude('.sf-toolbar').disableRules(DETTE_AXE).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(resultat.violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
  });
}
