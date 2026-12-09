# Tableau de bord PARLE

Outil de pilotage des Parcours Adaptés et Renforcés de Langues (PARLE) pour les écoles primaires du réseau AEFE. Il est destiné au directeur et au coordonnateur de langues.

Il s'agit d'une page web autonome (`index.html`) : aucun serveur, aucune bibliothèque externe, fonctionnement hors ligne.

## Contenu

- Accueil : constat, indicateurs, points à corriger.
- Heures d'exposition par niveau (LVE, EMILE, co-intervention comprise dans EMILE, LV2), comparées aux maxima AEFE pour l'élémentaire (2 h de LVE, 3 h d'EMILE, 20 % d'exposition sur 24 h).
- Profils des enseignants et frise des formations.
- Planning des créneaux de langue.
- Certifications (liste libre).
- Progressions par niveau et par discipline (lien ou fichier).
- Paramétrage de l'établissement (logo, horaires, profil, classes).
- Import du fichier de zone « TB ZAAO » (.xlsx).

## Installer l'application

### Application web (recommandée)

Adresse : https://joelhoarau1.github.io/tableau-de-bord-parle/

- **Windows ou macOS, avec Edge ou Chrome** : ouvrir l'adresse, puis cliquer sur « Installer l'application » dans la barre du tableau de bord (ou sur l'icône d'installation à droite de la barre d'adresse).
- **macOS, avec Safari** (macOS Sonoma 14 ou plus récent) : ouvrir l'adresse, puis menu Fichier, « Ajouter au Dock ».

L'application s'ouvre dans sa propre fenêtre, fonctionne sans connexion après la première ouverture et se met à jour toute seule. Aucune alerte de sécurité.

### Installateurs Windows et macOS

Télécharger le fichier voulu dans la page [Releases](https://github.com/joelhoarau1/tableau-de-bord-parle/releases/latest) :

- **Windows** : fichier `-Windows.exe`. Si Windows affiche « Windows a protégé votre ordinateur », cliquer sur « Informations complémentaires », puis sur « Exécuter quand même ».
- **macOS** (Intel et Apple Silicon) : fichier `-macOS.dmg`. Glisser l'application dans Applications. Au premier lancement, macOS refuse de l'ouvrir : Réglages Système, Confidentialité et sécurité, puis « Ouvrir quand même ».

Ces alertes viennent de l'absence de signature par un certificat payant d'Apple ou de Microsoft. Les installateurs sont fabriqués automatiquement par GitHub (dossier `desktop/`) à chaque modification de la page.

Attention : l'application web et l'application installée par un installateur ne partagent pas leurs données. Pour passer de l'une à l'autre, utiliser « Enregistrer le fichier » puis « Ouvrir un fichier ».

## Données

Les données saisies restent dans le navigateur de la personne qui les saisit. Rien n'est envoyé sur GitHub ni ailleurs.
Pour transmettre les données (du directeur au coordonnateur, par exemple), utiliser « Enregistrer le fichier » puis « Ouvrir un fichier » avec le fichier .json obtenu.
Aucune donnée nominative d'élève n'est demandée : les effectifs sont agrégés par classe et par niveau.

L'exemple affiché à la première ouverture (« École française des Jacarandas ») est fictif.
