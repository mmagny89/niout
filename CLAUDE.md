# Niout

Jeu de gestion / aventure au navigateur, Égypte antique du Nouvel Empire.

## Où lire le reste

`CLAUDE.md` porte la stack, les commandes et l'architecture. Le détail — plus
de huit cents lignes de règles et de pièges déjà payés — vit à côté, pour qu'un
agent qui démarre lise d'abord ce dont il a besoin :

| Document | Ce qu'il porte | Quand l'ouvrir |
|---|---|---|
| [`docs/regles-du-jeu.md`](docs/regles-du-jeu.md) | Les invariants du jeu et leur raison d'être : ressources, carte, commerce, population, chefs, dieux, missions, énigmes | Avant de toucher à `src/Game/` ou `src/Entity/` |
| [`docs/interface.md`](docs/interface.md) | Les écrans : les deux coques, la barre de jeu, les fenêtres, la carte isométrique, la ville vue d'en haut | Avant de toucher à `templates/` ou `assets/controllers/` |
| [`docs/plan-fenetres.md`](docs/plan-fenetres.md) | Le chantier « tout en fenêtres » : décisions, phases, journal et pièges | Avant de toucher à la fenêtre, à la carte ou à `src/Fenetre/` |
| [`docs/plan-pnj-autonomes.md`](docs/plan-pnj-autonomes.md) | Le chantier « PNJ qui vivent leur vie » : intention, garde-fous, ce qu'on reprend de `simulation`, lots et questions ouvertes (cadrage, rien de codé) | Avant de toucher à `Rivaux`, `CataloguePartenaires`, `Bandits` ou aux candidats |
| [`docs/plan-pnj-palier-a.md`](docs/plan-pnj-palier-a.md) | Palier A des PNJ : la conjoncture des partenaires commerciaux, ses bornes, ses lots (cadrage, rien de codé) | Avant de toucher à `PartenaireCommercial`, `Commerce` ou `AvantageDeNegoce` |
| [`docs/plan-pnj-palier-b.md`](docs/plan-pnj-palier-b.md) · [`docs/plan-pnj-palier-c.md`](docs/plan-pnj-palier-c.md) | Palier B (personnes qui ont un but : rival, chefs voyageurs, bandes, cour) et palier C (cités qui se gouvernent seules) ; cadrage, rien de codé | Avant de toucher à `Rivaux`, `DepartsNaturels`, `GenerateurDeCandidat` ou `Bandits` |
| [`docs/plan-pnj-ville-vivante.md`](docs/plan-pnj-ville-vivante.md) | Le panneau visuel de la ville habitée : figures, fiche jour par jour, rejeu de la quinzaine (cadrage, rien de codé) | Avant de toucher à `VueDeLaVille`, `EmplacementsDeLaVille`, `Maisonnees` ou à la trace d'une quinzaine |
| [`docs/prompts-images-ville.md`](docs/prompts-images-ville.md) | Les prompts des images de la ville et leur cahier des charges | Avant de regénérer ou d'ajouter une image de ville |
| [`docs/plan-de-bataille.md`](docs/plan-de-bataille.md) | La feuille de route et les décisions actées | Pour savoir ce qui est fait et ce qui vient |
| [`docs/phases-livrees.md`](docs/phases-livrees.md) | Le journal des phases : intention, lots, pièges payés | Pour comprendre **pourquoi** une décision a été prise |
| [`.claude/rules/stack-conventions.md`](.claude/rules/stack-conventions.md) | L'infrastructure Docker — **fait autorité** | Avant de toucher à `compose*.yml`, `docker/` ou aux `.env` |

**Chaque règle de ces documents porte sa raison d'être** : une décision de
conception, une contrainte historique, ou un défaut réel déjà payé. Les
supprimer sans lire la raison, c'est repayer.

## Stack

Symfony 8.1 (pack `webapp` : Twig, AssetMapper, Stimulus, Turbo) · Tailwind CSS 4.3
via `symfonycasts/tailwind-bundle` · PostgreSQL 18 · FrankenPHP (mode worker) sous Docker.

**Pas de React, pas d'API headless** : tout le rendu est serveur (Twig). L'interactivité
passe par Turbo et Stimulus, jamais par du JS applicatif fait main.

## Où vit le code

Le code applicatif est dans `app/`, **jamais à la racine** — la racine ne porte que
l'infrastructure Docker. Toutes les commandes PHP/Symfony se lancent donc dans le
conteneur, dont le `WORKDIR` est `/app`.

## Commandes

Le stack se lance sans `-f` : `COMPOSE_FILE` dans le `.env` racine chaîne déjà
`compose.yml:compose.dev.yml`.

- Démarrer : `docker compose up -d --wait`
- Console Symfony : `docker compose exec php php bin/console <cmd>`
- Tests : `docker compose exec php php bin/phpunit`
- Rebuild des styles Tailwind : `docker compose exec php php bin/console tailwind:build`
  (ajouter `--watch` pendant le développement)
- Migrations : `docker compose exec php php bin/console doctrine:migrations:migrate`
- Compte privilégié — administration (`/admin/comptes`) **et** mode d'essai :
  `docker compose exec php php bin/console app:users:admin <email>`
  (`--retirer` pour le reprendre). Un seul rôle pour les deux : ils désignaient
  la même poignée de comptes.
- Mot de passe d'un compte : `docker compose exec php php bin/console app:users:password <email>`
  (saisie masquée ; `--generer` pour en engendrer un et l'afficher une fois)
- Métriques Caddy : `docker compose exec php curl -s http://127.0.0.1:2020/metrics`
- Emails de développement : <http://localhost:8025> (Mailpit). **Rien ne sort de
  la machine** : le service retient tout ce que l'application envoie.
  Essai du transport :
  `docker compose exec php php bin/console mailer:test vous@example.com`

Portes qualité — les quatre doivent passer avant un merge (mêmes commandes qu'en CI) :

- Style : `docker compose exec php vendor/bin/php-cs-fixer fix` (`--dry-run --diff` pour vérifier)
- Analyse statique : `docker compose exec php vendor/bin/phpstan analyse` — **niveau 8, zéro erreur attendue**
- Audit des dépendances : `docker compose exec php composer audit`
- Tests : `docker compose exec php php bin/phpunit`

Niveaux de contrôle (`.claude/rules/tests.md`) : sur une branche, seulement le concerné
(`make test-only`… ici `docker compose exec php php bin/phpunit <chemin>`, et `make test-ui-cible`
pour Playwright) ; **fusion dans `develop`/`main` par `make merger BRANCHE=…`** (contrôle complet : les
quatre portes, `ci-local.sh`, tous les parcours Playwright), jamais un `git merge` nu ; push léger
(`make controle-leger`). Playwright vit dans `e2e/` (`make test-ui`, aucun Node sur le poste). La CI
ne rejoue que `statique`, `tests` et `@smoke`. Dette connue du smoke : `DETTE_AXE` dans
`e2e/tests/smoke.spec.ts` (contraste, liens sans soulignement).

Cinquième porte, hors CI car elle ne dépend pas du code applicatif — le dépôt
étant public, elle vérifie ce qu'un tiers y lit : `.claude/scripts/check-gouvernance.sh`
(licence, `SECURITY.md`, `CHANGELOG.md`, badges, étiquettes de version, absence
de secret dans l'historique). À rejouer avant d'étiqueter une version.

**Tout changement visible par qui joue ajoute une ligne sous « Non publié »
dans [`CHANGELOG.md`](CHANGELOG.md)**, au moment du commit et non après coup :
un journal reconstitué depuis `git log` dit ce que le code a fait, pas ce que
la partie a gagné. Le *pourquoi* d'une phase reste dans `docs/phases-livrees.md`.

**Un changement de CSS ou de JS qui ne se voit pas au navigateur** : chercher
d'abord `app/public/assets/`. Ce dossier est le **résultat compilé** d'un
`asset-map:compile` — utile en production, poison en développement : Caddy y
sert les fichiers statiques directement et **court-circuite Symfony**, donc
AssetMapper et le bundle Tailwind. Tant qu'il existe, on regarde le build du
jour où il a été produit, sans le moindre message d'erreur. Il est ignoré par
git, se supprime sans risque (`rm -rf app/public/assets`) et se régénère au
déploiement. Défaut réel, payé : une refonte d'ergonomie entière — coque plein
écran, empilement de la barre, deux contrôleurs Stimulus neufs — est restée
invisible, et les symptômes ressemblaient à s'y méprendre à des erreurs de CSS.

**Un changement de géométrie qui s'écrase en silence** : une classe Tailwind nouvelle
(`aspect-[…]`, une valeur arbitraire) n'existe qu'après `tailwind:build`. La vue de la ville
dépendait d'`aspect-[1376/768]` : sans recompilation, le conteneur tombait à une hauteur
nulle et tous les sprites s'écrasaient sur une ligne. Ce dont la mise en page dépend
**essentiellement** — rapport d'un visuel, contexte d'empilement — se pose donc **en ligne**.

Les images : `sources-sprites/` (ignoré par git, JPEG de plusieurs Mo) alimente
`outils/decouper-batiments.py`, `outils/decouper-icones.py` et
`outils/preparer-plans-de-ville.py` (Pillow seul), qui écrivent sous
`app/assets/images/`. `Game/AncragesDesSprites.php` est **généré** : ne pas l'éditer.

Trois prérequis faciles à oublier — les deux premiers dus à des artefacts vivant dans `app/var/`, ignoré par git :

- PHPStan a besoin du container compilé : lancer `cache:warmup` avant l'analyse si le cache est vide.
- Les tests fonctionnels ont besoin de la CSS compilée : lancer `tailwind:build` d'abord.
  Sans elle, AssetMapper cherche `tailwindcss` comme un fichier réel, `base.html.twig` lève
  une exception, et **tout test qui rend une page échoue** — sans que le message ne mentionne
  Tailwind de façon évidente.
- **Après une migration, migrer aussi la base de test** : `docker compose exec php php bin/console doctrine:migrations:migrate --no-interaction --env=test`. Sans cela, tout test qui persiste l'entité touchée échoue sur « column … does not exist ».

Le site répond sur `https://localhost` (certificat auto-signé Caddy en dev).

**Contrôler un écran au navigateur** : l'extension Claude in Chrome ouvre `http://localhost` (le navigateur
intégré à l'application refuse le certificat auto-signé). Un défaut de mise en page — défilement horizontal,
infobulle recouverte, glyphe qui déborde — ne se voit pas aux tests : se mesure au navigateur
(`scrollWidth` contre `clientWidth`, boîtes des éléments).

## Conventions

Standards de code : voir skills `symfony-coding-standards`, `phpstan-analysis`,
`phpunit-testing-standards`, `functional-e2e-testing`, `web-security-checklist`,
`web-accessibility-a11y`, `git-commit-conventions`. Ne pas dupliquer leurs règles ici.

Écarts et précisions propres à ce projet :
- Messages de commit et documentation **en français**.
- **Nommage** : noms de classes en anglais quand un terme clair existe (`User`,
  `GameSave`, `City`) ; propriétés, méthodes et commentaires en français
  (`$joueur`, `marquerOuverte()`). Le vocabulaire de l'univers reste tel quel,
  jamais traduit ni anglicisé — Medjaÿ, Akhèt, quinzaine, Niout.
- L'interface de jeu est en français ; le vocabulaire égyptien du game design
  (Medjaÿ, Akhèt, Perèt, Chémou, quinzaine, Niout) est normatif — ne pas le traduire
  ni l'inventer, il vient des documents de conception.

## Infrastructure — règle qui prime

`.claude/rules/stack-conventions.md` **fait autorité** sur toute question
d'arborescence, de nommage (services, volumes, réseaux), de ports et de `.env`.
Le lire avant de toucher à `compose*.yml`, `docker/` ou aux `.env`.

Points à ne pas redécouvrir :
- Trois niveaux de `.env` distincts. Le `.env` racine est lu **par Docker Compose seul** ;
  `app/.env` est lu par Symfony. Une variable appartient à un seul niveau.
- **Jamais de secret réel dans un fichier committé.** Sont committés — et le restent
  sans valeur sensible : `.env` (racine, valeurs de dev), les deux `.dist` (valeurs
  vides), `app/.env*`. Les vrais secrets vont **exclusivement** dans
  `.env.staging.local` / `.env.prod.local`, ignorés par git et par Docker.
- `app/.env.dev` ne porte **aucun** `APP_SECRET` : la recette Flex en génère un par
  défaut, ce qui l'envoie dans l'historique d'un dépôt public (incident réel du
  2026-08-27, valeur révoquée). Sur un clone frais, générer le sien :
  `docker compose exec php sh -c 'echo "APP_SECRET=$(openssl rand -hex 16)" >> .env.local'`.
  Vérifier ce point après tout `composer require` qui rejoue une recette Flex.
  Ajouter un mot de passe de production au `.env` racine l'enverrait dans l'historique.
  Staging et prod échouent au démarrage si un secret manque : c'est voulu, ne jamais
  « réparer » ça en donnant une valeur par défaut à un `${VAR:?}`.
- `DATABASE_URL` est injectée par `compose.yml`. Elle est volontairement commentée dans
  `app/.env` (par `neutralize-app-env`) — ne pas la réactiver : la valeur y serait
  masquée en conteneur et fausse hors conteneur.
- Après un `composer require` qui dépose une recette Flex, rejouer
  `docker compose exec php neutralize-app-env`.
- Ports fixes (80/443/5432), jamais déduits de l'hôte. Pour faire tourner un autre
  projet en parallèle, décaler les ports dans le `.env`.
- Le stack a été généré par `.claude/scripts/setup-symfony.sh`. Un défaut trouvé dans un
  fichier issu de `.claude/resources/` se corrige **dans la ressource**, pas seulement
  dans la copie du projet.

## Emails

`MAILER_DSN` et `MAILER_FROM` sont **injectées par `compose.yml`** et
volontairement commentées dans `app/.env` (règle de non-duplication) — ne pas
les y réactiver. En développement le DSN pointe sur Mailpit ; staging et
production portent le leur dans leur fichier de secrets, et refusent de démarrer
sans, ce qui est voulu.

Ce qui a été payé : la recette Flex dépose `MAILER_DSN=null://null`, un
transport qui **accepte chaque message et le jette** — pas d'erreur, pas de
journal, pas de trace. Les emails de vérification n'arrivaient donc nulle part,
en développement comme en production, sans le moindre signal. Un `MAILER_FROM`
en `@niout.example` complétait le tableau : `.example` est un domaine réservé
que rien ne délivre.

Les emails partent en **synchrone**, choix acté dans `messenger.yaml` : le stack
ne fait tourner aucun worker Messenger, et une file que personne ne consomme
donne le même silence. Le jour où un worker est ajouté, le commentaire de ce
fichier dit quoi rebasculer.

Deux endroits déclarent aussi ces variables, et pour la même raison qu'un
`DATABASE_URL` : `app/.env.test` et `.github/workflows/qualite.yml`, qui ne
passent pas par Compose. Sans elles, la compilation du conteneur échoue sur
« Environment variable not found », dans tous les jobs.

## Derrière le proxy — `SYMFONY_TRUSTED_PROXIES`

Staging et production tournent derrière un Traefik qui termine le TLS et
transmet en clair. Sans `SYMFONY_TRUSTED_PROXIES=private_ranges`, Symfony
ignore `X-Forwarded-Proto`, **se croit en HTTP** et fabrique toutes ses URL
absolues en `http://` sur un site en `https://`.

Défaut réel, payé : la connexion paraissait sans effet. Le formulaire est
soumis par Turbo ; la réponse redirigeait vers `http://…`, que Turbo tient pour
une autre origine et refuse d'afficher. La session était pourtant ouverte — on
était connecté, sur un écran de connexion inchangé, sans la moindre erreur.
Les liens de vérification d'email partaient du même mauvais pied.

`private_ranges` et non une adresse : le proxy est joint par le réseau Docker,
dont l'adresse change à chaque redémarrage. La variable est lue d'office par
Symfony — `framework.trusted_proxies` vaut `%env(default::SYMFONY_TRUSTED_PROXIES)%`
par défaut, aucun fichier de configuration à modifier. Elle est **vide en
développement**, où rien ne s'interpose : faire confiance à des en-têtes que
personne ne pose les rendrait falsifiables.

**Un conteneur `healthy` ne prouve rien de tout cela.** Le contrôle se fait de
l'extérieur, sur l'en-tête `Location` :
`curl -sI https://<domaine>/compte | grep -i location` — il doit dire `https`.

## Protection CSRF — stateless

Le projet utilise la protection CSRF **sans état** de Symfony (double-submit
cookie, voir `config/packages/csrf.yaml`). Le serveur ne rend pas un vrai jeton
mais son identifiant ; c'est un script du navigateur qui produit le jeton et
pose le cookie correspondant.

Conséquence sur **tout formulaire écrit à la main** : son champ caché doit
porter `data-controller="csrf-protection"`. Sans lui, Stimulus ne charge jamais
ce script et la soumission échoue sur « Invalid CSRF token ». Les formulaires
construits avec Symfony Form reçoivent l'attribut d'office.

Le client de test n'exécutant pas de JavaScript, **aucun test fonctionnel ne
peut reproduire cette panne** : elle ne se voit qu'en navigateur. La parade est
une assertion de structure sur la présence de l'attribut — voir
`ConnexionTest::testLeChampCsrfDeConnexionActiveLeScriptQuiPoseLeCookie()`.

Les identifiants de jeton absents de `stateless_token_ids` restent classiques et
fonctionnent sans JavaScript (par exemple `renvoyer-verification`).

## Où mettre le code du jeu

- `src/Entity/` — **état** d'une partie, persisté : `GameSave`, `Family`, `City`.
- `src/Game/` — **règles et contenu**, jamais persistés : `MissionCatalogue`,
  `DotationRoyale`, `LanceurDePartie`. Une valeur qui vient des documents de
  conception (coût, formule, seuil, texte de mission) va ici, pas en base.
- `src/Fenetre/` — ce que la carte ouvre **au-dessus d'elle** : l'ouverture validée
  d'une fenêtre (`OuvertureDeFenetre`), le détail d'une case, le rail, la vue de la
  ville, et `Panneau/` — **un fournisseur de données par bâtiment**, qui ne calcule
  que le panneau ouvert. Un gabarit de panneau qui gagne une variable la demande à
  *son* fournisseur, pas au contrôleur.

`Family` et `City` appartiennent à leur `GameSave` (cascade `remove`) ; toute
entité rattachée à une partie suit ce principe. **`Lignee` est l'exception** :
elle appartient au *joueur* et survit à ses parties, donc aucune cascade ne
l'emporte — elle se supprime explicitement, comme devra le faire toute entité
qui référence `User` directement.

Cette séquence de suppression n'a **qu'un seul exemplaire**,
`Security\SuppressionDeCompte` : la purge des comptes non vérifiés et l'écran
d'administration l'appellent tous deux. Une entité neuve qui référence `User`
s'y ajoute là, et les deux appelants en profitent — les laisser diverger donne
une purge qui marche et un écran qui échoue sur une contrainte, ou l'inverse.

Les constructeurs nommés (`GameSave::pourCampagne()`) sont préférés à un
constructeur public quand ils rendent un invariant impossible à violer.

Ce que ce code doit respecter — quelles ressources existent, ce qu'une case
peut porter, comment se compte la population, ce qu'un dieu change — est dans
[`docs/regles-du-jeu.md`](docs/regles-du-jeu.md).

## Les hiéroglyphes

Le jeu en affiche à trois endroits — la clé de lecture, l'alphabet des scribes,
les cartouches royaux — et deux règles priment sur tout le reste :

- **Ils sont vrais.** Vrai code de Gardiner, vrai glyphe Unicode, sens attesté.
  Un signe inventé trahirait l'objectif pédagogique du doc 10. Quand une
  lecture ne s'établit pas, on **n'affiche rien** plutôt qu'une approximation.
- **Un code et un dessin peuvent se contredire en silence** (défaut réel,
  payé : `N35`, une ondulation, affiché pour l'eau, qui en demande trois).
  Unicode nommant chaque caractère par son code de Gardiner,
  `CodesDeGardinerTest` confronte les deux pour tous les signes déclarés — la
  vérification est exacte et ne repose sur aucune table recopiée.

Tout glyphe affiché porte la classe `font-hieroglyphes` : aucun système
d'exploitation courant ne couvre le bloc égyptien, et la police est embarquée,
sous-ensemblée aux signes déclarés. **Après tout ajout de signe**, rejouer
`.claude/scripts/sous-ensembler-hieroglyphes.sh` — sans quoi il s'affiche en
carré vide, sans erreur ni avertissement.

Le détail des règles est dans
[`docs/regles-du-jeu.md`](docs/regles-du-jeu.md).

## Conception du jeu

Les 16 documents de game design (systèmes, économie, lore, direction artistique) vivent
sur Google Drive, dossier `Niout/`, numérotés `00` à `15`. Ils sont la source de vérité
fonctionnelle : ne pas réinventer une mécanique déjà spécifiée, s'y référer.

Les 18 planches de sprites sont dans le sous-dossier `Niout/Sprites/` du Drive — déjà
générées, à découper, pas à recréer.
