# Journal des versions

Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/).
Le projet suit le [versionnage sémantique](https://semver.org/lang/fr/) : tant
que la version majeure vaut `0`, l'interface de jeu et le schéma de base de
données peuvent changer sans préavis d'une version mineure à l'autre.

Ce journal dit **ce qui a changé pour qui joue**. Le *pourquoi* d'une décision
de conception — l'intention d'une phase, les arbitrages tranchés, les pièges
payés — vit dans [`docs/phases-livrees.md`](docs/phases-livrees.md), qui reste
la lecture de référence pour comprendre le code.

## [Non publié]

### Corrigé

- Accessibilité : les petites mentions en terre cuite sont plus foncées (contraste suffisant) et le lien « journal des versions » est souligné.

## [0.16.0] - 2026-11-16

### Ajouté

- **Les messages de la partie sont de petites cartes**, comme le récapitulatif de la quinzaine : un pictogramme, un titre, un détail (« Une maisonnée
  s'installe » / « 2 bras et 1 bouches de plus »). Le texte reste entier pour le lecteur d'écran.
- **Le moment de la journée teinte toute la ville, fond compris.** Le soir et l'aube ne dessinent plus un rectangle coloré sur le fond de la page.

- **Les messages de la partie se lisent mieux, et les liens ouvrent la bonne section.** Un message porte une icône et se range en deux temps (la
  première phrase en titre, la suite dessous) ; l'envoi d'un éclaireur dit où il va (« L'éclaireur part en reconnaissance vers la case (2, 1). »)
  et « au prochain cycle » plutôt que « dans 1 cycle ». Le décret de la barre ouvre la section Mission de la Résidence, « Il vous manque N bras »
  son Gouvernement, « N bâtiments sans chef » le premier bâtiment concerné, « Voir les chantiers » la liste des Bâtiments (`?section=…`).

- **La carte du territoire montre le travail.** Une case en extraction porte un ouvrier qui frappe la roche, des éclats à chaque coup ; un champ semé,
  son laboureur et des pousses qui ondulent ; une pêche, un pêcheur et des ondes. Un homme par gisement ou parcelle, trois au plus à l'image ; le nom de
  la case le dit aussi (« en extraction », « champs cultivés », « pêche en cours »). Immobile pour qui demande moins de mouvement.

- **Le rejeu de la quinzaine se commande par icônes, et se parcourt jour par jour.** Lecture, pause, jour précédent et suivant, vitesses et retour
  à maintenant sont des pictogrammes ; la vitesse « Rapide » est choisie d'office. Le curseur des jours ne revient plus au jour d'avant quand on le
  déplace une seconde fois. Dans la fenêtre, chaque jour de la frise marque ce qu'il porte (événement, conversation, fête), avec des flèches de jour en jour, et une infobulle au survol qui en donne le détail.

- **On reconnaît des visages d'une partie à l'autre.** Les marchands rivaux et les chefs partis que vous avez croisés entrent dans la mémoire de votre
  lignée — douze au plus, le plus ancien cède. Une nouvelle partie en sème un seul, pas avant dix quinzaines : un marchand payé revient avec un accord de
  mémoire, un chef parti peut se présenter à une annonce. Aucune rancune ne se transmet, et courtisans et chefs de bande ne survivent pas à leur partie.
- **Le caractère d'un rival se lit.** Un économe s'installe deux fois sur trois où le marché paie, un ambitieux où votre commerce est le plus vivant ; ceux qui
  n'ont pas de préférence se partagent les routes à parts égales.
- **Correctif** : la première partie d'un compte ne peut plus créer sa lignée deux fois dans la même requête.
- **Les requêtes du pharaon ont un courtisan.** Un titre — le vizir, le scribe royal, l'intendant du palais — porte chaque demande, sans nom propre. Il a une
  humeur : servi, il devient bienveillant et le présent qui revient monte jusqu'à 70 % de la valeur livrée ; refusé, ou laissé sans réponse, il s'impatiente et
  le présent descend jusqu'à 50 %. Rien d'autre ne change : une requête reste facultative, et son coût comme son rythme sont les mêmes. Chaque nouveau règne (ou
  nouvelle mission) amène un autre courtisan, et l'ancien s'efface.
- **Correctif** : deux convois pillés par la même bande dans une même quinzaine ne créent plus deux fois le même chef de bande.
- **Le risque de pillage a un visage, et une troisième réponse.** Le panneau de l'Entrepôt montre avant l'engagement le risque qu'un convoi de retour soit
  pillé, les chefs des bandes de la région (un nom par bande, déduit de la partie) et combien de vos convois chacun a inquiétés — leurs fiches sont aussi
  dans « Le monde ». Aux Medjaÿ et à la Caserne s'ajoute un droit de passage : des deben, au prix de deux butins par bande, contre 40 % de risque en moins
  pendant six quinzaines. Il réduit le risque sans l'éteindre, ne se cumule pas avec lui-même, et ne rien faire reste une décision.
- **Un chef qui part va quelque part.** Il rejoint une cité de votre monde (« Il rejoint Byblos »), figure dans « Le monde » avec sa chronique, et un
  Négociateur y rapproche la cité de votre famille (jusqu'à 10 points, pas davantage). Il peut revenir, au plus tôt douze quinzaines plus tard, parmi
  les candidats d'une annonce de son bâtiment : même prénom, même spécialité, huit points de compétence de mieux — une seule fois. Il part toujours
  de lui-même : aucune cité ne débauche vos chefs.
- **Les personnes ont une fiche.** La fenêtre « Le monde » liste les marchands que vous avez croisés : leur caractère, les accords passés avec vous, où ils sont
  (sur votre route, ou ailleurs jusqu'à quelle quinzaine), et leur chronique — que l'on peut isoler pour une seule personne. Ce qu'ils ont fait se lit
  toujours ; pourquoi, seulement avec une Auberge.
- **Un rival a un but, et il revient.** Le marchand rival choisit sa route : là où le marché paie et où votre commerce est le plus vivant, selon son
  caractère (un économe pèse le marché, un ambitieux le prestige). Avec une Auberge, vous lisez pourquoi. Il garde le même nom d'une visite à l'autre : un
  marchand que vous avez payé revient au plus tôt douze quinzaines plus tard, s'entend plus vite (un quart de rabais sur l'accord, jamais gratuit) et,
  une fois payé, rapproche la cité qu'il se disputait. L'enquête l'écarte trente quinzaines, pas pour toujours. Ses bornes ne bougent pas : 10 à 20 %,
  un seul à la fois, il se lasse seul.
- **Les marchés lointains ont une conjoncture.** Chaque cité commerçante a ses bonnes et ses mauvaises quinzaines — un fond qui varie
  doucement, la saison et la crue du fleuve sur les vivres, et parfois un événement de deux à six quinzaines (disette, bonne récolte,
  foire, besoin d'un ouvrage). Elle élargit ou rogne la fourchette d'une route, de −20 à +20 points, sous le plafond de 40 qui borne déjà
  la renommée et le Négociateur. Un convoi déjà parti n'en subit rien. 
- **L'étal dit pourquoi.** Chaque ligne d'une route montre la conjoncture du moment, en signe, en chiffre et en mots (« +12 — Disette — Byblos »).
  Vos propres caravanes comptent : une cité à qui vous avez beaucoup vendu en veut moins, puis oublie peu à peu ; et plus on y
  mène de convois à bon port, mieux elle vous connaît — une relation qui passe d'une partie à l'autre, jusqu'à 50 points d'acquis.
- **La fenêtre « Le monde ».** Une carte par cité atteignable (bouton « Le monde » sur la ville vue d'en haut) : sa relation, l'événement en
  cours et ses marchandises les plus marquées. Ce qu'on en sait se mérite : une route ouverte dit tout, un Négociateur à l'Entrepôt montre aussi la
  quinzaine suivante, l'Auberge (ou le Port, pour l'eau) fait entendre des rumeurs vieilles de deux quinzaines sur les routes fermées.
- **Les cités vous écrivent.** Une cité dont la route est ouverte peut offrir une marchandise à 110 % du cours ou en réclamer une à 140 %, pour 10 à
  30 unités, valable quatre quinzaines. Accepter la conclut et rapproche la cité ; décliner, ou ne rien répondre, ne coûte rien.
- **Le monde ne triche pas.** Le banc d'essai en console vérifie aussi que la conjoncture n'élargit jamais la marge d'un aller-retour entre deux cités.
- **« Au loin » dans le récapitulatif.** Quand un événement s'ouvre ou se termine chez une cité dont la route est ouverte, la quinzaine le dit.
- **On nomme ceux qui n'ont pas de prénom.** La fiche d'un chef ou d'un Medjaÿ sans prénom propose six prénoms égyptiens libres, ou un champ pour
  taper le sien (2 à 24 lettres, jamais un nom déjà porté dans la ville). Une seule fois : qui a un prénom ne se renomme pas. Les silhouettes
  représentatives (maisons, postes, enfants) n'ont pas d'identité à nommer.
- **Les enfants et les anciens se voient.** Dans le Quartier : au plus deux enfants (plus petits) et un ancien (une canne) par maison, qui jouent
  dans les ruelles ou sur la place, ou se reposent et vont au Temple. Les enfants ne causent pas. Cliquables, dits représentatifs.
- **« Sa quinzaine passée, jour par jour » se lit d'un regard.** Une carte par jour avec ses quatre moments — aube, matin, après-midi, soir —
  teintés par ce que fait la personne (travail, foyer, sortie, repos), le jour marquant en or, et un clic qui montre la ville ce jour-là.
- **Le film ne s'arrête plus.** Qui change de lieu à chaque moment marche sans pause : le trajet dure un moment entier, d'une mi-moment à l'autre.
  Seul qui reste plusieurs moments au même endroit est immobile.
- **Le moment de la journée se voit sur la ville.** Pendant le film, la ville se teinte (aube rosée, soir bleuté) et une pastille dit
  « L'aube », « Le matin », « L'après-midi » ou « Le soir » ; la barre de lecture l'écrit aussi.
- **Un chantier en cours se voit.** Sur la ville vue d'en haut, le lot d'un chantier (construction ou amélioration) porte un
  échafaudage qui tressaille et de la poussière qui monte ; **trois maçons** y travaillent, matin et après-midi, tous les jours
  qu'il dure — et dans le film de la quinzaine ils l'achèvent le jour dit, puis rentrent. Leur fiche dit ce qu'il reste à bâtir.
- **Passer la quinzaine amène à la ville.** Depuis le territoire ou depuis une fenêtre (un bâtiment, une case), « Quinzaine
  suivante » referme la fenêtre, passe sur la ville vue d'en haut et y joue le film : on voit la ville et ses habitants se
  promener. (Depuis un écran de bâtiment qui n'est pas une fenêtre, on reste où l'on est.)
- **La mission du pharaon ne se perd plus de vue.** Une pastille d'or est toujours en tête des pastilles de l'en-tête —
  « Mission 3/10 · 2/4 objectifs » — et s'y ajoute « requête : 2 q. » quand le pharaon réclame quelque chose, en rouge à une
  quinzaine de l'échéance. Un clic ouvre le décret : fil rouge, objectifs avec leurs jauges, requête et son délai.
- **Le récapitulatif de quinzaine se replie sur téléphone.** Il recouvrait presque toute la ville — et le film qui démarre derrière.
  Sous la largeur d'une tablette, seul son en-tête reste (« Une quinzaine passe », la date), avec un bouton « Détails » pour le
  déplier ; il se pose aussi **sous la barre de jeu** telle qu'elle est, au lieu de passer dessous quand elle tient sur deux rangées.
- **Passer la quinzaine joue son film.** Depuis la ville vue d'en haut, « Quinzaine suivante » lance tout seul le film de la quinzaine
  qui vient de passer, à vitesse normale (60 s). On peut le mettre en pause, l'accélérer ou revenir à maintenant comme avant. Rien
  ne se lance pour qui demande moins de mouvement, ni depuis la carte ou un onglet de bâtiment, ni en rechargeant la page.
- **Le chef des scribes remet le dossier en ordre.** Sous les indices d'une enquête en cours (deux au moins), il dit « J'ai relu le
  dossier : N choses notées, dans l'ordre où elles sont venues », les redonne **toutes**, dans l'ordre de la découverte, et
  demande « Qu'en penses-tu ? » **sans y répondre**. Tout ou rien : il ne choisit jamais ce qu'il rappelle, sinon le choix dirait
  quels indices comptent. Sans chef nommé ou sans assez d'indices, il se tait.
- **Un voyageur à l'Auberge, un prêtre au Temple.** Quand une devinette (ou l'oracle) de ce lieu est encore à jouer, une silhouette de
  passage se tient devant le bâtiment, avec une fiche qui invite (« Une devinette, étranger ? ») et mène au bâtiment. Elle s'en
  va quand tout est joué. **Elle ne dit rien de l'énigme** : ni énoncé, ni réponse. C'est du décor, sans nom, que ne rejoue pas la
  quinzaine passée.
- **Les aides ont une voix.** À la Maison des scribes, l'Oraculaire en poste **souffle** sous la devinette quelle réponse
  n'est pas la bonne (« Hori l'oraculaire souffle : ce n'est pas « … » ») ; la clé de lecture dit **qui a appris combien de
  signes** (le Déchiffreur, Thot) ; et l'explication d'une énigme est **dite par le chef des scribes**, mot pour mot. Rien de
  plus que ce que ces aides faisaient déjà : elles se taisent quand elles n'agissent pas, et ne donnent jamais la bonne réponse.
- **Les témoignages se disent.** Quand l'émissaire rapporte un témoignage, **le chef de la Maison des scribes** (sinon la
  famille) le répète l'après-midi du jour, **dans les mots du témoin**, et un autre lui répond — dans le film, en bulles ; au
  journal, en toutes lettres. Au dossier d'enquête, un témoignage se lit « Le paysan : « … » » ; un indice de terrain garde sa
  formule. **Rien n'est créé** : c'est le même indice, dit autrement, et sa nature (vrai, trompeur, à vérifier) reste cachée.
- **Les gens se parlent.** Quand deux silhouettes se croisent au même endroit, elles échangent quelques mots : **une
  bulle** au-dessus de chacune quand la lecture est arrêtée sur le moment (au curseur, ou en pause), et, si l'on coche
  « Lire les conversations », **la lecture s'arrête d'elle-même** le temps de les lire. Ce qui se dit est **un fait vrai**
  de la quinzaine — la fièvre, un chantier, un convoi en route, le marchand rival, un bras sans ouvrage, la saison, la
  fête — **ou une ambiance déclarée**, sans chiffre ni indice. Le même texte se lit dans la fenêtre « Les gens de la
  ville » (« Ce qu'on s'est dit »), dans la frise de chaque jour, et dans le journal de celui qui parle. Sous la largeur
  d'un téléphone, les bulles n'existent pas : le texte suffit.
- **Les journées ne sont plus « maison, travail ».** Dans une ville bâtie, le chef ou le travailleur fait parfois, l'après-midi,
  **une course au Marché** ; le scribe porte un rouleau au Temple ; la famille y passe en visite ; la ronde des Medjaÿ traverse
  la place ; les habitants non alités vont au Marché ; et, le soir, certains font un détour par l'Auberge. Le matin reste le poste.
  On ne va jamais où il n'y a rien : sans Marché, Temple ou Auberge, la journée reste ce qu'elle était. C'est de la mise en
  scène, dite routine : rien dans le jeu ne dit qu'on y va.
- **Le film de la quinzaine passée se joue.** Sur la ville vue d'en haut, une barre de lecture lance la quinzaine en
  animation : les gens quittent leur maison à l'aube, **marchent par les rues** jusqu'à leur poste, rentrent le soir, suivent
  la procession un jour de fête ; le Medjaÿ blessé se couche, le chef parti disparaît. Trois vitesses (normale : 4 s par jour ;
  rapide : la quinzaine en 30 s ; très rapide : 10 s), un curseur de jour, et « Suivre » pour mettre une silhouette en valeur.
  Cliquer une silhouette met la lecture en pause et ouvre sa fiche. Qui demande moins de mouvement ne voit ni barre ni
  animation : la frise de la fenêtre avance jour par jour.
- **On peut rejouer la quinzaine qui vient de passer, jour après jour.** La fenêtre « Les gens de la ville » porte une
  frise de ses 15 jours (5 pour les jours épagomènes), avec le jour de fête marqué, et quatre moments par jour — l'aube,
  le matin, l'après-midi, le soir. Choisir un jour **recompose la ville vue d'en haut** : les chefs à leur poste le
  matin, chez eux le soir, la procession un jour d'Opet, le Medjaÿ blessé couché, le convoi qui charge au Port. La
  fiche de chacun donne **son journal, jour par jour**. Tout est dit **reconstitué** : le jour où les choses se passent
  est une mise en scène, sans valeur de règle. Le jeu garde les trois dernières quinzaines pour cela, pas davantage.
- **La ville vue d'en haut est habitée.** Le chef de famille à la Résidence, chaque chef en poste à son bâtiment, les
  Medjaÿ à la Caserne (couchés au Quartier s'ils sont blessés), le marchand rival au Marché, quelques travailleurs à
  chaque poste, des bras sans poste au Marché, des maisons au Quartier dont les malades sont couchés, et une pastille
  « Aux champs ». Un bâtiment à l'arrêt n'a personne. Cliquer une silhouette ouvre sa fiche ; le bouton « Les gens de
  la ville » ouvre la liste de qui est où — la même chose en toutes lettres, pour le téléphone et les lecteurs d'écran.
  L'image est une reconstitution, et le dit : le jeu ne suit pas chaque habitant.
- **Chaque chef et chaque Medjaÿ porte désormais un prénom**, tiré une fois et gardé. Il se lit à l'annonce
  (on retient *quelqu'un*), sur la carte du chef, dans la Caserne et dans les messages — *« Hori, votre nouveau chef
  (négociateur), s'installe avec les siens »*. Deux gens d'une même ville ne partagent jamais un prénom (la filiation
  prend le relais quand le fonds est épuisé), et les Medjaÿ n'en reçoivent que d'hommes. Les chefs et les Medjaÿ des
  parties en cours en reçoivent un à la prochaine quinzaine.

### Sécurité

- **PHP 8.5.12** (correctifs de CVE-2026-109618 et CVE-2026-109619, exécution de code à distance) et FrankenPHP 1.13.2.
  Le déploiement reconstruit désormais l'image avec `--pull always` : sans cela, un correctif PHP publié entre deux
  déploiements n'arrivait jamais en production. Un contrôle hebdomadaire (`.github/workflows/php-correctif.yml`)
  signale un PHP en retard sur le dernier correctif de sa branche.

## [0.15.0] - 2026-10-08

**Chaque bâtiment est revu, et la main-d'œuvre change de règle.** Les fenêtres disent chaque chose une
seule fois — en tuiles, en jauges et en pastilles plutôt qu'en phrases — et tous les bâtiments ont été
repris un à un : Résidence, Quartier, Grenier, Entrepôt, Marché, routes, Atelier et Forge, Temple, Maison
des scribes, Auberge, onglet Direction. Surtout, **un bâtiment réclame désormais ses travailleurs, chef
ou non** : sans personne il ne fonctionne pas, et un atelier mène autant d'ouvrages de front que de
travailleurs.

### Ajouté

- **Une consigne par travailleur** : chaque travailleur d'un atelier ou d'une forge est un poste, avec son ouvrage et sa consigne
  permanente — un bâtiment mène autant d'ordres de front que de travailleurs en poste (au moins un). L'écran montre une carte
  par travailleur, libre ou à l'ouvrage. On ne choisit pas son travailleur : l'ouvrage va au premier libre, et un travailleur sous
  consigne permanente est réservé à elle.
- **L'en-tête de chaque bâtiment dit toujours ses chefs et ses travailleurs**, même à zéro, avec leurs icônes.
- **Les routes commerciales ont un visage** : chaque cité porte son pictogramme, la distance (avec sa piste), le volume d'un convoi et ce qu'elle
  vend et achète en pastilles à illustration. Le prix d'un étal se règle à la jauge, entre le plancher et le plafond de la cité ; un ordre
  posé montre son empressement en jauge.
- **La pastille d'une fête mène au Temple**, s'il est bâti ; sinon elle ouvre la Résidence comme avant.
- **Un nouvel appel « Mes parties » à l'accueil** : un cartouche à disque d'or, deux lignes et une flèche qui glisse au survol.
- **« Ce que le pharaon attend » s'illustre** : chaque objectif de mission porte son dessin — deben,
  habitants, échanges, amélioration, prestige, ou l'illustration de la ressource à rapporter.
- **La barre de jeu prend des pictogrammes et du mouvement** : le deben, les réserves
  et les habitants sont des pastilles à pictogramme (le libellé reste lisible aux
  lecteurs d'écran), chaque signal de la ville porte le dessin de sa nature, et le
  bouton « Quinzaine suivante » tourne pendant que le temps passe. Un chiffre qui
  bouge s'éclaire et dit de combien. Rien ne bouge pour qui a demandé moins de
  mouvement à son système.
- **Le Temple et la Caserne se lisent d'un coup d'œil** : le Temple montre autant d'ankhs
  que de dieux qu'il peut porter, allumés pour ceux qu'on honore, et ce que vaut une
  offrande ; les jauges de faveur se remplissent à l'ouverture. La Caserne aligne un écu
  par homme (levé, blessé ou place libre) qui apparaît l'un après l'autre. Les cartes se
  soulèvent au survol.
- **La Résidence familiale s'ouvre sur cinq tuiles** — habitants, postes tenus, vivres,
  bourse, renommée — avec leur jauge qui vire à la terre cuite quand quelque chose cloche ;
  les quatre tableaux de chiffres restent dessous, repliés. Les alertes et les bonnes
  nouvelles portent le dessin de leur nature.

- **Des infobulles** sur les compteurs de la barre, les signaux, les tuiles de la Résidence,
  le bandeau du Temple et les écus de la Caserne : elles disent ce que mesure le chiffre et
  quoi faire quand il vire au rouge. Elles s'affichent aussi au clavier.
- **La fenêtre s'ouvre en douceur** : un fondu qui monte, la feuille d'une case glisse depuis
  la droite, et le contenu change en fondu d'un bâtiment à l'autre.

- **Le récapitulatif de la quinzaine** : en passant le temps, une carte descend et dit ce qui
  a changé — bourse, vivres, habitants, matériaux, renommée, en pastilles qui s'allument —
  puis le journal rangé par catégorie (santé, commerce, dieux, royaume…), replié s'il est long.
  Il remplace la pile de messages.
- **Des illustrations de remplacement** pour la grauwacke, le poisson, les dattes, les outils
  et les armes, et le deben reprend son pictogramme : plus de ligne sans image au Marché.
  Les cinq premières sont provisoires.

- **Le Marché montre ce que chaque vente rapporte** : un aperçu du gain qui suit la quantité
  saisie, un bouton « Tout » qui remplit ce que la place absorbe encore, et la place du jour en
  jauge. Le prix se règle aussi au curseur, dont la piste vire à la terre cuite au-delà de ce
  que la ville tolère. Les lots portent leur illustration.
- **Le Grenier s'ouvre sur deux tuiles** — vivres en réserve et ration par quinzaine —, et la
  réserve en cases (Grenier et Entrepôt) montre l'illustration de chaque ressource dans sa
  légende ; ses cases se posent l'une après l'autre.

- **L'Entrepôt répartit ce qu'on garde en cartes à curseur** : chaque ressource a son
  illustration, sa barre (lapis pour ce qu'on garde, terre cuite pour ce qui part), un curseur
  qui double le champ, et la phrase « N partiront au Marché » qui suit en direct. La réserve
  s'ouvre sur deux tuiles : matériaux et place libre.
- **Le Port a son bandeau d'eau** : des vagues qui dérivent, éteintes si l'on a demandé moins
  de mouvement.

- **La Forge et l'Atelier montrent ce qu'un ordre coûte avant de l'engager** : chaque matière
  d'un lot porte son illustration, et les quantités ainsi que les pièces attendues se
  recalculent quand on ajoute ou retire des lots (boutons − et +). L'ouvrage en cours montre
  l'objet qu'on fabrique et une barre rayée qui s'anime ; la consigne permanente fait tourner
  les flèches du cycle, et s'éteint quand elle attend des matières.

- **La Maison des scribes prend vie** : l'inscription à lire est gravée sur une plaque dorée,
  les cases se dorent et se posent en rebondissant quand on y place un signe, et la clé de
  lecture comme l'alphabet deviennent des tuiles de glyphes qui se redressent au survol, avec
  leur code de Gardiner en infobulle et une jauge de progression. Les dossiers d'enquête
  montrent leurs indices concordants en points, et les réponses d'exercice choisies s'éclairent.

- **Le Quartier d'habitation s'ouvre sur trois tuiles** — maisonnées logées, bras à placer,
  masse salariale. Ses maisons se posent une à une et se soulèvent au survol (la description de
  la maisonnée en infobulle), et ses habitants se balancent à peine. « Faire venir du monde »
  annonce les deux verrous — la place et la bourse — en pastilles avant qu'on s'engage.
- **L'Auberge a sa salle** : une braise qui respire et un soir chaud, à côté des devinettes.

- **La carte s'anime et se lit sans cliquer** : le territoire se déploie du fond vers l'avant,
  la case survolée ou sélectionnée se soulève, et des repères flottent au-dessus des cases
  reconnues — brigands (qui battent), quelque chose à fouiller, gisement, champ. Le détail d'une
  case s'ouvre sur son portrait (la tuile, qui flotte), ses pastilles d'état et des boutons à
  pictogramme.

- **L'accueil et la liste des parties s'animent** : les blocs apparaissent en entrant à l'écran,
  les activités et les deux modes de jeu ont leur pictogramme, et chaque partie porte la tuile de
  sa ville, qui flotte, avec ses chiffres en pictogrammes (cycle, deben, renommée).

- **Créer une partie se fait en voyant ce qu'on choisit** : Campagne et Aventure sont deux
  cartes à cocher (la carte choisie s'entoure, avec sa coche), et en Aventure la difficulté
  allume autant de dangers que de crans pendant que la taille de la carte dessine son territoire
  en losanges.

- **La commande du pharaon est un décret** : un papyrus doré, un sceau qui se pose, des lignes
  qui se déroulent, et un bouton « Prendre mes fonctions » dont le halo invite. La dotation royale
  apparaît tuile après tuile, et « La partie » montre la difficulté en signes allumés et la carte en
  losanges à son échelle.

- **Les expéditions en route se suivent sur une piste** : la case visée en miniature, le rôle en
  pictogramme, et un marcheur qui avance de la ville vers la case, à la part du chemin que dit le
  pourcentage. Sans expédition, la fenêtre dit quoi envoyer et où.

- **Les écrans de compte ont une tablette et un décor** : connexion, inscription, mot de passe
  oublié et nouveau mot de passe partagent une tablette à pictogramme, avec la ville qui flotte à
  côté sur grand écran. Chaque page a son dessin, ses boutons aussi, et « Mon compte » montre
  l'état de l'adresse en pastille et la ville de votre partie.

- **Le détail d'une case se range en onglets** — gisements, champs, envois — et ne montre que
  ceux qui servent. Les champs d'une terre tiennent en une seule liste — une ligne par parcelle : sa
  culture (qu'on change sur place), l'étape de son cycle, qui y travaille — et un seul bouton pour
  semer. Chaque expédition est une carte (ce que fait le rôle, ce qu'elle coûte).

- **Les bâtiments de la Résidence ne font plus qu'une liste** : dressés puis à bâtir, sur la même carte.
  Le Gouvernement montre le salaire des bras en curseur (terre cuite sous l'usage, lapis au-delà, avec ce
  que la ville en pense), les échéances en frise de cartes à pictogramme, et les chantiers avec leurs
  quatre étapes reliées. La Mission est un décret : la mission en crans, les objectifs en jauges, la
  requête du pharaon avec l'illustration de ce qu'il réclame, le règne en Aventure avec sa succession.
- **La liste des bâtiments de la Résidence se lit d'un coup d'œil** : chaque bâtiment, dressé ou à
  bâtir, montre son sprite ; le niveau est en crans, le rendement en jauge, et le coût du chantier en
  pastilles avec l'illustration de chaque ressource. Un bilan (dressés, à engager, en attente) ouvre la
  section, et ce qu'on peut engager passe avant ce qui est bloqué.

### Corrigé

- **L'en-tête d'un bâtiment ne se contredit plus quand un chef vient d'être embauché** : la pastille compte les chefs *en poste* et dit combien
  arrivent (« 0 / 1 chef · 1 arrive »), et le rendement annonce celui de la quinzaine suivante (« 50 % → 100 % »).
- **Le rendement a sa pastille, et c'est le rendement total** (travailleurs, plafond du chef et compétence ensemble) ; la pastille des travailleurs
  ne dit plus que « 2 / 2 travailleurs ».
- **L'onglet Direction de chaque bâtiment** ne redit plus l'en-tête : une carte par chef, ce qu'un chef changerait en une jauge quand il
  n'y en a pas, les spécialités en pastilles, les candidats en cartes à pastilles.
- **Le message d'erreur d'une action avait un fond transparent** : sa couleur (`terre-50`) n'existait pas dans le thème, et le texte se
  superposait au contenu. Les teintes claires `terre-50` et `terre-100` (pastille du bouton de quinzaine) sont définies.
- **Une infobulle sans action montre le curseur d'aide « ? »** : on la lit, on ne clique pas. Les liens, boutons, champs et replis gardent leur curseur.
- **Le rail « La cité » est une liste** : sur grand écran, chaque bâtiment est une ligne — son sprite, son nom en entier (il était rogné), son niveau
  et son rendement quand il est sous 100 % ; les travaux en cours se voient d'un coup d'œil. Sur téléphone, les carrés restent.
- **L'Auberge et ses devinettes** : chaque devinette s'affiche en carte (énoncé en grand, d'où elle vient en pastille, réponses lettrées
  A à D sur deux colonnes) — au Temple et chez les scribes aussi ; la salle tient en une seule carte.
- **Les trois sous-pages de la Maison des scribes sont refaites** : la clé de lecture et l'alphabet partagent une même carte de signe
  (plaque en grand, nom, code de Gardiner en pastille, renvoi à l'autre table) ; l'alphabet pose la leçon « Niout » et votre nom côte à côte ;
  la stèle du pharaon devient une carte à part ; les exercices ont des réponses en pastilles et un vrai cartouche.
- **La Maison des scribes s'ouvre sur quatre tuiles** (érudition, signes appris, clé de lecture, alphabet) au lieu d'une section
  qui redisait le même compte. Les barres et les phrases de comptage de la clé et de l'alphabet sont parties.
- **Les cartes de dieux du Temple** : portrait, nom, palier coiffant une jauge de faveur (hachurée au-delà de ce que le Temple
  porte), effet, badges (fête, dieu qui se détourne), puis l'offrande sur une ligne. Les deux paragraphes et le titre qui redisaient
  la bande des ankhs sont partis.
- **Le Marché dit les choses autrement qu'en phrases** : la place du jour tient en trois tuiles (ce qu'elle absorbe encore, les habitants,
  le niveau du Marché) ; le prix qu'on fait se règle toujours à vue, à la jauge seule, avec le nombre en grand et le verdict de la ville.
- **Les états des fiches d'exploitation sont des pastilles de même forme** (épuisée, jamais ouverte, sans un bras, extraction en cours),
  et les filons épuisés ne sont plus barrés : leur dessin se délave sur des hachures de place libre. Dans l'en-tête d'un bâtiment,
  un travailleur par poste remplace le rond bleu des bras en poste.
- **L'en-tête d'un bâtiment** : la fonction se lit à côté du titre, et les bras en poste deviennent une pastille (pastilles pleines et
  creuses, rendement) à côté de celle du niveau. Dans les champs, « Produit » disparaît : la pastille d'étape suffit ; les filons
  disent « Extraction en cours ». « Champ de orge » devient « Champ d'orge ».
- **La répartition de l'Entrepôt se règle à la jauge seule** : plus de champ numérique ni de barre qui doublaient le curseur ;
  le nombre gardé s'affiche en grand au-dessus, le surplus qui partira au Marché dessous, à côté des boutons.
- **Les fiches de champs disent ce que disait le détail de la case** : l'étape de la culture (Semis, Récolte… avec son explication
  au survol), l'équipage et le rendement. Dans l'Entrepôt, chaque famille de ressources se déplie en pastilles à pictogramme,
  avec un filet pour sa part de la famille, au lieu d'une ligne de noms et de nombres.
- **Les champs, carrières et pêcheries se lisent comme la réserve** : deux tuiles (équipages, ce qui ne rend rien), une barre qui
  range les exploitations par état, et une fiche par exploitation avec ce qu'il reste à tirer. Le tableau « case par case »
  et la phrase de comptage, qui redisaient la même chose, sont partis.
- **La réserve du Grenier et de l'Entrepôt en jauge empilée** : une barre proportionnelle au plafond (un segment par
  ressource, la place libre hachurée) et une fiche par ressource avec son pictogramme, sa quantité et sa part, à la place
  de la grille de cases et de sa légende.
- **Le Grenier et l'Entrepôt ne disent plus trois fois la même chose** : le total, la place libre et la ration de la ville
  ne sont plus répétés sous les tuiles, au-dessus et sous la réserve en cases.
- **« Faire venir du monde » se lit comme une échelle** : les cinq rangs de la famille en marches (celle où l'on se tient
  est allumée, le prix de base d'un appel dessous), ce que cela vaut en citation dorée, et combien de points de
  renommée il reste pour monter.
- **Le Quartier d'habitation change de visage** : les maisonnées sont des maisons de briques crues à toit-terrasse,
  porte cintrée et fenêtres, et leurs habitants — adultes, enfants, anciens à la canne, alités — ont une silhouette
  plus lisible. Les places libres sont la même maison, estompée.
- **Le niveau d'un bâtiment ne se confond plus avec la croix de fermeture** : il passe sous le titre, en pastille à crans
  (« Niveau ◆◆◇◇◇ 2 / 5 »), et le titre laisse la place de la croix.
- **Plus de défilement horizontal dans la Résidence** (tableau de bord et liste des bâtiments) : l'infobulle
  invisible de la dernière tuile dépassait du panneau. Une infobulle n'occupe plus de place tant qu'on ne la lit pas.
- **La saison ne se répète plus en tête des fenêtres** : sa phrase (« Chémou, la récolte — le fleuve est au plus bas… »)
  doublait la date de la barre de jeu. Elle s'y lit désormais au survol de la date.
- **Le salaire des bras se règle à la jauge seule** : le champ numérique doublait la jauge ; le nombre
  s'affiche en clair dans la phrase et suit le curseur.
- **Les signaux de la ville ne se répètent plus** : « 8 bâtiments sans chef », une fête en cours
  s'affichaient dans la barre de jeu *et* en tête de chaque fenêtre de bâtiment. Ils ne restent que dans la barre.
- **La barre de jeu sur téléphone** : une ombre apparaît du côté où la rangée des compteurs (ou des
  signaux) défile encore — avant, trois compteurs sur sept paraissaient être tout ce qu'on possédait ;
  la date tient sur deux lignes au lieu d'être tronquée, et ne perd plus la saison ni la crue ;
  « Mes parties » ferme la rangée des compteurs au lieu de voler la place de la date ; le bouton de
  cycle et les pastilles de signal atteignent 44 et 32 px de haut.

- **On ne propose plus d'envoyer un prospecteur sur la ville** : le bouton « ce sol pourrait rendre
  argile, roseaux… » apparaissait sur la case de la ville, qui n'a jamais de gisement. Le serveur
  refuse maintenant ce départ comme l'écran ne le propose plus.
- **Une expédition armée déjà partie ne se propose plus une seconde fois** : la case dit qu'elle est
  en route au lieu de laisser un bouton que le serveur refuserait.

- **Le détail d'une case s'ouvrait parfois au centre au lieu de rester à droite** : la forme de la
  fenêtre dépendait d'un attribut que Turbo ne recopie pas au chargement. Elle est décidée dès le
  clic et confirmée par le contenu ; le cadre s'estompe pendant le chargement.

- **Sur téléphone, les volets de la barre (vivres, habitants) restaient invisibles** : ils
  s'ouvraient dans la rangée des compteurs, qui défile et les rognait. Ils se posent maintenant sous
  la barre, sur la largeur de l'écran. Les signaux défilent sur une seule ligne, et l'en-tête public
  passe à la ligne au lieu de déborder.
- **Mouvement réduit** : à la demande du système, toutes les transitions et animations du jeu
  s'arrêtent (il en restait quatorze qui échappaient au garde).
- **Contrastes** : deux textes sous le seuil de 4,5:1 retrouvent une couleur lisible, et la zone de
  toucher des liens de navigation et de pied de page atteint 24 px.

- **Les listes déroulantes des formulaires étaient invisibles** (créer une partie, mission de
  départ, difficulté, taille de la carte) : sans cadre ni fond, elles se confondaient avec du
  texte. Elles ont maintenant un cadre et un chevron.
- **Le mode d'essai n'écrase plus les écrans** : il donne 200 de chaque ressource (au lieu d'un
  million) et une bourse de 50 000, et recombler une partie atteint ce compte sans l'additionner.
  En mode d'essai les plafonds affichés suivent le stock : aucune réserve ne paraît saturée.

- **Des zones de la carte ne répondaient plus au clic** : les conteneurs de cases, des
  rectangles qui se recouvrent, interceptaient les clics des cases derrière eux dans les coins
  que leur losange ne couvre pas. Ils laissent maintenant tout passer ; seul le losange capte.

### Modifié

- **Un bâtiment réclame ses travailleurs, chef ou non** : sans personne, il ne fonctionne pas (0 %) ; avec trop peu de bras,
  il tourne au ralenti ; au complet il atteint 50 % sans chef, 100 % avec. Les ateliers n'engagent plus rien sans travailleur, le
  Marché ne vend plus, et les équipages de base se paient. Les champs, carrières et pêcheries ne changent pas.
- **La barre de jeu tient sur une seule ligne** sur un écran large : les libellés des
  compteurs cèdent la place à leur pictogramme (le nom reste dans l'infobulle).

## [0.14.0] - 2026-10-04

**La carte devient la seule page de jeu.** La ville, la commande du pharaon, le détail
d'une case et les expéditions s'ouvrent en fenêtre par-dessus ; un clic sur la ville la
montre d'en haut, chaque bâtiment posé sur son lot ; ressources, objets et dieux
ont leurs illustrations. Le jeu est désormais en **bêta**.

### Ajouté

- **Les ressources et les dieux ont leur illustration** : trente-deux ressources et
  objets fabriqués s'affichent dans les volets de la barre de jeu, à l'Entrepôt, au
  Marché, dans la dotation royale, aux gisements, aux ateliers et aux exploitations ;
  les huit dieux ont leur portrait au Temple.

- **Les fenêtres se ferment d'un clic à côté**, sur le fond de la carte ou de la
  ville ; les liens, boutons et champs gardent leur rôle, et la barre de jeu reste
  utilisable fenêtre ouverte. Un contenu long a son bouton **« Retour en haut »**,
  collé en bas de la fenêtre. Le rail des bâtiments montre maintenant **leur
  illustration**, qui suit leur niveau, à la place des lettres.

- **La ville se voit d'en haut** : un clic sur la ville remplace la carte par son
  plan — quinze lots, dont douze reçoivent un bâtiment. Chaque bâtiment dressé
  apparaît sur son lot, son aspect suivant son niveau (quatre paliers), et un
  clic l'ouvre directement. Un lot pas encore bâti reste vide et mène à ce qu'il
  reste à bâtir. Une ville au bord de l'eau s'affiche avec son fleuve et son
  ponton. Un bouton ramène au territoire ; avancer d'une quinzaine reste sur la
  ville.

- **Les fenêtres se jouent au téléphone et au clavier** : sur un écran étroit, la
  fenêtre est une feuille plein écran, sa croix et ses boutons font 44 px, et le
  rail des bâtiments défile en ramenant le bâtiment ouvert dans la vue. À
  l'ouverture le lecteur d'écran annonce le titre de la fenêtre ; à la fermeture
  le focus retourne à la tuile ou à la pastille qui l'avait ouverte. Les cases de
  la carte montrent leur focus au clavier, et le bas de l'écran n'est plus masqué
  par la barre d'adresse des navigateurs mobiles.

- **La carte prend tout l'écran** : le panneau de droite disparaît. Le détail d'une
  case s'ouvre en feuille à droite, la carte restant visible — on peut regarder
  la case voisine sans rien fermer. Les signaux de la ville (fièvre, disette, fête…)
  et les expéditions en route sont des pastilles dans la barre de jeu, toujours
  sous les yeux ; un clic en ouvre le détail.

- **La commande du pharaon s'ouvre d'office dans une fenêtre** posée sur la carte,
  dès la partie créée ; « Prendre mes fonctions » la ferme. Reprendre une partie
  ramène directement sur la carte : il n'y a plus d'écran de reprise, la barre de
  jeu dit où en est la partie.

- **Une pastille « Bêta »** à côté du nom Niout, dans l'en-tête.

- **La ville s'ouvre dans une fenêtre posée sur la carte**, qui ne la quitte plus :
  un rail de carrés à gauche — un par bâtiment construit, avec son niveau et ses
  travaux —, le panneau du bâtiment à droite. Passer d'un bâtiment à l'autre ne
  ferme pas la fenêtre, et la barre de jeu, qu'elle ne recouvre pas, se met à jour
  après chaque action : on peut avancer d'une quinzaine fenêtre ouverte, elle se
  rouvre au même endroit. Recharger la page ou partager l'adresse la rouvre aussi.
  Un monogramme tient la place des visuels, à venir.

- **On pratique maintenant les hiéroglyphes, pas seulement on les regarde** : un
  nouvel onglet « Exercices » à la Maison des scribes propose une série de six
  questions sur les sons (signe vers son, son vers signe, objet vers son) et la
  lecture d'un vrai cartouche royal, signe par signe — ce qu'il note, un son ou
  un mot entier — avant de rendre le nom entier, sa translittération et son
  sens. Chaque exercice rapporte dix deben, une fois par quinzaine.
- **L'alphabet s'ouvre dans l'ordre où l'on en a besoin** : le *a*, le *r*, le
  *m*, le *s*, le *d*, le *h*, le *k* d'abord — de quoi écrire un nom dès les
  premiers niveaux —, les consonnes rares à la fin. La table, elle, se lit
  toujours dans l'ordre des grammaires.
- **La page d'accueil se lit en largeur** : l'accroche et la carte côte à côte,
  les deux captures en vis-à-vis, la minuterie et les deux modes de jeu dans une
  même bande, cinq activités sur une rangée — dont une nouvelle, « Apprendre »,
  pour les hiéroglyphes. La page tient en trois écrans au lieu de cinq.
- **Les dernières pages rejoignent les sous-onglets** : le territoire (la case
  regardée, les expéditions en route, l'état de la ville), la commande du
  pharaon (le cartouche, la dotation, la partie), la reprise d'une partie (où
  l'on en est, la famille, les options), la liste des parties (en cours,
  closes) et l'onglet d'essai. Le panneau du territoire s'élargit sur grand
  écran, et la page de création d'une partie passe sur deux colonnes.
- **Toutes les pages de bâtiment se construisent de la même manière** : la
  Résidence, la Maison des scribes et l'Auberge rejoignent les autres avec des
  sous-onglets posés juste sous l'en-tête — la Direction et l'encart des
  écritures n'étirent plus la page avant eux. Les routes occupent toute la
  largeur, sur deux colonnes (la cité à gauche, l'étal et les convois à
  droite), et les blocs ne sont plus bridés à une colonne de lecture étroite.
- **Chaque bâtiment range ses sections en sous-onglets**, pour que l'écran de
  ville ne dépasse plus la fenêtre : Entrepôt (Réserve, Répartition, Carrières,
  Routes), Grenier (Réserve, Champs), Port (Pêcheries, Routes), Marché (Étal,
  Prix), Atelier et Forge (À l'ouvrage, Consigne), Caserne (Troupe, Recruter),
  Temple (Offrandes, Oracle) et Quartier d'habitation (Habitants, Faire venir du
  monde). La **Direction** de chaque bâtiment a son sous-onglet, marqué
  « vacante » quand aucun chef n'y est en poste. La section ouverte est retenue
  d'un rechargement à l'autre.
- **Les écrans de bâtiment sont plus compacts et plus horizontaux** : les
  listes de cartes — bâtiments dressés et à bâtir, candidats, routes, étal du
  Marché, dossiers d'enquête, questions, dieux, recettes, troupe — se rangent
  sur deux ou trois colonnes quand la fenêtre le permet, avec des cartes plus
  serrées, au lieu d'occuper toute la largeur l'une sous l'autre.
- **L'Atelier, la Forge et la Caserne se simplifient** : la consigne permanente
  passe dans un repli (ouvert d'office si l'atelier est à l'arrêt), les
  matières d'un lot s'affichent en pastilles, l'ordre en cours est un bloc
  compact, et la troupe se voit en cases (hommes levés, blessés, places libres).
- **La Maison des scribes se range en trois sections** — À lire et à résoudre,
  Clé de lecture, Alphabet — au lieu de quatre cents lignes d'un seul tenant.
  Les explications de fond passent dans des replis, les inscriptions déjà lues
  aussi, et la section ouverte est retenue d'un rechargement à l'autre.
- **Les routes commerciales se lisent d'un coup d'œil** : ouvertes d'abord, puis
  convois en chemin, puis routes à ouvrir ; chaque caravane se suit sur une
  piste d'une case par quinzaine de marche, et l'explication de l'ouverture
  d'une route est dans un repli.
- **Le Marché est plus simple à pratiquer** : la place du jour se lit en cases
  (écoulé en terre cuite, reste en pointillés), chaque lot propose d'emblée la
  quantité que la place absorbe encore — un clic suffit —, et les explications
  comme le réglage du prix passent dans des replis, ouverts d'office quand la
  ville se plaint des prix.
- **Champs, carrières et pêcheries se voient en tuiles** : chaque exploitation a
  la sienne, avec son état en toutes lettres et son équipage en pastilles
  (pleines pour les bras présents, creuses pour ceux qui manquent). Le tableau
  détaillé reste en dessous, ouvert d'office dès que quelque chose cloche.
- **Le Grenier et l'Entrepôt se voient** : la réserve est rangée en cases —
  chaque case vaut quelques unités —, pleines par ressource au Grenier, par
  famille à l'Entrepôt, vides en pointillés pour la place qui reste. Une
  légende dit chaque quantité en toutes lettres.
- **Le Quartier d'habitation se voit** : les habitants sont rangés en
  maisonnées dessinées — adultes qui travaillent, enfants, anciens à la canne,
  alités par la fièvre —, avec les maisons encore libres en pointillés. Les
  âges se lisent par la forme et l'activité par la couleur.
- **La Résidence familiale se range en quatre sections** — Vue d'ensemble,
  Mission (ou Règne en Aventure), Gouvernement, Bâtiments — au lieu d'un seul
  long défilement. La section ouverte est retenue : régler un salaire ou
  engager un chantier ne ramène plus à la première.
- **Un impôt chaque mois** : les scribes du pharaon lèvent un deben par actif
  valide à la fin de chaque mois (une quinzaine sur deux, rien pendant les
  jours épagomènes). C'est un filet — il couvre la moitié d'un salaire — pour
  qu'une ville qui n'a pas encore ouvert de route ne s'éteigne plus faute de
  deben. La Résidence annonce le montant et l'échéance.
- **Savoir lire rapporte** : la ville gagne un degré d'érudition — Lettré,
  Scribe confirmé, Maître des écritures — à mesure qu'elle apprend de signes,
  clé de lecture et alphabet confondus. Chaque degré majore l'impôt du mois de
  10 %, 20 % puis 30 %. Un encart « Les écritures de votre ville », à la
  Résidence et à la Maison des scribes, dit où l'on en est et ce que rapporte le
  prochain degré.
- **Les chefs se font valoir** : une annonce dit ce qu'un bâtiment sans chef
  perd (il tourne à 50 %) et liste les spécialités possibles ; chaque candidat
  est jugé en mots, et le plus compétent comme le moins cher sont signalés. La
  Résidence liste les bâtiments encore sans chef.

- **« Mon compte » permet de changer son mot de passe**, en donnant l'ancien —
  sans passer par le parcours « mot de passe oublié », qui suppose d'attendre
  un message.
- **L'écran de saisie d'un mot de passe dit ce qu'on attend** : les trois
  règles, une jauge de force qui se met à jour à la frappe, et le conseil qui
  vaut mieux qu'elles — quatre mots sans rapport battent un mot court truffé de
  symboles. L'estimation est celle de Symfony, reproduite trait pour trait.
- **La carte se manipule au doigt** : un doigt la déplace, deux la zooment
  autour du point tenu, la molette aussi. Un glissement n'ouvre plus la case
  qu'il traverse.

### Modifié

- **Dépendances mises à jour** : Symfony 8.1, Doctrine ORM, Twig 3.30 et les outils de
  qualité (PHPUnit, PHPStan, PHP-CS-Fixer). PHPStan, plus strict, a fait corriger
  trois lignes de code sans effet sur le jeu.

### Corrigé

- **La fenêtre ne passe plus sous la barre de jeu** : son haut, titre et messages
  compris, était masqué par la barre.

- **La carte était invisible sur un téléphone.** Les deux panneaux étaient en
  rangée : le détail prenait toute la largeur, le territoire était comprimé à
  zéro. Ils s'empilent désormais en dessous de 768 px.
- **« Ajuster » n'ajustait pas vraiment**, sur toutes les tailles d'écran : la
  grille était comprimée par la mise en page, ses tuiles débordaient, et le
  calcul lisait une grille trois fois trop étroite.
- La barre de jeu passe de 189 à 83 pixels sur un téléphone, et les onglets de
  la ville de quatre rangées à une seule — sans qu'aucun compteur ni aucun
  onglet ne soit masqué.
- Le titre de la page d'accueil ne prend plus cinq lignes sur un téléphone.
- Les tableaux du Port, de l'Entrepôt et de la Résidence décalaient l'écran
  entier sur un téléphone, barre de jeu comprise : ils défilent désormais dans
  leur propre cadre.
- L'onglet ouvert de la ville se ramène dans la bande visible, et prend enfin
  sa couleur — seule sa soulignure était posée.

## [0.13.0] - 2026-09-12

### Ajouté

- **« Mes parties » a son propre écran** (`/parties`), séparé de « Mon compte ».
  La liste occupait les trois quarts d'une page où l'on venait pour jouer, pas
  pour relire son adresse email.
- Pied de page : numéro de version, journal des versions et code source.
- La page d'accueil mène aux parties quand on est déjà connecté, au lieu de
  proposer de créer un compte.
- **Un bandeau dit que le jeu est en cours d'équilibrage**, repliable et qui se
  souvient du choix d'une page à l'autre. Il n'entre pas dans la coque du jeu,
  qui occupe exactement la hauteur de la fenêtre.
- **Trois captures d'écran sur la page d'accueil** : le territoire, la conduite
  de la ville, un cartouche royal. Le jeu se voyait décrit sans jamais se
  montrer.

### Corrigé

- **Se connecter mène enfin dans le jeu.** Faute de cible par défaut, une
  connexion retombait sur la page de présentation publique, qui propose encore
  « Se connecter » : on croyait que rien ne s'était passé. Un lien profond
  demandé avant la connexion garde la priorité.
- Le curseur redevient une main au survol des boutons, partout dans le jeu.

## [0.12.0] - 2026-09-12

Première version étiquetée. Elle ne marque pas un début de développement mais
la fin de onze phases livrées depuis le 2026-08-27 ; le détail de chacune est
au journal des phases.

### Ajouté

- **Comptes** — inscription, connexion, mot de passe oublié, vérification
  d'adresse non bloquante avec purge après sept jours. Écran d'administration
  des comptes et de leurs parties.
- **Parties** — modes Campagne (dix missions, d'Avaris au Sinaï) et Aventure
  (Memphis, réglages libres), jusqu'à cinq parties de front.
- **Ville** — douze bâtiments, chantiers en quatre étapes, calendrier
  pharaonique avançant par quinzaines déclenchées par le joueur.
- **Carte** — carte isométrique générée par région, brouillard levé case par
  case par l'éclaireur, gisements, champs et pêche.
- **Population** — foyers, enfants qui grandissent, emploi et salaires, chefs
  de métier, mécontentement et famine.
- **Artisanat et commerce** — Atelier, Forge, orfèvrerie, partenaires, routes,
  étal et convois exposés au risque.
- **Dieux** — huit divinités, faveur, dons au Temple, trois fêtes datées
  d'après les sources, effets agissant sans qu'on les sollicite.
- **Scribes et énigmes** — vingt signes de Gardiner vérifiés contre Unicode,
  alphabet, cartouches royaux, énigmes et enquêtes.
- **Medjaÿ** — danger sur la carte, levée de troupe, équipement issu de la
  Forge, combat résolu d'un bloc, escorte des convois.
- **Lignée** — renommée acquise à la lignée et non à la partie, héritage des
  routes et des contacts, succession de générations et de règnes.

### Sécurité

- Portes qualité bloquantes avant toute fusion dans `main` : PHP-CS-Fixer,
  PHPStan niveau 8 sans erreur, `composer audit`, PHPUnit.
- Protection CSRF sans état (double-submit cookie) sur tous les formulaires.
- Déploiement par clé SSH restreinte à un script unique (*forced command*),
  empreinte d'hôte épinglée.

[Non publié]: https://github.com/mmagny89/niout/compare/v0.16.0...HEAD
[0.16.0]: https://github.com/mmagny89/niout/compare/v0.15.0...v0.16.0
[0.15.0]: https://github.com/mmagny89/niout/releases/tag/v0.15.0
[0.14.0]: https://github.com/mmagny89/niout/releases/tag/v0.14.0
[0.13.0]: https://github.com/mmagny89/niout/releases/tag/v0.13.0
[0.12.0]: https://github.com/mmagny89/niout/releases/tag/v0.12.0
