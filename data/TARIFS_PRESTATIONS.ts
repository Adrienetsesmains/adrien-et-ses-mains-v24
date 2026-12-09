export type PrestationTarif = {
// Classement d’affichage. La catégorie métier reste disponible pour les calculs et PDF.
categorieChantier?: string;
sousCategorie?: string;
ordreCatalogue?: number;

id:
string;

categorie:
string;

prestation:
string;

unite:
string;

heuresUnite:
number;

prixFixe?: number;

prix220:
number;

// Conservé uniquement pour compatibilité avec l'ancien code.
// Le tarif Jérémie réel est désormais calculé dans page.tsx
// à partir de prix220 × 190 / 220.

prix190:
number;

rentabilite:
string;

action?:
string;

conditions?:
string;

detailsPdf:
string[];

typeTravaux?:
string;

tags?:
string[];

};

const
HEURES_PAR_JOUR = 7;

const
TARIF_JOUR_NORMAL = 220;

const
TARIF_HORAIRE_NORMAL = TARIF_JOUR_NORMAL
/ HEURES_PAR_JOUR;

const
arrondir2 = (n:
number) =>
Math.round(n
* 100) / 100;

const
prixDepuisTemps = (heures:
number) =>
arrondir2(heures
* TARIF_HORAIRE_NORMAL);

const
p = (

id:
string,

categorie:
string,

prestation:
string,

unite:
string,

heuresUnite:
number,

detailsPdf:
string[],

options:
{

  prixFixe?:
number;

  rentabilite?:
string;

  action?:
string;

  conditions?:
string;

  typeTravaux?:
string;

  tags?:
string[];

}
= {}

):
PrestationTarif =>
{

const
prix220
= options.prixFixe
?? prixDepuisTemps(heuresUnite);

return {

  id,

  categorie,

  prestation,

  unite,

  heuresUnite,

  prixFixe: options.prixFixe,

  prix220,

  prix190:
prix220,

  rentabilite:
options.rentabilite
?? "🟢 Base cohérente",

  action:
options.action
?? "Adapter au chantier si nécessaire",

  conditions:
options.conditions
?? "Hors fournitures sauf mention contraire.",

  detailsPdf,

  typeTravaux:
options.typeTravaux
?? "main_oeuvre",

  tags:
options.tags
?? [],

};

};

export const DETAILS_PDF_PAR_CATEGORIE: Record<string, string[]> = {

"Nettoyage":
[

  "Préparation de la zone d’intervention",

  "Nettoyage des surfaces concernées",

  "Contrôle et remise en ordre de fin d’intervention",

],

"Débarras":
[
  "Repérage des éléments concernés ; manutention et tri si nécessaire.",
  "Évacuation prévue au devis.",
  "Nettoyage sommaire de la zone.",
],

"Sols":
[
  "Contrôle du support existant ; préparation prévue au devis.",
  "Pose et découpes courantes.",
  "Ajustements et finitions périphériques.",
],

"Carrelage / Faïence":
[
  "Contrôle et préparation du support ; implantation et pose du revêtement.",
  "Découpes et ajustements courants.",
  "Finitions prévues au devis.",
],

"Peinture":
[
  "Protection de la zone d’intervention ; préparation du support selon son état.",
  "Application des produits prévus.",
  "Réalisation des finitions courantes.",
],

"Déco":
[
  "Préparation du support ; pose ou dépose du revêtement prévu.",
  "Découpes et ajustements courants.",
  "Nettoyage de fin d’intervention.",
],

"Placo":
[

  "Contrôle de la zone d’intervention",

  "Pose ou reprise des éléments prévus",

  "Ajustements et finitions courantes",

],

"Plomberie / Sanitaires":
[
  "Dépose si prévue au devis ; pose ou remplacement de l’équipement.",
  "Raccordement sur installation existante accessible.",
  "Contrôle d’étanchéité et de fonctionnement.",
],

"Électricité":
[
  "Mise en sécurité de l’intervention ; pose ou remplacement sur installation existante.",
  "Raccordement courant.",
  "Essai de fonctionnement.",
],

"Chauffage":
[
  "Dépose de l’équipement existant si prévue ; pose et fixation du nouvel équipement.",
  "Raccordement sur installation existante.",
  "Essai de fonctionnement.",
],

"Ventilation":
[
  "Contrôle de l’installation existante ; dépose si nécessaire.",
  "Pose ou remplacement de l’élément prévu.",
  "Essai de fonctionnement.",
],

"Cuisine":
[
  "Implantation de l’élément concerné ; montage ou pose prévue au devis.",
  "Découpes et ajustements courants.",
  "Contrôle des fixations et finitions.",
],

"Bricolage / Menuiserie légère":
[
  "Repérage et préparation ; montage, pose, réglage ou réparation prévue.",
  "Ajustements courants.",
  "Contrôle final.",
],

"Terrasse bois":
[
  "Protection et préparation de la zone d’intervention ; dépose des éléments prévus au devis.",
  "Contrôle du support et de la structure existante ; pose, découpes et ajustements des lames.",
  "Finitions périphériques prévues au devis.",
],

"Équipement":
[
  "Préparation de l’emplacement ; mise en place de l’équipement.",
  "Raccordement standard si prévu.",
  "Essai de fonctionnement.",
],

"Extérieur / Métal":
[
  "Préparation de la zone d’intervention ; contrôle du support existant.",
  "Réalisation de l’intervention prévue.",
  "Ajustements et finitions courantes.",
],

"Extérieur / Clôture":
[
  "Implantation et contrôle des supports existants ; pose et fixation des éléments de clôture prévus.",
  "Découpes, adaptations et réglages courants.",
  "Contrôle des fixations et nettoyage de fin d’intervention.",
],

"Toiture légère":
[
  "Contrôle visuel de la zone accessible ; intervention ponctuelle prévue au devis.",
  "Ajustements et finitions courantes.",
  "Hors travaux structurels et réfection complète.",
],

"Jardin":
[
  "Préparation de la zone ; réalisation de l’entretien prévu.",
  "Ramassage si prévu.",
  "Nettoyage sommaire de fin d’intervention.",
],

"Déplacement / logistique":
[

  "Déplacement aller-retour chantier",

  "Temps et organisation logistique",

],

};

const TARIFS_PRESTATIONS_SOURCE: PrestationTarif[] = [

// Remplacement global du plan seul : équipements sanitaires comptés séparément.
p("CUI-PLAN-REMPL-L", "Cuisine", "Remplacement d’un plan de travail de cuisine en L", "forfait", 5.5, [
  "Dépose du plan de travail existant avec préservation des meubles et revêtements conservés.",
  "Découpe et pose du nouveau plan en deux parties ; ajustement de l’angle avec profil de jonction.",
  "Réalisation de la découpe pour l’évier, protection des chants découpés, fixation et réalisation des joints de finition."
], {
  conditions: "Base de main-d’œuvre pour un plan en matériau courant, sur meubles existants stables et compatibles, avec angle assemblé par profil de jonction. Chiffrage à adapter après contrôle de la configuration avant commande. Dépose après déconnexion et retrait des équipements concernés, comptés séparément. Hors fourniture du plan, du profil, des fixations et produits de finition ; hors dépose, pose et raccordement de l’évier, de la robinetterie ou d’une plaque de cuisson ; hors découpe pour plaque de cuisson, assemblage usiné invisible, pierre, quartz, réparation des meubles ou supports, reprise de crédence et évacuation en déchèterie. Toute reprise supplémentaire découverte après dépose nécessite un accord chiffré préalable. Ne pas cumuler avec la dépose du même plan, sa pose, la découpe pour l’évier, la pose du profil ou les joints déjà compris dans ce forfait.",
  rentabilite: "🟠 À adapter",
  action: "Contrôler les mesures avant commande ; adapter le temps et chiffrer les fournitures séparément. Ajouter uniquement les interventions sur équipements réellement nécessaires, sans double comptage.",
  tags: ["cuisine", "plan de travail", "remplacement", "en L", "angle", "jonction", "découpe", "forfait"]
}),

// Compléments réutilisables : nettoyage textile et équipements.
p("NET-CANAPE-TEXTILE", "Nettoyage", "Nettoyage d’un canapé textile avec réserves de résultat", "u", 3, ["Aspiration des surfaces accessibles, protection locale et essai préalable sur zone discrète.", "Nettoyage adapté au textile compatible, avec tentative de détachage des assises, dossiers, accoudoirs et coussins prévus au devis.", "Nettoyage et tentative de détachage sans garantie de disparition complète des taches, auréoles, odeurs ou différences de teinte ; résultat pouvant rester limité. L’usure, les décolorations, déchirures, abrasions et déformations existantes ne sont pas réparées par le nettoyage.", "Constat photographique avant intervention et essai sur zone discrète ; suspension si l’essai révèle une fragilité du textile, une mauvaise tenue des couleurs ou un risque d’aggravation. Toute adaptation de la prestation et de son prix nécessite un accord écrit préalable.", "Séchage complet nécessaire avant utilisation ou recouvrement ; durée variable selon le textile, la température et la ventilation du logement.", "La prestation ne détermine ni l’origine ni l’ancienneté des dégradations et ne se prononce pas sur leur attribution à un occupant."], {"conditions": "Base de main-d’œuvre à adapter aux dimensions, à la présence d’une méridienne, au nombre de coussins, aux faces traitées et au niveau de salissure. État initial et zones fragiles à décrire au devis, notamment pour un canapé très usé ou très taché. Nettoyage et tentative de détachage sans garantie de disparition complète des taches, auréoles, odeurs ou différences de teinte ; résultat pouvant rester limité. L’usure, les décolorations, déchirures, abrasions et déformations existantes ne sont pas réparées par le nettoyage. Constat photographique avant intervention et essai sur zone discrète ; suspension si l’essai révèle une fragilité du textile, une mauvaise tenue des couleurs ou un risque d’aggravation. Toute adaptation de la prestation et de son prix nécessite un accord écrit préalable. Séchage complet nécessaire avant utilisation ou recouvrement ; durée variable selon le textile, la température et la ventilation du logement. Hors réparation, réfection du garnissage, traitement antiparasitaire, fournitures, produits et location éventuelle de matériel. Ne pas cumuler avec une autre ligne de nettoyage pour les mêmes surfaces.", "rentabilite": "🟠 À adapter", "action": "Préciser les dimensions, l’état initial et les limites de prestation au devis ; adapter le temps au chantier.", "tags": ["canapé", "textile", "méridienne", "fauteuil", "taches", "détachage", "injection extraction", "réserves de résultat"]}),

p("NET-MATELAS", "Nettoyage", "Nettoyage d’un matelas avec réserves de résultat", "u", 1.5, ["Aspiration et essai préalable sur zone discrète ; nettoyage adapté aux faces et chants prévus au devis.", "Tentative de détachage des zones accessibles, selon compatibilité du textile et du garnissage.", "Nettoyage et tentative de détachage sans garantie de disparition complète des taches, auréoles, odeurs ou différences de teinte ; résultat pouvant rester limité. L’usure, les décolorations, déchirures, abrasions et déformations existantes ne sont pas réparées par le nettoyage.", "Constat photographique avant intervention et essai sur zone discrète ; suspension si l’essai révèle une fragilité du textile, une mauvaise tenue des couleurs ou un risque d’aggravation. Toute adaptation de la prestation et de son prix nécessite un accord écrit préalable.", "Séchage complet nécessaire avant utilisation ou recouvrement ; durée variable selon le textile, la température et la ventilation du logement.", "La prestation ne détermine ni l’origine ni l’ancienneté des dégradations et ne se prononce pas sur leur attribution à un occupant."], {"conditions": "Base de main-d’œuvre pour un matelas courant ; dimensions, nombre de faces et accessibilité à préciser au devis. Adapter le temps si retournement ou manutention difficile. Nettoyage et tentative de détachage sans garantie de disparition complète des taches, auréoles, odeurs ou différences de teinte ; résultat pouvant rester limité. L’usure, les décolorations, déchirures, abrasions et déformations existantes ne sont pas réparées par le nettoyage. Constat photographique avant intervention et essai sur zone discrète ; suspension si l’essai révèle une fragilité du textile, une mauvaise tenue des couleurs ou un risque d’aggravation. Toute adaptation de la prestation et de son prix nécessite un accord écrit préalable. Séchage complet nécessaire avant utilisation ou recouvrement ; durée variable selon le textile, la température et la ventilation du logement. Hors remplacement, réparation, traitement antiparasitaire, fournitures, produits et location éventuelle de matériel. Ne pas cumuler avec une autre ligne de nettoyage pour les mêmes surfaces.", "rentabilite": "🟠 À adapter", "action": "Préciser les dimensions, l’état initial et les limites de prestation au devis ; adapter le temps au chantier.", "tags": ["matelas", "literie", "nettoyage", "taches", "auréoles", "détachage", "réserves de résultat"]}),

p("NET-MUR-LOCAL", "Nettoyage", "Nettoyage localisé de traces sur un revêtement mural", "forfait", 0.5, ["Essai préalable sur une zone discrète pour vérifier la tenue et la nettoyabilité du revêtement.", "Nettoyage localisé des traces accessibles, dans les limites de résistance du support ; arrêt en cas d’altération constatée à l’essai.", "Disparition complète des traces non garantie. L’usure et les abrasions du revêtement restent visibles ; hors remise en peinture ou remplacement du papier peint."], {"conditions": "Petite zone accessible ; surface et nature du revêtement à préciser au devis. Intervention uniquement sur revêtement compatible après essai. Hors nettoyage généralisé, traitement de l’humidité, réfection du support, peinture, papier peint et fournitures. Tout élargissement de la prestation nécessite un accord chiffré préalable.", "rentabilite": "🟠 À adapter", "action": "Préciser les dimensions, l’état initial et les limites de prestation au devis ; adapter le temps au chantier.", "tags": ["mur", "papier peint", "traces", "nettoyage localisé", "lessivage", "réserves de résultat"]}),

p("ELEC-PRISE-REFIX", "Électricité", "Refixation d’une prise électrique existante", "u", 0.5, ["Mise hors tension et vérification de l’absence de tension avant intervention.", "Contrôle de l’appareillage et de son maintien ; reprise des fixations accessibles et repose de la prise conservée.", "Contrôle du maintien et essai de fonctionnement après remise sous tension."], {"conditions": "Pour prise existante réutilisable, câblage accessible en état et support permettant une refixation simple. Hors remplacement complet de prise ou de boîte d’encastrement, reprise importante de la paroi, création de circuit, modification du tableau et fournitures. Si le support ou l’appareillage ne permet pas la refixation prévue, intervention complémentaire sur accord chiffré préalable. Ne pas cumuler avec le remplacement de la même prise.", "rentabilite": "🟠 À adapter", "action": "Préciser les dimensions, l’état initial et les limites de prestation au devis ; adapter le temps au chantier.", "tags": ["prise", "refixation", "fixation", "appareillage", "desserrée", "électricité"]}),

p("CUI-HOTTE-REMPL", "Cuisine", "Remplacement d’une hotte de cuisine sur installation existante", "u", 2, ["Mise hors tension ; déconnexion accessible et dépose de la hotte existante.", "Pose et fixation d’une hotte compatible ; raccordement au conduit existant accessible ou installation en recyclage selon modèle prévu au devis.", "Raccordement sur alimentation existante adaptée ; essais d’aspiration, d’éclairage et contrôle des fixations."], {"conditions": "Base de main-d’œuvre pour hotte de dimensions courantes sur support sain, accessible et adapté. Largeur, modèle, mode d’évacuation ou de recyclage, raccord et filtres à préciser avant commande. Hors création ou modification de circuit électrique, conduit neuf, percement de façade, modification importante du meuble, reprise du support, évacuation en déchèterie, hotte, filtres et autres fournitures. Dépose et pose comprises : ne pas cumuler avec EQP-DEPOSE, EQP-ELECTRO ou CUI-ENCASTRABLE pour la même hotte.", "rentabilite": "🟠 À adapter", "action": "Préciser les dimensions, l’état initial et les limites de prestation au devis ; adapter le temps au chantier.", "tags": ["hotte", "cuisine", "remplacement", "recyclage", "extraction", "électroménager"]}),

p("EQP-MICRO-ONDES-POS-LIBRE", "Équipement", "Mise en place d’un micro-ondes en pose libre", "u", 0.25, ["Déballage et mise en place sur un support stable compatible, avec dégagements de ventilation conformes à la notice.", "Branchement sur prise existante adaptée et essai de fonctionnement selon la notice.", "Regroupement des emballages sur place."], {"conditions": "Pour appareil en pose libre, sur emplacement accessible et prêt à recevoir l’équipement. Hors appareil, fourniture, dépose et évacuation d’un ancien appareil, création de support, encastrement, modification de meuble ou d’installation électrique et trajet d’approvisionnement spécifique. Ne pas cumuler avec EQP-ELECTRO pour le même appareil.", "rentabilite": "🟠 À adapter", "action": "Préciser les dimensions, l’état initial et les limites de prestation au devis ; adapter le temps au chantier.", "tags": ["micro-ondes", "micro onde", "électroménager", "pose libre", "installation"]}),


// Conservation des portes : remplacement du mécanisme de coulissement.
p("BRI-PLACARD-RAILS-ROULETTES-REMPL", "Bricolage / Menuiserie légère", "Remplacement des rails et roulettes de placard avec conservation des portes", "ensemble", 3, [
  "Protection locale ; dépose et mise à l’abri des portes existantes ; dépose des rails et roulettes à remplacer.",
  "Pose d’un ensemble de rails et chariots compatible avec les portes et leur poids, avec fixations adaptées et dispositifs anti-déraillement ou anti-soulèvement prévus par le fabricant.",
  "Repose des portes conservées ; réglage de l’aplomb, du recouvrement et des butées ; contrôle du maintien et essais de coulissement."
], {
  conditions: "Base de main-d’œuvre pour un ensemble de deux portes existantes conservées, en bon état, avec points de fixation sains, et des supports accessibles et adaptés. Compatibilité des rails, chariots, guides et sécurités à vérifier avant commande selon le profil, l’épaisseur et le poids des portes. Dimensions, matériel et nombre de portes à préciser au devis ; temps à adapter à la manutention. Hors remplacement ou réparation des portes, reprise des supports, transformation importante des profils, évacuation en déchetterie et fournitures. Dépose, repose et réglage compris : ne pas cumuler avec le remplacement complet de la façade ou le réglage du même ensemble.",
  rentabilite: "🟠 À adapter",
  tags: ["placard", "porte coulissante", "rail", "roulette", "galet", "chariot", "conservation des portes", "anti-déraillement"]
}),


// Remplacements complets : dimensions et modèles à préciser au devis.
p("BRI-PLACARD-COULISSANT-REMPL", "Bricolage / Menuiserie légère", "Remplacement complet d’une façade de placard coulissante", "ensemble", 4, [
  "Protection locale et dépose des vantaux, rails et accessoires existants ; contrôle des supports.",
  "Pose des rails et des nouveaux vantaux avec fixations adaptées ; installation des dispositifs anti-déraillement et anti-soulèvement prévus par le fabricant.",
  "Réglage de l’aplomb, du recouvrement et des butées ; contrôle du maintien et essais de coulissement."
], {
  conditions: "Base de main-d’œuvre pour un ensemble de deux vantaux prêt à poser, sur supports existants sains et adaptés. Dimensions, nombre de vantaux, finition et système de roulement à préciser au devis ; temps à adapter au poids et aux contraintes de manutention. Hors fabrication sur mesure, reprise des supports, ouverture bloquée, évacuation en déchetterie et fournitures. Ne pas cumuler avec la dépose, la pose des rails ou le réglage du même ensemble déjà compris.",
  rentabilite: "🟠 À adapter",
  tags: ["placard", "porte coulissante", "vantaux", "rail", "roulement à billes", "anti-déraillement", "remplacement"]
}),
p("BRI-SERRURE-ENCASTREE-REMPL", "Bricolage / Menuiserie légère", "Remplacement d’une serrure encastrée de porte intérieure", "u", 1, [
  "Dépose des poignées si nécessaire et de la serrure encastrée défectueuse sur porte ouverte.",
  "Pose d’une serrure compatible avec l’axe, l’entraxe et la têtière existants ; adaptations mineures de la gâche si nécessaire.",
  "Remontage des poignées et essais du pêne, de la fermeture et du verrouillage selon le modèle."
], {
  conditions: "Base sur porte intérieure ouverte et accessible, pour remplacement compatible sans reprise importante de la mortaise. Fonction, axe, entraxe, carré et dimensions de têtière à vérifier avant commande. Hors ouverture de porte bloquée, réparation du bois, remplacement des poignées, peinture et fournitures. Ne pas cumuler avec un réglage déjà compris.",
  tags: ["serrure", "encastrée", "à larder", "porte intérieure", "chambre", "pêne", "remplacement"]
}),


// Fermetures grillagées et équipements muraux : dimensions et modèles au devis.
p("EXT-FERMETURE-GRILLAGE-SUR-MESURE", "Extérieur / Métal", "Pose d’une fermeture grillagée sur mesure", "u", 3, [
  "Relevé des dimensions et préparation ; découpe et ajustement du panneau grillagé et des supports latéraux.",
  "Ébavurage et protection anticorrosion des coupes ; pose des supports et fixation soignée du panneau.",
  "Réglage de l’aplomb, contrôle de la tenue et nettoyage de la zone d’intervention."
], {
  conditions: "Base pour une petite fermeture fixe sur supports existants sains et accessibles. Dimensions, type de grillage et supports à préciser au devis ; temps à adapter. Hors fabrication soudée d’un cadre complet, ouvrant, peinture complète, reprise de maçonnerie, moyens d’accès spécifiques et fournitures. Ne pas cumuler avec la pose des mêmes panneaux ou supports déjà comprise dans une autre prestation.",
  rentabilite: "🟠 À adapter",
  tags: ["grillage", "fermeture", "sur mesure", "panneau rigide", "cornière", "fixation"]
}),
p("BRI-POUBELLE-MURALE-POS", "Bricolage / Menuiserie légère", "Pose d’une poubelle murale", "u", 1, [
  "Repérage de l’emplacement en préservant les passages et l’ouverture des portes.",
  "Perçage du support adapté et pose des fixations ; installation du support et de la poubelle.",
  "Contrôle de la tenue et du fonctionnement du système de vidage ; nettoyage de la zone."
], {
  conditions: "Pour une poubelle murale de dimensions courantes sur support sain et accessible. Modèle et capacité à préciser au devis. Hors dépose, reprise du support, création de poteau, poubelle, fixations et autres fournitures. Ne pas cumuler avec la pose du même équipement déjà comprise dans une autre prestation.",
  tags: ["poubelle", "corbeille", "murale", "demi-lune", "équipement", "extérieur"]
}),


// Réseaux d’eau : prestations générales, quantités et dimensions au devis.
p("MAC-TRAVERSEE-PAROI-RESEAU", "Maçonnerie légère", "Création d’un passage de réseau à travers une paroi", "u", 1.1, ["Repérage de la zone et perçage adapté à la paroi après contrôle de l’absence de réseaux.","Mise en place d’un fourreau pour le passage prévu.","Rebouchage périphérique et finition extérieure étanche adaptée au support."], { conditions: "Diamètre, épaisseur et matériau à préciser au devis. Pour perçage courant sans atteinte structurelle. Hors carottage spécialisé, béton armé, peinture et reprise complète du revêtement. Fournitures séparées.", rentabilite: "🟠 À adapter", tags: ["réseau d’eau","Création d’un passage de réseau à travers une paroi"] }),

p("PLOMB-PIQUAGE-ALIMENTATION", "Plomberie / Sanitaires", "Raccordement d’une alimentation sur réseau existant accessible", "u", 0.5, ["Coupure de l’eau et préparation du point de raccordement accessible.","Raccordement sur nourrice ou canalisation existante compatible.","Contrôle local du raccordement."], { conditions: "Pour un raccordement simple accessible. Hors vanne facturée séparément, modification lourde, réseau encastré et fournitures. Ne pas cumuler avec un raccordement déjà inclus.", rentabilite: "🟠 À adapter", tags: ["réseau d’eau","Raccordement d’une alimentation sur réseau existant accessible"] }),

p("PLOMB-VANNE-ARRET", "Plomberie / Sanitaires", "Pose d’une vanne d’arrêt sur canalisation accessible", "u", 0.25, ["Préparation des raccords compatibles avec la canalisation.","Pose de la vanne d’arrêt, avec purge si prévue au devis.","Contrôle de la manœuvre et du raccordement."], { conditions: "Par vanne sur canalisation préparée et accessible. Diamètre, modèle et purge à préciser au devis. Hors création d’accès, modification lourde et fournitures. Ne pas cumuler avec une vanne déjà incluse.", rentabilite: "🟠 À adapter", tags: ["réseau d’eau","Pose d’une vanne d’arrêt sur canalisation accessible"] }),

p("PLOMB-CANALISATION-TRANCHEE", "Plomberie / Sanitaires", "Pose d’une canalisation d’eau en tranchée préparée", "ml", 0.04, ["Contrôle visuel du fond de pose préparé et du parcours.","Déroulage et mise en place de la canalisation adaptée à l’usage prévu.","Positionnement des extrémités pour les raccordements."], { conditions: "Longueur, matériau, diamètre, pression et conditions de protection à préciser au devis. Tranchée accessible, fond de pose adapté et profondeur suffisante pour le site. Hors terrassement, lit de pose à créer, remblaiement, raccords terminaux, grillage avertisseur et fournitures, à chiffrer selon répartition convenue.", rentabilite: "🟠 À adapter", tags: ["réseau d’eau","Pose d’une canalisation d’eau en tranchée préparée"] }),

p("PLOMB-REGARD-VISITE", "Plomberie / Sanitaires", "Pose d’un regard de visite pour réseau d’eau", "u", 0.75, ["Présentation du regard dans une réservation préparée.","Mise à niveau et adaptation des passages de canalisations.","Pose du couvercle et contrôle de l’accès aux raccordements."], { conditions: "Dimensions et classe du couvercle à adapter à l’emplacement. Pour petit regard préfabriqué sur assise préparée et stable. Hors terrassement, dalle ou ouvrage maçonné, vannes, raccordements, remblaiement et fournitures.", rentabilite: "🟠 À adapter", tags: ["réseau d’eau","Pose d’un regard de visite pour réseau d’eau"] }),

p("PLOMB-DERIVATION-ATTENTE", "Plomberie / Sanitaires", "Création d’une dérivation avec sortie bouchonnée en attente", "u", 0.25, ["Pose d’une dérivation sur canalisation accessible préparée.","Réalisation d’une sortie bouchonnée pour raccordement ultérieur.","Repérage de l’attente et contrôle local du raccordement."], { conditions: "Diamètre et destination à préciser au devis. Hors vanne supplémentaire, prolongement de réseau, branchement du futur équipement et fournitures. Attente courte et accessible, implantation à valider.", rentabilite: "🟠 À adapter", tags: ["réseau d’eau","Création d’une dérivation avec sortie bouchonnée en attente"] }),

p("PLOMB-ROBINET-PUISAGE-REMONTEE", "Plomberie / Sanitaires", "Pose d’un robinet de puisage avec remontée apparente", "u", 1, ["Pose et fixation d’une courte remontée de canalisation sur support existant adapté.","Installation du robinet de puisage et de la protection contre les retours d’eau adaptée à l’usage.","Contrôle des fixations et du fonctionnement."], { conditions: "Hauteur, longueur, protection contre le gel et type de robinet à préciser au devis. Hors création de potelet ou massif, terrassement, alimentation amont, vanne séparée et fournitures. Ne pas cumuler avec la pose d’un robinet déjà incluse.", rentabilite: "🟠 À adapter", tags: ["réseau d’eau","Pose d’un robinet de puisage avec remontée apparente"] }),

p("PLOMB-ESSAI-RESEAU-EAU", "Plomberie / Sanitaires", "Mise en eau et contrôle d’un réseau d’eau créé ou modifié", "forfait", 0.3, ["Remplissage progressif et rinçage du tronçon concerné.","Contrôle sous pression de service des raccordements accessibles avant fermeture ou remblaiement.","Essais des organes de coupure et points de puisage."], { conditions: "Pour petit réseau accessible, hors recherche de fuite destructive et essai instrumenté spécifique. Une seule fois par ensemble de travaux ; ne pas cumuler avec un essai global déjà inclus. Fournitures séparées.", rentabilite: "🟠 À adapter", tags: ["réseau d’eau","Mise en eau et contrôle d’un réseau d’eau créé ou modifié"] }),

// Prestations générales : ouvertures, évacuations et accès techniques.
p(
  "MAC-OUVERTURE-CLOISON-LOCAL",
  "Maçonnerie légère",
  "Création d’une ouverture localisée dans une cloison non porteuse",
  "u",
  1.5,
  ["Repérage et protection locale ; traçage de l’ouverture après contrôle de la zone.", "Découpe et dépose contrôlée de la partie de cloison nécessaire à l’accès ou à la réservation.", "Régularisation courante des bords et regroupement des gravats."],
  { conditions: "Pour petite ouverture dans une cloison non porteuse en matériau courant, sans réseau dans la zone de découpe. Dimensions, épaisseur et matériau à préciser au devis. Hors mur porteur, béton armé, linteau, déplacement des réseaux, fermeture, peinture et évacuation en déchèterie. Ne pas cumuler avec une dépose facturée pour la même zone.", rentabilite: "🟠 À adapter", tags: ["ouverture", "cloison", "brique", "réservation", "accès technique", "découpe"] }
),

p(
  "PLOMB-EVAC-CREATION",
  "Plomberie / Sanitaires",
  "Création d’une évacuation sanitaire sur réseau existant",
  "u",
  2.5,
  ["Repérage du parcours et contrôle de la compatibilité du réseau existant accessible.", "Pose et fixation de la canalisation d’évacuation ; réalisation du raccordement adapté au réseau existant.", "Essais d’écoulement et contrôle d’étanchéité des raccordements."],
  { conditions: "Pour un parcours court et accessible : longueur, diamètre, pente et point de raccordement à préciser au devis après contrôle. Compatibilité du réseau et ventilation à vérifier avant intervention. Hors ouverture de paroi, terrassement, réseau encastré, dépose et repose d’équipement sanitaire, siphon, pose de l’appareil et fournitures. Ne pas cumuler avec un raccordement déjà compris pour les mêmes travaux.", rentabilite: "🟠 À adapter", tags: ["évacuation", "sanitaire", "PVC", "raccordement", "piquage", "canalisation", "lavabo", "évier", "WC"] }
),

p(
  "BRI-TRAPPE-VISITE-SUR-MESURE",
  "Bricolage / Menuiserie légère",
  "Fabrication et pose d’une trappe de visite sur mesure",
  "u",
  2.5,
  ["Prise de mesures de l’ouverture préparée ; fabrication et fixation d’un cadre adapté au support.", "Découpe et pose d’un panneau démontable avec système de maintien accessible.", "Ajustements, finitions périphériques courantes et contrôle de l’accès aux équipements."],
  { conditions: "Pour une petite trappe simple sur ouverture préparée : dimensions, matériau, finition et système de fermeture à préciser au devis. Hors création de l’ouverture, peinture, carrelage, fournitures et exigence particulière de résistance au feu, d’isolation ou d’étanchéité. Une trappe prête à poser ou une fabrication complexe nécessite un ajustement du temps.", rentabilite: "🟠 À adapter", tags: ["trappe", "visite", "accès", "cadre", "panneau démontable", "sur mesure", "menuiserie"] }
),

// ================= INTERVENTION GLOBALE - TEMPS MANUEL =================
p(
  "BRI-REMISE-ETAT-LOCAUX-MOBILIER",
  "Bricolage / Menuiserie légère",
  "Remise en état et entretien des locaux et du mobilier",
  "forfait",
  0,
  [
    "Les travaux de réparation, de remise en état et d’entretien prévus au devis sont les suivants :",
    "-",
    "Certaines fournitures, notamment (à préciser), sont fournies par le client, comme convenu avec celui-ci.",
  ],
  {
    prixFixe: 0,
    action: "Renseigner le temps et la pénibilité. Saisir les fournitures séparément dans le devis.",
    conditions: "Travaux compris et éléments fournis par le client à préciser dans les détails de chaque devis. Fournitures prévues intégrées au prix du forfait, sans double comptage. Toute prestation supplémentaire fera l'objet d'un accord chiffré préalable.",
    rentabilite: "🟠 Temps et fournitures à renseigner",
    typeTravaux: "main_oeuvre",
    tags: ["multiservice", "entretien", "remise en état", "locaux", "mobilier", "temps manuel", "forfait", "fournitures incluses"],
  }
),
// ================= NETTOYAGE =================
p("NET-FIN-CHANTIER",
"Nettoyage",
"Nettoyage de fin de chantier / remise en état",
"m²",
0.06,
[

  "Dépoussiérage et nettoyage des surfaces accessibles",

  "Nettoyage courant des sols et équipements concernés",

  "Contrôle et remise en ordre de la zone",

],
{ conditions:
"Hors gros gravats et nettoyage spécialisé. Minimum chantier applicable.",
tags:
["nettoyage",
"fin chantier"]
}),

p("NET-VITRAGE",
"Nettoyage",
"Nettoyage de vitrages",
"m²",
0.05,
[

  "Nettoyage des faces accessibles prévues au devis",

  "Essuyage et contrôle visuel de finition",

],
{ conditions:
"Hors travail en hauteur ou accès nécessitant un moyen spécifique.",
tags:
["vitre",
"vitrage"]
}),

p("NET-LOGEMENT",
"Nettoyage",
"Nettoyage / ménage de logement",
"h",
1,
[

  "Entretien courant des surfaces prévues",

  "Nettoyage des équipements accessibles",

  "Remise en ordre de fin d’intervention",

],
{ conditions:
"Temps minimum et niveau de remise en état à préciser selon le logement.",
tags:
["ménage",
"logement"]
}),

p("NET-EQUIPEMENT-LOCAL",
"Nettoyage",
"Nettoyage localisé d’un équipement intérieur",
"u",
0.3,
[

  "Nettoyage manuel des salissures sur les surfaces accessibles",

  "Essuyage et contrôle visuel de finition",

],
{ conditions:
"Pour une intervention localisée sur un équipement existant. Hors démontage, décapage, traitement spécialisé ou remise en peinture.",
tags:
["nettoyage",
"équipement",
"radiateur",
"salissures",
"entretien"]
}),
// ================= DEBARRAS =================
p("DEB-ENCOMBRANTS",
"Débarras",
"Débarras et manutention d’encombrants",
"m³",
0.5,
[

  "Manutention des encombrants prévus au devis",

  "Regroupement et chargement",

],
{ conditions:
"Accès, étages, poids et volume à contrôler avant devis. Hors frais de déchèterie.",
rentabilite:
"🟠 À contrôler",
tags:
["débarras",
"encombrants"]
}),

p("DEB-TRI",
"Débarras",
"Tri et mise en sac",
"h",
1,
[

  "Tri des déchets ou éléments concernés",

  "Mise en sacs ou regroupement pour évacuation",

],
{ tags:
["tri",
"sac"]
}),

p("DEB-DECHETTERIE",
"Débarras",
"Transport / évacuation en déchèterie",
"forfait",
2.5,
[

  "Chargement des déchets préparés",

  "Transport vers une filière adaptée",

  "Déchargement et retour",

],
{ prixFixe:
80,
conditions:
"Forfait de base hors frais exceptionnels de traitement et hors volume important.",
rentabilite:
"🟠 À adapter",
typeTravaux:
"deplacement",
tags:
["déchèterie",
"transport"]
}),

p("DEB-GRAVATS",
"Débarras",
"Manutention et évacuation de gravats",
"m³",
2.5,
[

  "Manutention et chargement des gravats",

  "Évacuation vers une filière adaptée",

], { prixFixe: 80,
conditions: "Prix indicatif par m³ à ajuster selon poids, accès, distance et coût de traitement.", rentabilite:
"🟠 À adapter", tags:
["gravats", "évacuation"]
}),
// ================= SOLS =================
p("SOL-DEPOSE",
"Sols",
"Dépose d’un revêtement de sol souple ou flottant",
"m²",
0.14,
[

  "Dépose du revêtement existant",

  "Retrait des éléments non adhérents accessibles",

  "Regroupement des déchets",

],
{ conditions:
"Hors dépose collée difficile et hors évacuation en déchèterie.",
tags:
["sol",
"dépose"]
}),

p("SOL-PREP-MECA",
"Sols",
"Préparation mécanique d’un support de sol",
"m²",
0.18,
[

  "Grattage ou ponçage localisé du support",

  "Retrait des résidus non adhérents",

  "Aspiration et préparation avant finition",

],
{ conditions:
"Niveau de préparation à adapter à l’état réel du support.",
tags:
["sol",
"préparation",
"ponçage",
"colle"]
}),

p("SOL-RAGREAGE",
"Sols",
"Ragréage autolissant du support",
"m²",
0.22,
[
  "Contrôle et dépoussiérage du support ; application du primaire adapté si prévu.",
  "Mise en œuvre du ragréage autolissant.",
  "Contrôle de la planéité après séchage.",
],
{ conditions:
"Épaisseur courante. Hors reprise structurelle, forte épaisseur ou support très dégradé.",
tags:
["ragréage",
"sol"]
}),

p("SOL-SOUS-COUCHE",
"Sols",
"Pose d’une sous-couche / pare-vapeur",
"m²",
0.06,
[

  "Déroulage et pose de la sous-couche",

  "Découpes et raccords courants",

],
{ tags:
["sous couche",
"pare vapeur"]
}),

p("SOL-FLOTTANT",
"Sols",
"Pose d’un revêtement de sol flottant",
"m²",
0.22,
[
  "Implantation du sens de pose ; pose flottante du revêtement.",
  "Découpes et jeux périphériques.",
  "Finitions courantes.",
],
{ conditions:
"Support prêt. Minimum chantier applicable pour petite surface.",
tags:
["parquet",
"stratifié",
"flottant"]
}),

p("SOL-PARQUET-COLLE",
"Sols",
"Pose d’un parquet massif collé",
"m²",
0.45,
[

  "Implantation et préparation de la pose",

  "Encollage et pose du parquet",

  "Découpes et ajustements périphériques",

],
{ conditions:
"Support prêt et compatible. Hors fourniture de colle et reprise du support.",
rentabilite:
"🟠 À contrôler",
tags:
["parquet",
"massif",
"collé"]
}),

p("SOL-PVC-CLIP",
"Sols",
"Pose d’un sol PVC clipsable",
"m²",
0.25,
[

  "Implantation du sens de pose",

  "Pose des lames ou dalles clipsables",

  "Découpes et ajustements périphériques",

],
{ conditions:
"Support prêt. Hors ragréage.",
tags:
["PVC",
"vinyle",
"clipsable"]
}),

p("SOL-PVC-COLLE",
"Sols",
"Pose d’un sol PVC collé",
"m²",
0.3,
[
  "Implantation du revêtement ; encollage et pose.",
  "Découpes et marouflage.",
  "Finitions périphériques.",
],
{ conditions:
"Support plan, propre et prêt. Hors ragréage.",
tags:
["PVC",
"vinyle",
"collé"]
}),

p("SOL-MOQUETTE",
"Sols",
"Pose d’une moquette",
"m²",
0.2,
[

  "Implantation et découpe du revêtement",

  "Pose selon le système prévu",

  "Finitions périphériques",

],
{ conditions:
"Support prêt. Hors préparation lourde.",
tags:
["moquette"]
}),

p("SOL-ROULEAU",
"Sols",
"Pose d’un revêtement souple en rouleau",
"m²",
0.22,
[

  "Implantation et découpe du revêtement",

  "Pose et ajustement",

  "Finitions périphériques",

],
{ conditions:
"Support prêt. Hors préparation lourde.",
tags:
["lino",
"rouleau",
"souple"]
}),

p("SOL-PLINTHE-DEPOSE",
"Sols",
"Dépose de plinthes existantes",
"ml",
0.08,
[

  "Dépose soignée des plinthes existantes",

  "Retrait des résidus de fixation non adhérents",

  "Regroupement des éléments déposés",

],
{ conditions:
"Hors réparation importante du support et hors évacuation en déchèterie.",
tags:
["plinthe",
"dépose"]
}),

p("SOL-PLINTHE-BOIS",
"Sols",
"Pose de plinthes bois / MDF / PVC",
"ml",
0.13,
[

  "Mesure et découpe des plinthes",

  "Pose et fixation",

  "Raccords et finitions courantes",

],
{ conditions:
"Angles et supports courants.",
tags:
["plinthe",
"MDF",
"PVC",
"bois"]
}),

p("SOL-PLINTHE-CARR",
"Sols",
"Pose de plinthes carrelées",
"ml",
0.26,
[

  "Découpe et implantation des plinthes",

  "Pose collée",

  "Réalisation des joints courants",

],
{ tags:
["plinthe",
"carrelage"]
}),

p("SOL-PLINTHE-REFIX",
"Sols",
"Reprise de fixation de plinthes existantes",
"ml",
0.25,
[

  "Nettoyage localisé des surfaces de collage accessibles",

  "Recollage, maintien et contrôle de la fixation",

],
{ conditions:
"Pour plinthes existantes réutilisables et support sain. Hors remplacement, fabrication, reprise importante du mur ou finition de peinture.",
tags:
["plinthe",
"recollage",
"refixation",
"réparation"]
}),

p("SOL-PONCAGE-PARQUET",
"Sols",
"Ponçage d’un parquet bois",
"m²",
0.25,
[

  "Ponçage mécanique du parquet",

  "Passes adaptées à l’état du bois",

  "Aspiration des poussières",

],
{ conditions:
"Location de matériel spécifique et abrasifs à chiffrer séparément si nécessaire.",
tags:
["parquet",
"ponçage"]
}),

p("SOL-FINITION-PARQUET",
"Sols",
"Application d’une finition sur parquet",
"m²",
0.18,
[

  "Préparation légère avant finition",

  "Application de la finition prévue",

  "Égrenage intermédiaire si nécessaire",

],
{ conditions:
"Produit et nombre de couches à préciser dans le devis.",
tags:
["parquet",
"huile",
"vernis"]
}),

p("SOL-DECOUPE-CPLX",
"Sols",
"Découpes complexes / adaptations particulières",
"forfait",
1.5,
[

  "Repérage des contraintes",

  "Découpes ou ajustements spécifiques prévus au devis",

], { conditions: "Forfait à ajuster selon nombre d’obstacles et complexité.",
rentabilite: "🟠 À adapter", tags:
["découpe", "complexe"]
}),
// ================= CARRELAGE / FAIENCE =================
p("CAR-DEPOSE",
"Carrelage / Faïence",
"Dépose de carrelage ou faïence",
"m²",
0.5,
[

  "Dépose du revêtement existant",

  "Grattage des résidus non adhérents",

  "Regroupement des gravats",

],
{ conditions:
"Hors évacuation et hors remplacement complet du support.",
tags:
["carrelage",
"faïence",
"dépose"]
}),

p("CAR-PREP",
"Carrelage / Faïence",
"Préparation simple du support avant carrelage",
"m²",
0.18,
[

  "Nettoyage et contrôle du support",

  "Reprises localisées courantes",

  "Dépoussiérage avant pose",

],
{ conditions:
"Hors ragréage important ou reprise complète du support.",
tags:
["carrelage",
"support"]
}),

p("CAR-SOL",
"Carrelage / Faïence",
"Pose de carrelage au sol",
"m²",
0.55,
[

  "Implantation et calepinage courant",

  "Pose collée du carrelage",

  "Découpes et ajustements courants",

],
{ conditions:
"Support prêt. Hors calepinage complexe et grands formats difficiles.",
tags:
["carrelage",
"sol"]
}),

p("CAR-COMPLEXE",
"Carrelage / Faïence",
"Pose de carrelage avec calepinage complexe",
"m²",
0.85,
[

  "Étude et implantation du calepinage",

  "Pose du revêtement",

  "Découpes et ajustements complexes",

],
{ conditions:
"Motifs, diagonales, nombreux angles ou contraintes particulières.",
rentabilite:
"🟠 À contrôler",
tags:
["carrelage",
"diagonale",
"calepinage"]
}),

p("CAR-FAIENCE",
"Carrelage / Faïence",
"Pose de faïence murale",
"m²",
0.65,
[

  "Implantation et calepinage courant",

  "Pose collée de la faïence",

  "Découpes et finitions courantes",

],
{ conditions:
"Hors étanchéité sous carrelage et hors reprise importante du support.",
tags:
["faïence",
"mur"]
}),

p("CAR-JOINT",
"Carrelage / Faïence",
"Réalisation des joints de carrelage / faïence",
"m²",
0.15,
[

  "Préparation et nettoyage des joints",

  "Application du mortier de jointoiement",

  "Nettoyage des parements",

],
{ tags:
["joint",
"carrelage",
"faïence"]
}),

p("CAR-ETANCH",
"Carrelage / Faïence",
"Protection à l’eau sous carrelage",
"m²",
0.25,
[

  "Application du primaire adapté au support",

  "Pose des bandes d’étanchéité aux points singuliers",

  "Application du système de protection à l’eau",

],
{ conditions:
"Selon prescriptions du système retenu et temps de séchage.",
tags:
["SPEC",
"étanchéité"]
}),

p("CAR-SILICONE",
"Carrelage / Faïence",
"Réalisation de joints silicone de finition",
"ml",
0.08,
[

  "Préparation et dégraissage des zones concernées",

  "Application du joint silicone",

  "Lissage et nettoyage de finition",

],
{ tags:
["silicone",
"joint"]
}),

p(
  "CAR-SILICONE-REMPLACEMENT",
  "Carrelage / Faïence",
  "Remplacement de joints silicone existants (dépose et pose)",
  "ml",
  0.35,
  [
    "Dépose des anciens joints silicone et retrait des résidus.",
    "Nettoyage, dégraissage et préparation des supports avant application.",
    "Application d’un nouveau joint silicone adapté au support, lissage et nettoyage de finition.",
  ],
  {
    conditions: "Pour des joints apparents et accessibles sur supports sains et stables. Hors démontage d’équipement, réparation du support, reprise de l’étanchéité sous revêtement et fournitures. Respecter le délai de remise en service indiqué par le fabricant. Ne pas cumuler avec une autre prestation couvrant les mêmes joints.",
    action: "Renseigner la longueur totale des joints remplacés. Adapter le temps selon l’accès et la difficulté de dépose. Compter les fournitures séparément.",
    tags: ["silicone", "joint", "remplacement", "dépose", "douche", "baignoire", "évier", "vasque", "plan de travail", "crédence"],
  }
),

// ================= PLACO =================

p(
  "PLAC-FAUX-PLAFOND-DEPOSE",
  "Placo",
  "Dépose de dalles de faux plafond démontables",
  "u",
  0.1,

    [
  "Mise en place d’un accès adapté à la hauteur du plafond",
  "Dépose soigneuse des dalles existantes",
  "Regroupement des dalles déposées sans détérioration de l’ossature",

  ],
  {
    conditions:
      "Pour dalle démontable sur ossature apparente existante et conservée. Hors intervention sur l’ossature, l’isolation, les réseaux ou les équipements présents dans le plénum.",
    tags: ["faux plafond", "plafond démontable", "dalle", "dépose"],
  }
),

p(
  "PLAC-FAUX-PLAFOND-POSE",
  "Placo",
  "Pose de dalles de faux plafond sur ossature existante",
  "u",
  0.15,
 [
  "Contrôle visuel de l’ossature et des emplacements",
  "Présentation et mise en place des dalles neuves",
  "Ajustement et contrôle de l’alignement avec les dalles conservées",
],
  {
    conditions:
      "Pour dalle standard à bord droit posée sur ossature apparente existante en bon état. Hors fourniture, reprise d’ossature et découpe pour équipement encastré.",
    tags: [
      "faux plafond",
      "plafond démontable",
      "dalle",
      "pose",
      "remplacement",
    ],
  }
),

p(
  "PLAC-FAUX-PLAFOND-SPOT",
  "Placo",
  "Découpes de dalles de faux plafond pour spots encastrés",
  "u",
  0.35,
  [
  "Repérage et traçage des emplacements des spots existants ; réalisation des découpes circulaires dans les dalles neuves.",
  "Dépose et repose des spots encastrés existants.",
  "Contrôle de leur bonne tenue après remise en place.",
],
  {
    conditions:
      "Pour repose du spot existant sur alimentation existante, sans création de point lumineux, modification du câblage ni remplacement du luminaire.",
    tags: [
      "faux plafond",
      "dalle",
      "découpe",
      "spot",
      "luminaire encastré",
    ],
  }
),

p(
  "PLAC-FAUX-PLAFOND-EVAC",
  "Placo",
  "Conditionnement et évacuation légère de dalles de faux plafond",
  "forfait",
  0.45,
  [
    "Conditionnement des dalles déposées",
    "Chargement et évacuation d’une petite quantité de déchets",
    "Nettoyage courant de la zone d’intervention",
  ],
  {
    conditions:
      "Forfait réservé à une petite quantité de dalles légères pouvant être évacuée sans trajet spécifique. Pour un volume important ou une déchèterie dédiée, utiliser la prestation d’évacuation adaptée.",
    rentabilite: "🟠 À adapter",
    tags: [
      "faux plafond",
      "dalle",
      "déchets",
      "évacuation",
      "nettoyage",
    ],
  }
),

p("PLAC-OSSATURE",
"Placo",
"Pose d’une ossature métallique légère",
"m²",
0.45,
[

  "Traçage et implantation",

  "Pose de l’ossature métallique",

],
{ conditions:
"Travaux non structurels. Hauteur et configuration courantes.",
rentabilite:
"🟠 À contrôler",
tags:
["placo",
"ossature"]
}),

p("PLAC-PLAQUE",
"Placo",
"Pose de plaques de plâtre",
"m²",
0.35,
[

  "Découpe et présentation des plaques",

  "Pose et fixation sur support prévu",

],
{ conditions:
"Hors bandes, peinture et renforts spécifiques.",
tags:
["placo",
"BA13"]
}),

p("PLAC-DOUBLAGE",
"Placo",
"Pose d’un doublage isolant léger",
"m²",
0.55,
[

  "Mise en place de l’isolant prévu",

  "Pose du parement associé",

],
{ conditions:
"Travaux intérieurs non structurels. Composition à préciser au devis.",
rentabilite:
"🟠 À contrôler",
tags:
["placo",
"isolant",
"doublage"]
}),

p("PLAC-BANDES",
"Placo",
"Réalisation des bandes et joints",
"m²",
0.4,
[

  "Pose des bandes",

  "Passes d’enduit nécessaires",

  "Ponçage de finition courant",

],
{ conditions:
"Hors reprise de plaques mal posées et hors peinture.",
tags:
["placo",
"bandes",
"joints"]
}),

p("PLAC-REPARATION",
"Placo",
"Réparation locale d’une plaque de plâtre",
"u",
2,
[
  "Découpe de la zone endommagée si nécessaire ; mise en place d’un renfort léger.",
  "Pose de la pièce de réparation.",
  "Reprise locale des joints.",
], { conditions: "Petite réparation non structurelle. Taille à préciser au devis.",
tags: ["placo",
"réparation"] }),
// ================= PEINTURE =================
p("PEINT-PROT",
"Peinture",
"Protection et préparation du chantier",
"forfait",
1.5,
[

  "Protection des sols, équipements et zones conservées",

  "Mise en place et préparation du chantier",

],
{ tags:
["chantier", "préparation", "protection"]
}),

p("PEINT-PREP-LEG",
"Peinture",
"Préparation légère d’un support avant peinture",
"m²",
0.1,
[

  "Grattage léger des parties non adhérentes",

  "Rebouchages ponctuels",

  "Ponçage et dépoussiérage",

],
{ conditions:
"Pour support globalement sain.",
tags:
["peinture",
"préparation"]
}),

p("PEINT-PREP-RENF",
"Peinture",
"Préparation renforcée / reprise d’un support",
"m²",
0.35,
[

  "Grattage des parties non adhérentes",

  "Rebouchage et reprise des défauts",

  "Ponçage et dépoussiérage avant finition",

],
{ conditions:
"Hors reprise structurelle ou traitement de la cause d’une infiltration active.",
tags:
["peinture",
"reprise",
"enduit"]
}),

p("PEINT-RATISSAGE",
"Peinture",
"Ratissage complet et ponçage",
"m²",
0.4,
[

  "Application d’un enduit de ratissage",

  "Ponçage après séchage",

  "Dépoussiérage avant mise en peinture",

],
{ tags:
["ratissage",
"enduit",
"ponçage"]
}),

p("PEINT-PRIMAIRE",
"Peinture",
"Application d’un primaire d’accrochage",
"m²",
0.08,
[

  "Préparation légère du support",

  "Application du primaire adapté",

],
{ conditions:
"Produit à adapter à la nature du support.",
tags:
["primaire",
"accrochage"]
}),

p("PEINT-ISOLANT",
"Peinture",
"Application d’un primaire isolant / bloqueur de taches",
"m²",
0.12,
[

  "Préparation locale du support",

  "Application du primaire isolant adapté",

  "Blocage des taches ou remontées compatibles avec le produit retenu",

],
{ conditions:
"Hors traitement de la cause d’une humidité ou infiltration active.",
tags:
["primaire",
"tache",
"isolant"]
}),

p(
  "PEINT-FACADE-PREP-LEG",
  "Peinture",
  "Nettoyage et préparation légère d’une façade",
  "m²",
  0.1,
  [
    "Brossage et nettoyage courant du support extérieur",
    "Grattage localisé des parties non adhérentes",
    "Dépoussiérage et préparation avant mise en peinture",
  ],
  {
    conditions:
      "Pour façade globalement saine et accessible. Hors nettoyage haute pression, traitement curatif important des mousses, réparation de fissures, reprise d’enduit et traitement d’une humidité active.",
    tags: [
      "peinture",
      "façade",
      "mur extérieur",
      "crépi",
      "nettoyage",
      "préparation",
    ],
  }
),

p(
  "PEINT-EXT-NET-HP",
  "Peinture",
  "Nettoyage haute pression d’un support maçonné extérieur",
  "m²",
  0.1,
  [
  "Protection courante des éléments situés à proximité ; nettoyage à haute pression adapté à la résistance du support.",
  "Élimination des salissures, dépôts et parties faiblement adhérentes.",
  "Rinçage et contrôle visuel du support avant séchage.",
],
  {
    conditions:
      "Pour support maçonné extérieur sain, accessible et compatible avec un nettoyage haute pression. Hors traitement curatif important des mousses, réparation de fissures, reprise d’enduit, récupération des eaux souillées et traitement d’une humidité active. Mise en peinture réalisée après séchage suffisant du support.",
    rentabilite: "🟠 À contrôler",
    tags: [
      "peinture",
      "extérieur",
      "façade",
      "murette",
      "mur extérieur",
      "nettoyage haute pression",
      "préparation",
    ],
  }
),

p(
  "PEINT-FACADE-1C",
  "Peinture",
  "Mise en peinture d’une façade - 1 couche",
  "m²",
  0.15,
  [
  "Application d’une couche de peinture extérieure adaptée sur support préparé ; réalisation des réchampis autour des éléments conservés.",
  "Mise en peinture des faces, dessus et retours compris dans la surface indiquée.",
  "Contrôle et finitions courantes.",
],
  {
    conditions:
      "Support sec, sain et prêt à peindre. Protection générale, préparation, réparations, primaire spécifique et moyen d’accès particulier comptés séparément. Une couche supplémentaire rendue nécessaire par un changement important de teinte, une absorption irrégulière ou un défaut d’opacité sera comptée séparément.",
    tags: [
      "peinture",
      "façade",
      "mur extérieur",
      "crépi",
      "1 couche",
      "une couche",
    ],
  }
),

p(
  "PEINT-FACADE-2C",
  "Peinture",
  "Mise en peinture d’un support maçonné extérieur - 2 couches",
  "m²",
  0.28,
  [
  "Application d’une première couche de peinture extérieure adaptée sur support préparé ; respect du temps de séchage nécessaire.",
  "Application d’une deuxième couche de peinture extérieure ; réalisation des réchampis autour des éléments conservés.",
  "Mise en peinture des faces, dessus et retours compris dans la surface indiquée ; contrôle et finitions courantes.",
],
  {
    conditions:
      "Support sec, sain et prêt à peindre. Protection générale, nettoyage, réparations, primaire spécifique et moyen d’accès particulier comptés séparément. Une couche supplémentaire rendue nécessaire par un changement important de teinte, une absorption irrégulière ou un défaut d’opacité sera comptée séparément.",
    tags: [
      "peinture",
      "extérieur",
      "façade",
      "murette",
      "mur extérieur",
      "crépi",
      "2 couches",
      "deux couches",
    ],
  }
),

p(
  "PEINT-MURS",
  "Peinture",
  "Mise en peinture des murs - 1 couche",
  "m²",
  0.15,
  [
    "Application d’une couche de peinture murale sur support préparé",
    "Réalisation des réchampis",
    "Contrôle et finitions courantes",
  ],
  {
    conditions:
      "Support prêt à peindre. Protection générale, préparation, réparations et primaire spécifique comptés séparément.",
    tags: [
      "peinture",
      "mur",
      "1 couche",
      "une couche",
    ],
  }
),

p(
  "PEINT-MURS-2C",
  "Peinture",
  "Mise en peinture des murs - 2 couches",
  "m²",
  0.27,
  [
  "Application d’une première couche de peinture murale sur support préparé ; respect du temps de séchage nécessaire.",
  "Application d’une deuxième couche de peinture murale ; réalisation des réchampis.",
  "Contrôle et finitions courantes.",
],
  {
    conditions:
      "Support prêt à peindre. Protection générale, préparation, réparations et primaire spécifique comptés séparément.",
    tags: [
      "peinture",
      "mur",
      "2 couches",
      "deux couches",
    ],
  }
),

p(
  "PEINT-FINITION-PAILLETTES",
  "Peinture",
  "Réalisation d’une finition pailletée sur peinture murale",
  "m²",
  0.03,
  [
    "Incorporation des paillettes décoratives dans la couche de finition.",
    "Brassage régulier et application homogène sur la surface prévue.",
    "Contrôle visuel et finitions courantes.",
  ],
  {
    conditions:
      "À ajouter à la prestation de mise en peinture. Support prêt et accessible. Hors fourniture de la peinture et des paillettes, essai préalable, motif décoratif particulier et reprise complète en cas de rendu refusé après validation de l’échantillon.",
    tags: [
      "peinture",
      "mur",
      "paillette",
      "paillettes",
      "doré",
      "argenté",
      "décoratif",
      "finition",
    ],
  }
),

p(

 "PEINT-PLAFOND", "Peinture", "Mise en peinture d’un plafond - 1 couche", "m²", 0.25, [

   "Application d’une couche de peinture sur support préparé",

   "Réalisation des réchampis",

   "Contrôle et finitions courantes",

 ],

 {

   conditions:

     "Support prêt à peindre. Protection générale, préparation, réparations, primaire spécifique et travaux en grande hauteur comptés séparément.",

   tags: [

     "peinture",

     "plafond",

     "1 couche",

     "une couche",

   ],

 }

),

p(

 "PEINT-PLAFOND-2C", "Peinture", "Mise en peinture d’un plafond - 2 couches", "m²", 0.45, [
  "Application d’une première couche de peinture sur support préparé ; respect du temps de séchage nécessaire.",
  "Application d’une deuxième couche de peinture ; réalisation des réchampis.",
  "Contrôle et finitions courantes.",
],

 {

   conditions:

     "Support prêt à peindre. Protection générale, préparation, réparations, primaire spécifique et travaux en grande hauteur comptés séparément.",

   tags: [

     "peinture",

     "plafond",

     "2 couches",

     "deux couches",

   ],

 }

),

p(

 "PEINT-TOILE-PLAFOND-POS", "Peinture", "Pose d’une toile de rénovation au plafond", "m²", 0.45, [
  "Contrôle et préparation courante du support prêt à recevoir la toile ; encollage régulier du plafond.",
  "Pose, marouflage et ajustement de la toile de rénovation ; réalisation des découpes et raccords courants.",
  "Contrôle de l’adhérence et nettoyage de fin d’intervention.",
],

 {

   conditions:

     "Support sain, stable et accessible. Protection générale, dépose d’un ancien revêtement, préparation renforcée, traitement d’une infiltration, peinture de finition et travail en grande hauteur comptés séparément.",

   tags: [

     "peinture",

     "toile de rénovation",

     "toile tissée",

     "plafond",

     "pose",

   ],

 }

),

p(

 "PEINT-VOLET-BOIS-RENOV-2C", "Peinture", "Rénovation et mise en peinture d’un volet bois - 2 couches", "u", 3, [
  "Dépose du volet et installation sur une zone de travail adaptée ; grattage et ponçage des parties non adhérentes.",
  "Nettoyage et dépoussiérage du support ; application d’un primaire sur les parties mises à nu si nécessaire.",
  "Application de deux couches de peinture extérieure sur les deux faces et les chants ; repose du volet et contrôle de son fonctionnement.",
],

 {

   conditions:

     "Pour volet bois courant pouvant être déposé sans réparation de ses fixations. Hors décapage intégral, remplacement de lame ou ferrure, réparation importante du bois, fourniture de peinture et moyen d’accès spécifique.",

   rentabilite: "🟠 À contrôler",

   tags: [

     "peinture",

     "volet bois",

     "rénovation",

     "extérieur",

     "2 couches",

     "dépose repose",

   ],

 }

),

p(

 "MAC-ENCADREMENT-OUVERTURE-REP", "Maçonnerie légère", "Reprise maçonnée d’un encadrement d’ouverture", "ml", 1.15, [
  "Piquage et retrait des parties non adhérentes strictement nécessaires ; dépoussiérage et préparation du support.",
  "Rebouchage et reprise de l’encadrement au mortier adapté ; dressage des arêtes et raccord avec le support existant.",
  "Finition courante avant mise en peinture.",
],

 {

   conditions:

     "Pour reprise localisée autour d’une porte ou d’une fenêtre sur support maçonné sain. Hors reprise structurelle, linteau, infiltration active, ravalement complet, peinture de finition et moyen d’accès spécifique.",

   rentabilite: "🟠 À contrôler",

   tags: [

     "maçonnerie",

     "encadrement",

     "tableau extérieur",

     "fenêtre",

     "porte",

     "mortier",

     "façade",

   ],

 }

),

p(

 "PEINT-ENCADREMENT-EXT-2C", "Peinture", "Mise en peinture d’un encadrement extérieur - 2 couches", "ml", 0.35, [
  "Préparation légère et dépoussiérage de l’encadrement ; application d’une première couche de peinture extérieure adaptée.",
  "Respect du temps de séchage nécessaire ; application d’une deuxième couche de peinture.",
  "Réalisation des réchampis et finitions courantes.",
],

 {

   conditions:

     "Support sec, stabilisé et prêt à peindre. Protection générale, réparation du support, primaire spécifique, traitement d’une infiltration, ravalement complet et moyen d’accès spécifique comptés séparément.",

   tags: [

     "peinture",

     "extérieur",

     "encadrement",

     "fenêtre",

     "porte",

     "façade",

     "2 couches",

   ],

 }

),

p(

 "PEINT-BOIS-SURF", "Peinture", "Mise en peinture d’un support bois - 1 couche", "m²", 0.22,
[
  "Égrenage ou préparation légère du support bois ; dépoussiérage du support.",
  "Application d’une couche de finition.",
  "Contrôle et réalisation des finitions courantes.",
],

 {

   conditions:

     "Pour une surface bois régulière et accessible. Hors décapage, réparation importante et primaire spécifique, à compter séparément si nécessaire.",

   tags: [

     "peinture",

     "bois",

     "support bois",

     "surface bois",

     "1 couche",

     "une couche",

   ],

 }

),

p(

 "PEINT-BOIS-SURF-2C", "Peinture", "Mise en peinture d’un support bois - 2 couches", "m²",
0.38, [
  "Égrenage ou préparation légère du support bois ; dépoussiérage du support.",
  "Application d’une première couche de finition ; égrenage intermédiaire si nécessaire.",
  "Application d’une deuxième couche de finition ; contrôle et réalisation des finitions courantes.",
],

 {

   conditions:

     "Pour une surface bois régulière et accessible. Hors décapage, réparation importante et primaire spécifique, à compter séparément si nécessaire.",

   tags: [

     "peinture",

     "bois",

     "support bois",

     "surface bois",

     "2 couches",

     "deux couches",

   ],

 }

),

p(

 "PEINT-MENUISERIE", "Peinture", "Mise en peinture d’une boiserie ou menuiserie - 1 couche", "u",
1.25, [
  "Préparation légère et égrenage de la menuiserie ; dépoussiérage du support.",
  "Application d’une couche de finition.",
  "Réalisation des réchampis et finitions courantes.",
],

 {

   conditions:

     "Pour une menuiserie courante de dimensions standard. Temps à adapter selon les dimensions, le nombre de faces, les moulures, les reliefs et l’état du support. Hors décapage, réparation importante et primaire spécifique.",

   rentabilite: "🟠 À contrôler",

   tags: [

     "peinture",

     "porte",

     "boiserie",

     "menuiserie",

     "encadrement",

     "1 couche",

     "une couche",

   ],

 }

),

p(

 "PEINT-MENUISERIE-2C", "Peinture", "Mise en peinture d’une boiserie ou menuiserie - 2 couches", "u",
2.25, [
  "Préparation légère et égrenage de la menuiserie ; dépoussiérage du support.",
  "Application d’une première couche de finition ; égrenage intermédiaire si nécessaire.",
  "Application d’une deuxième couche de finition ; réalisation des réchampis et finitions courantes.",
],

 {

   conditions:

     "Pour une menuiserie courante de dimensions standard. Temps à adapter selon les dimensions, le nombre de faces, les moulures, les reliefs et l’état du support. Hors décapage, réparation importante et primaire spécifique.",

   rentabilite: "🟠 À contrôler",

   tags: [

     "peinture",

     "porte",

     "boiserie",

     "menuiserie",

     "encadrement",

     "2 couches",

     "deux couches",

   ],

 }

),

p("PEINT-ACRYLIQUE",
"Peinture",
"Réalisation d’un joint acrylique de finition",
"ml",
0.08,
[

  "Préparation des supports",

  "Application et lissage du joint acrylique",

], { tags: ["joint",
"acrylique"] }),
// ================= DECO =================
p("DECO-DEPOSE-MURAL",
"Déco",
"Dépose d’un revêtement mural",
"m²",
0.18,
[

  "Dépose du revêtement mural existant",

  "Grattage léger des résidus",

  "Nettoyage simple du support",

],
{ conditions:
"Hors colle très tenace et hors reprise lourde du support.",
tags:
["papier peint",
"revêtement mural",
"dépose"]
}),

p("DECO-POSE-MURAL",
"Déco",
"Pose d’un revêtement mural",
"m²",
0.3,
[
  "Préparation simple du support ; application de la colle si nécessaire.",
  "Pose du revêtement.",
  "Découpes et ajustements courants.",
],
{ conditions:
"Motifs à raccord ou revêtement technique : temps à adapter.",
tags:
["papier peint",
"revêtement mural"]
}),

p("DECO-PREP-LEG",
"Déco",
"Préparation légère d’un support mural",
"m²",
0.1,
[

  "Rebouchages ponctuels",

  "Ponçage et dépoussiérage",

],
{ tags:
["mur",
"préparation"]
}),

p("DECO-PREP-RENF",
"Déco",
"Préparation renforcée d’un support mural",
"m²",
0.35,
[

  "Grattage et reprise des défauts",

  "Enduit localisé ou généralisé selon état",

  "Ponçage et dépoussiérage",

],
{ tags:
["mur",
"préparation",
"enduit"]
}),
// ================= ELECTRICITE =================
  p("ELEC-DIAG",
"Électricité",
"Diagnostic simple d’un équipement électrique",
"forfait",
1.5,
[

  "Contrôle visuel de l’équipement et de ses connexions accessibles",

  "Essais simples de fonctionnement",

  "Identification d’une anomalie apparente",

],
{ conditions:
"Ne remplace pas un diagnostic réglementaire ni une recherche spécialisée sur circuit.",
tags:
["diagnostic",
"électrique"]
}),

p("ELEC-H",
"Électricité",
"Intervention électrique courante",
"h",
1,
[

  "Mise hors tension de la zone concernée",

  "Intervention sur appareillage existant",

  "Raccordement courant et essai",

],
{ conditions:
"Sur installation existante, sans création de circuit ni modification du tableau.",
tags:
["électricité",
"main d'œuvre"]
}),

p("ELEC-PRISE",
"Électricité",
"Remplacement d’une prise existante",
"u",
0.5,
[
  "Mise hors tension ; dépose de la prise existante.",
  "Pose et raccordement de la nouvelle prise.",
  "Essai de fonctionnement.",
],
{ conditions:
"Sur câblage existant en état et conforme à l’intervention prévue.",
tags:
["prise"]
}),

p("ELEC-INT",
"Électricité",
"Remplacement d’un interrupteur existant",
"u",
0.5,
[
  "Mise hors tension ; dépose de l’interrupteur existant.",
  "Pose et raccordement du nouvel appareillage.",
  "Essai de fonctionnement.",
],
{ tags:
["interrupteur"]
}),

p("ELEC-APP",
"Électricité",
"Remplacement d’un appareillage électrique existant",
"u",
0.5,
[
  "Mise hors tension ; dépose de l’appareillage existant.",
  "Pose et raccordement de l’appareillage prévu.",
  "Essai de fonctionnement.",
],
{ conditions:
"Type d’appareillage à préciser au devis.",
tags:
["appareillage"]
}),

p("ELEC-LUM",
"Électricité",
"Pose / remplacement d’un luminaire",
"u",
0.75,
[
  "Dépose du luminaire existant si prévue ; montage et fixation du nouveau luminaire.",
  "Raccordement sur sortie existante.",
  "Essai de fonctionnement.",
],
{ conditions:
"Hors création de point lumineux ou modification du circuit.",
tags:
["luminaire"]
}),

p("ELEC-SORTIE",
"Électricité",
"Remplacement d’une sortie de câble / connexion existante",
"u",
0.5,
[

  "Mise hors tension",

  "Remplacement ou reprise simple de la connexion",

  "Contrôle et essai",

],
{ conditions:
"Sur câblage existant accessible.",
tags:
["sortie de câble",
"connexion"]
}),
// ================= CHAUFFAGE =================
p("CHAU-RADIATEUR",
"Chauffage",
"Pose / remplacement d’un radiateur électrique",
"u",
1.25,
[
  "Dépose de l’ancien radiateur si prévue ; implantation et fixation du nouvel appareil.",
  "Raccordement sur alimentation existante.",
  "Réglage et essai de fonctionnement.",
],
{ conditions:
"Hors création ou modification du circuit électrique et hors renfort important du support.",
tags:
["radiateur",
"chauffage"]
}),
// ================= VENTILATION =================
  p("VMC-NET",
"Ventilation",
"Nettoyage / entretien d’une bouche de ventilation", "u",
0.35, [

  "Dépose accessible de la bouche si nécessaire",

  "Nettoyage de l’élément",

  "Repose et contrôle simple",

],
{ tags:
["VMC",
"nettoyage"]
}),

p("VMC-DIAG",
"Ventilation",
"Diagnostic simple d’une ventilation existante",
"forfait",
1.5,
[

  "Contrôle visuel des éléments accessibles",

  "Essai simple de fonctionnement",

  "Identification des anomalies apparentes",

],
{ conditions:
"Hors mesure réglementaire de débit et étude de dimensionnement.",
tags:
["VMC",
"diagnostic"]
}),

p("VMC-GROUPE",
"Ventilation",
"Remplacement d’un groupe VMC existant",
"u",
2,
[
  "Dépose du groupe existant ; pose du nouveau groupe sur réseau existant.",
  "Raccordements accessibles.",
  "Essai de fonctionnement.",
],
{ conditions:
"Hors création ou modification importante du réseau de gaines.",
tags:
["VMC",
"groupe"]
}),

p("VMC-BOUCHE",
"Ventilation",
"Remplacement d’une bouche de ventilation",
"u",
0.5,
[

  "Dépose de la bouche existante",

  "Nettoyage simple de la zone",

  "Pose de la nouvelle bouche",

],
{ tags:
["VMC",
"bouche"]
}),

p("VMC-EXTRACTEUR",
"Ventilation",
"Pose d’un extracteur d’air individuel",
"u",
2,
[
  "Implantation et fixation de l’extracteur ; raccordement au conduit de rejet existant ou créé séparément.",
  "Raccordement sur alimentation électrique existante accessible.",
  "Essai de fonctionnement et finitions courantes.",
], { conditions: "Hors création de circuit électrique, modification du tableau et réseau de gaines. Appareil adapté au volume de sécurité de la pièce humide.", rentabilite: "🟠 À contrôler", tags:
["ventilation", "extracteur",
"aérateur", "salle de bain"] }),

p("VMC-TRAVERSEE-MUR",
"Ventilation",
"Création d’une traversée murale pour ventilation",
"u",
3.5,
[
  "Repérage et contrôle de la zone de percement ; percement du mur au diamètre prévu.",
  "Mise en place du conduit de traversée.",
  "Calfeutrement et finitions courantes autour du passage.",
],
{ conditions:
"Pour mur non porteur en matériau courant, accessible sur les deux faces et sans réseau dans la zone. Hors béton armé, pierre, amiante, travail en hauteur et reprise importante de façade.",
rentabilite:
"🟠 À contrôler",
tags:
["ventilation",
"traversée murale",
"percement",
"brique"]
}),

p("VMC-ENTREE-AIR",
"Ventilation",
"Pose d’une entrée d’air simple",
"u",
0.5,
[
  "Repérage et traçage de l’emplacement ; découpe courante du support accessible.",
  "Pose et fixation de l’entrée d’air.",
  "Contrôle de l’ouverture et nettoyage de la zone.",
],
{ conditions:
"Sur coffre de volet roulant ou menuiserie compatible et accessible. Dimensionnement, réservation et absence d’obstacle à contrôler avant intervention.",
tags:
["ventilation",
"entrée d’air",
"hygroréglable",
"coffre volet roulant"]
}),

p("VMC-GRILLE-EXT",
"Ventilation",
"Pose d’une grille extérieure de ventilation",
"u",
0.5,
[
  "Présentation et ajustement de la grille ; fixation sur le support extérieur.",
  "Calfeutrement périphérique courant.",
  "Contrôle du passage d’air.",
],
{ conditions:
"Accès extérieur simple et sécurisé. Hors travail en hauteur ou reprise importante de façade.",
tags:
["ventilation",
"grille extérieure",
"rejet extérieur"]
}),
// ================= PLOMBERIE / SANITAIRES =================
p("PLOMB-H",
"Plomberie / Sanitaires",
"Intervention de plomberie courante",
"h",
1,
[

  "Intervention sur éléments accessibles",

  "Raccordements courants prévus au devis",

  "Contrôle d’étanchéité",

],
{ conditions:
"Sans création de réseau encastré ni modification lourde de l’installation.",
tags:
["plomberie",
"main d'œuvre"]
}),

   p("PLOMB-RACC",
"Plomberie / Sanitaires",
"Raccordement sanitaire sur attentes existantes", "u",
1.5, [

  "Adaptation simple des raccordements accessibles",

  "Raccordement de l’équipement prévu",

  "Essai d’écoulement et contrôle d’étanchéité",

],
{ conditions:
"Sans création de réseau encastré.",
tags:
["raccordement",
"sanitaire"]
}),

p("PLOMB-FUITE-RECH",
"Plomberie / Sanitaires",
"Recherche de fuite apparente",
"forfait",
2,
[

  "Contrôle visuel des éléments accessibles",

  "Recherche de l’origine apparente de la fuite",

  "Compte rendu de l’intervention",

],
{ conditions:
"Hors recherche destructive, caméra, réseau encastré ou diagnostic spécialisé.",
rentabilite:
"🟠 À contrôler",
tags:
["fuite",
"recherche"]
}),

p("PLOMB-FUITE-REP",
"Plomberie / Sanitaires",
"Réparation simple d’une fuite accessible",
"forfait",
2,
[

  "Mise hors eau locale si nécessaire",

  "Réparation ou remplacement simple de l’élément accessible",

  "Remise en eau et contrôle d’étanchéité",

], { conditions: "Hors réseau encastré et hors remplacement important de canalisation.",
tags: ["fuite",
"réparation"] }),

p("PLOMB-ROBINET",
"Plomberie / Sanitaires",
"Pose / remplacement d’un robinet ou mitigeur",
"u",
1.25,
[
  "Dépose de l’ancienne robinetterie si prévue ; pose de la nouvelle robinetterie.",
  "Raccordement sur arrivées existantes accessibles.",
  "Contrôle d’étanchéité.",
],
{ conditions:
"Hors modification des alimentations encastrées.",
tags:
["robinet",
"mitigeur"]
}),

p("PLOMB-SIPHON",
"Plomberie / Sanitaires",
"Remplacement d’un siphon / vidage",
"u",
0.75,
[

  "Dépose du siphon ou vidage existant",

  "Pose et raccordement du nouvel élément",

  "Essai d’écoulement et contrôle d’étanchéité",

], { tags: ["siphon",
"vidage"] }),

p("PLOMB-DEPOSE-EQP",
"Plomberie / Sanitaires",
"Dépose d’un équipement sanitaire",
"u",
1.5,
[

  "Déconnexion des raccordements accessibles",

  "Dépose de l’équipement",

  "Mise en sécurité provisoire si nécessaire",

], { conditions: "Hors évacuation en déchèterie.", tags:
["sanitaire", "dépose"]
}),

p("PLOMB-VASQUE",
"Plomberie / Sanitaires",
"Pose / remplacement d’un lavabo ou d’une vasque",
"u",
2.5,
[

  "Dépose de l’ancien équipement si prévue",

  "Mise en place et fixation",

  "Raccordement du vidage et des éléments accessibles",

],
{ tags:
["lavabo",
"vasque"]
}),

p("PLOMB-MEUBLE-VASQUE",
"Plomberie / Sanitaires",
"Pose / remplacement d’un meuble vasque",
"u",
4,
[
  "Montage et implantation du meuble ; fixation au support.",
  "Pose de la vasque.",
  "Raccordements accessibles et finitions courantes.",
],
{ conditions:
"Hors modification lourde de plomberie et hors renfort structurel du support.",
tags:
["meuble vasque",
"lavabo"]
}),

p("PLOMB-MEUBLE-VASQUE-REEMPLOI",
"Plomberie / Sanitaires",
"Remplacement d’un meuble sous-vasque avec réemploi des équipements",
"u",
5,
[
  "Déconnexion et dépose soigneuse de la vasque et de la robinetterie existantes ; dépose de l’ancien meuble et montage du nouveau meuble.",
  "Réinstallation de la vasque et de la robinetterie conservées.",
  "Fixation, raccordements accessibles et contrôle d’étanchéité.",
],
{ conditions:
"Sous réserve du bon état, de la compatibilité et des dimensions de la vasque et de la robinetterie conservées. Hors modification lourde de plomberie et renfort structurel.",
rentabilite:
"🟠 À contrôler",
tags:
["meuble vasque",
"réemploi",
"vasque",
"robinet"]
}),

p("PLOMB-POMME-HAUTE",
"Plomberie / Sanitaires",
"Pose d’une pomme haute de douche",
"u",
1,
[
  "Contrôle de la compatibilité avec l’installation existante ; montage et fixation de la pomme haute et de son support.",
  "Raccordement sur la robinetterie existante accessible.",
  "Essai de fonctionnement et contrôle d’étanchéité.",
],
{ conditions:
"Sur installation existante compatible, sans modification encastrée des alimentations.",
tags:
["douche",
"pomme haute",
"pomme de tête"]
}),

 p(

 "PLOMB-WC", "Plomberie / Sanitaires",
"Remplacement à neuf d’un WC posé au sol", "u",
2.5, [
  "Fermeture de l’alimentation et vidange du réservoir ; déconnexion et dépose de l’ancien WC ; nettoyage et préparation courante de l’emplacement.",
  "Mise en place et fixation du nouveau WC ; raccordement sur les attentes existantes accessibles.",
  "Remise en eau et essai de la chasse ; contrôle d’étanchéité et de fonctionnement.",
],

 {

   conditions:

     "Pour remplacement par un WC posé au sol compatible avec les raccordements existants. Hors modification des réseaux, réparation du support et évacuation de l’ancien équipement.",

   tags: [

     "WC",

     "toilettes",

     "remplacement",

     "sanitaire",

   ],

 }

),

p(

 "PLOMB-WC-DEPOSE-REPOSE", "Plomberie / Sanitaires",
"Dépose et repose d’un WC existant", "u", 3,
[
  "Fermeture de l’alimentation et vidange du réservoir ; déconnexion et dépose soigneuse du WC existant ; stockage et protection temporaire de l’équipement.",
  "Nettoyage courant de la zone de raccordement ; repose et fixation du WC conservé.",
  "Raccordement sur les attentes existantes ; remise en eau et contrôle d’étanchéité et de fonctionnement.",
],

 {

   conditions:

     "Sous réserve du bon état du WC, des fixations et des raccordements conservés. Intervention sur le support, pièces de remplacement et déplacement supplémentaire comptés séparément.",

   rentabilite: "🟠 À contrôler",

   tags: [

     "WC",

     "toilettes",

     "dépose",

     "repose",

     "réemploi",

   ],

 }

),

p("PLOMB-WC-MECA",
"Plomberie / Sanitaires",
"Remplacement d’un mécanisme de WC",
"u",
1,
[

  "Dépose du mécanisme existant",

  "Pose et réglage du nouveau mécanisme",

  "Essai et contrôle d’étanchéité",

],
{ tags:
["WC",
"mécanisme"]
}),

p("PLOMB-REC-DCH",
"Plomberie / Sanitaires",
"Pose d’un receveur de douche",
"u",
7,
[
  "Préparation et contrôle de l’emplacement ; pose et calage du receveur.",
  "Pose de la bonde et raccordement accessible.",
  "Contrôle de l’écoulement et finitions sanitaires.",
],
{ conditions:
"Dimensions, modèle et état du support à préciser au devis. Hors création complète du réseau.",
rentabilite:
"🟠 À contrôler",
tags:
["receveur",
"douche"]
}),

p("PLOMB-PAROI-DEP",
"Plomberie / Sanitaires",
"Dépose d’une paroi ou cabine de douche",
"u",
1.5,
[

  "Dépose soigneuse de la paroi ou cabine",

  "Regroupement ou stockage des éléments selon devis",

],
{ conditions:
"Réemploi d’un équipement ancien sans garantie sur sa tenue au démontage.",
tags:
["paroi",
"douche",
"dépose"]
}),

p("PLOMB-PAROI-POS",
"Plomberie / Sanitaires",
"Pose d’une paroi ou cabine de douche",
"u",
3,
[

  "Implantation et fixation",

  "Réglage des profilés et ouvrants",

  "Réalisation des joints sanitaires périphériques",

],
{ conditions:
"Support adapté et modèle compatible avec l’implantation.",
tags:
["paroi",
"douche"]
}),
// ================= CUISINE =================
p("CUI-MEUBLE-MONT",
"Cuisine",
"Montage d’un meuble de cuisine",
"u",
1.25,
[

  "Assemblage du meuble",

  "Réglage des éléments courants",

  "Préparation pour la pose",

],
{ tags:
["cuisine",
"meuble",
"montage"]
}),

p("CUI-MEUBLE-POS",
"Cuisine",
"Pose / fixation d’un meuble de cuisine",
"u",
1,
[

  "Implantation et mise à niveau",

  "Fixation au support",

  "Réglage des portes ou façades",

],
{ conditions:
"Support apte à recevoir les fixations prévues.",
tags:
["cuisine",
"meuble",
"pose"]
}),

p("CUI-PLAN-DEPOSE",
"Cuisine",
"Dépose d’un plan de travail existant",
"ml",
0.4,
[
  "Découpe des joints et dépose soigneuse du plan de travail après déconnexion et retrait des équipements concernés, comptés séparément.",
  "Préservation des meubles et revêtements muraux conservés.",
  "Regroupement des éléments déposés.",
],
{ conditions:
"Sous réserve d’une dépose possible sans détériorer la crédence ou les supports conservés. Hors déconnexion et dépose de l’évier, de la robinetterie et des appareils, évacuation en déchèterie et réparation des dommages cachés. Ne pas cumuler avec une dépose de plan déjà comprise dans un forfait global.",
rentabilite:
"🟠 À contrôler",
tags:
["plan de travail",
"dépose",
"crédence conservée"]
}),

p("CUI-PLAN",
"Cuisine",
"Pose d’un plan de travail",
"ml",
0.75,
[
  "Mesure et présentation du plan ; ajustements et mise à niveau.",
  "Fixation sur meubles existants ou posés.",
  "Finitions courantes.",
],
{ conditions:
"Découpes d’évier/plaque comptées séparément si nécessaires.",
rentabilite:
"🟠 À contrôler",
tags:
["plan de travail"]
}),

p("CUI-DECOUPE",
"Cuisine",
"Découpe d’un plan de travail",
"u",
1.25,
[

  "Traçage de la découpe",

  "Découpe pour l’équipement prévu",

  "Protection et finition du chant découpé si nécessaire",

],
{ conditions:
"Matériau courant. Hors pierre, quartz ou matériaux nécessitant un atelier spécialisé.",
tags:
["plan de travail",
"découpe"]
}),

p("CUI-CREDENCE",
"Cuisine",
"Pose d’une crédence",
"m²",
0.55,
[
  "Implantation et prise de mesures ; découpes courantes.",
  "Pose de la crédence.",
  "Finitions périphériques.",
],
{ conditions:
"Matériau et système de pose à préciser au devis.",
tags:
["crédence"]
}),

p("CUI-EVIER-DEPOSE-REPOSE",
"Cuisine",
"Dépose et repose d’un évier existant",
"u",
3,
[
  "Déconnexion et dépose soigneuse de l’évier et de la robinetterie ; nettoyage des éléments conservés et préparation de la repose.",
  "Réinstallation, fixation et réalisation de l’étanchéité périphérique.",
  "Raccordement du vidage et de la robinetterie puis contrôle d’étanchéité.",
],
{ conditions:
"Sous réserve du bon état et de la compatibilité des équipements conservés avec le nouveau plan de travail. Découpe du plan comptée séparément.",
rentabilite:
"🟠 À contrôler",
tags:
["évier",
"dépose",
"repose",
"réemploi",
"robinetterie"]
}),

p("CUI-EVIER",
"Cuisine",
"Pose d’un évier",
"u",
1.5,
[
  "Mise en place de l’évier ; fixation et étanchéité périphérique.",
  "Raccordement du vidage accessible.",
  "Contrôle d’étanchéité.",
],
{ conditions:
"Découpe du plan de travail et pose du mitigeur comptées séparément si nécessaires. Vidage et étanchéité périphérique de l’évier compris dans la pose : ne pas compter deux fois ces opérations.",
tags:
["évier"]
}),

p("CUI-MITIGEUR",
"Cuisine",
"Pose d’un mitigeur de cuisine",
"u",
1,
[

  "Pose de la robinetterie",

  "Raccordement sur alimentations existantes accessibles",

  "Contrôle d’étanchéité",

],
{ tags:
["mitigeur",
"cuisine"]
}),

p("CUI-ENCASTRABLE",
"Cuisine",
"Pose d’un équipement encastrable",
"u",
0.75,
[
  "Mise en place de l’équipement ; fixation selon le système prévu.",
  "Raccordement standard sur attentes existantes si prévu.",
  "Essai de fonctionnement.",
],
{ conditions:
"Hors modification de meuble importante, plomberie ou circuit électrique.",
tags:
["four",
"lave vaisselle",
"encastrable"]
}),

p("CUI-AJUST",
"Cuisine",
"Ajustement / finition de cuisine",
"h",
1,
[

  "Réglages des éléments concernés",

  "Petits ajustements et finitions prévus au devis",

], { tags: ["cuisine",
"réglage", "finition"]
}),
// ================= EQUIPEMENT =================
p("EQP-DEPOSE",
"Équipement",
"Dépose d’un appareil existant",
"u",
0.5,
[

  "Déconnexion accessible de l’appareil",

  "Dépose et déplacement dans la zone prévue",

],
{ conditions:
"Hors évacuation en déchèterie.",
tags:
["équipement",
"dépose"]
}),

p("EQP-ELECTRO",
"Équipement",
"Pose / remplacement d’un appareil électroménager",
"u",
0.75,
[

  "Mise en place et mise à niveau",

  "Raccordement standard sur attentes existantes si prévu",

  "Essai de fonctionnement",

], { conditions: "Hors modification plomberie, électricité ou meuble.", tags:
["électroménager"] }),

// ================= BRICOLAGE / MENUISERIE LÉGÈRE =================

p("BRI-H",
"Bricolage / Menuiserie légère",
"Intervention de bricolage courante",
"h",
1,
[

  "Préparation de l’intervention",

  "Réalisation du petit bricolage prévu",

  "Contrôle et nettoyage sommaire",

],
{ conditions:
"Pour interventions simples relevant du multiservice.",
tags:
["bricolage"]
}),

p("BRI-MENUISERIE-H",
"Bricolage / Menuiserie légère",
"Petite réparation de menuiserie",
"h",
1,
[

  "Diagnostic simple de la réparation",

  "Reprise ou ajustement courant",

  "Contrôle final",

], { conditions: "Hors réparation structurelle ou fabrication complexe.", tags:
["menuiserie", "réparation"]
}),

p("BRI-MEUBLE",
"Bricolage / Menuiserie légère",
"Montage d’un meuble",
"u",
0.75,
[

  "Déballage et contrôle des éléments",

  "Assemblage du meuble",

  "Réglages courants",

],
{ conditions:
"Temps à adapter selon dimensions et complexité.",
tags:
["meuble",
"montage"]
}),

p("BRI-FIX-MURAL",
"Bricolage / Menuiserie légère",
"Pose / fixation d’un équipement mural",
"u",
1,
[

  "Repérage de l’emplacement",

  "Perçage et fixation adaptés au support accessible",

  "Contrôle de l’alignement et de la tenue",

],
{ conditions:
"Hors renfort structurel du support et hors équipement exceptionnellement lourd.",
tags:
["fixation",
"mur"]
}),

p("BRI-ETAGERE",
"Bricolage / Menuiserie légère",
"Pose d’une étagère",
"u",
0.75,
[

  "Implantation et traçage",

  "Perçage et fixation",

  "Contrôle du niveau et de la tenue",

],
{ tags:
["étagère"]
}),

p("BRI-TRINGLE",
"Bricolage / Menuiserie légère",
"Pose d’une tringle ou d’un store",
"u",
1,
[

  "Prise de mesures et implantation",

  "Pose des supports",

  "Montage et réglage de l’équipement",

],
{ tags:
["tringle",
"store"]
}),

p("BRI-COULISSANTE",
"Bricolage / Menuiserie légère",
"Réglage d’une porte coulissante",
"u",
0.75,
[

  "Contrôle du rail et des galets",

  "Réglage et alignement",

  "Essai de fonctionnement",

],
{ conditions:
"Système existant réparable sans remplacement complet.",
tags:
["porte coulissante",
"réglage"]
}),

p("BRI-PORTE-REG",
"Bricolage / Menuiserie légère",
"Réglage d’une porte",
"u",
0.75,
[

  "Contrôle des jeux et points de frottement",

  "Réglage des paumelles ou éléments accessibles",

  "Essai de fonctionnement",

],
{ conditions:
"Hors remplacement complet du bloc-porte.",
tags:
["porte",
"réglage"]
}),

p("BRI-POIGNEE-PETITE-REP",
"Bricolage / Menuiserie légère",
"Resserrage / petite réparation de poignée ou quincaillerie",
"u",
0.2,
[

  "Resserrage ou remplacement d’une petite fixation accessible",

  "Réglage et essai de fonctionnement",

],
{ conditions:
"Pour réparation simple avec mécanisme existant conservé. Hors remplacement complet de poignée, serrure ou quincaillerie défectueuse.",
tags:
["poignée",
"porte",
"vis",
"quincaillerie",
"resserrage",
"petite réparation"]
}),

p("BRI-RABOT",
"Bricolage / Menuiserie légère",
"Rabotage / ajustement d’une porte",
"u",
1,
[
  "Repérage de la zone de frottement ; dépose si nécessaire.",
  "Rabotage ou ajustement.",
  "Repose et essai.",
],
{ tags:
["porte",
"rabotage"]
}),

p("BRI-FENETRE-REG",
"Bricolage / Menuiserie légère", "Réglage / petite réparation d’une fenêtre ou fenêtre de toit", "u",
0.75, [
  "Contrôle de l’ouvrant et des éléments accessibles ; dépose partielle si nécessaire à l’intervention.",
  "Resserrage, réglage ou reprise simple de la quincaillerie.",
  "Repose et essai de fonctionnement.",
],

  {

    conditions:

      "Pour intervention simple sur fenêtre ou fenêtre de toit existante. Hors remplacement complet de menuiserie, vitrage ou mécanisme complexe.",

    tags: [

      "fenêtre",

      "fenêtre de toit",

      "Velux",

      "poignée",

"quincaillerie",

      "réglage",

      "resserrage",

      "réparation",
],  }),

p("BRI-BAL-DEPOSE-BLOC",
"Bricolage / Menuiserie légère",
"Dépose d’un bloc de boîtes aux lettres encastrées",
"forfait",
3.5,
[
  "Protection et préparation de la zone d’intervention ; descellement et dépose de l’ensemble de boîtes aux lettres existant.",
  "Démolition périphérique strictement nécessaire à la dépose.",
  "Regroupement des éléments déposés et gravats.",
],
{ conditions:
"Pour bloc existant encastré en maçonnerie. Hors évacuation en déchèterie et hors reprise structurelle du mur.",
rentabilite:
"🟠 À contrôler",
tags:
["boîte aux lettres",
"dépose",
"bloc",
"encastré"]
}),

p("BRI-BAL-PREP",
"Bricolage / Menuiserie légère",
"Préparation / adaptation d’une réservation pour boîtes aux lettres",
"forfait",
2.5,
[

  "Piquage et reprises localisées nécessaires",

  "Adaptation courante de l’ouverture au nouvel ensemble",

  "Préparation des supports avant scellement",

],
{ conditions:
"Hors modification structurelle, linteau ou reconstruction importante de maçonnerie.",
rentabilite:
"🟠 À contrôler",
tags:
["boîte aux lettres",
"maçonnerie",
"réservation",
"préparation"]
}),

p("BRI-BAL-FIN-MAC",
"Bricolage / Menuiserie légère",
"Reprise de maçonnerie périphérique autour d’un bloc de boîtes aux lettres",
"forfait",
2.8,
[

  "Rebouchage et scellement périphérique au mortier adapté",

  "Reprise localisée des parties dégradées autour du bloc",

  "Dressage et finition des raccords avec la maçonnerie existante",

], { conditions: "Finition raccordée à l’existant, hors ravalement complet, peinture de façade et reprise structurelle.", rentabilite:
"🟠 À contrôler", tags:
["boîte aux lettres",
"maçonnerie", "mortier",
"finition"] }),

p("BRI-BAL-POSE",
"Bricolage / Menuiserie légère",
"Pose et scellement d’une boîte aux lettres en ensemble",
"u",
0.65,
[
  "Présentation et assemblage avec les boîtes adjacentes ; calage, alignement et mise à niveau.",
  "Fixation et scellement dans la réservation préparée.",
  "Contrôle de l’ouverture et du fonctionnement.",
],
{ conditions:
"Boîte fournie séparément. Pose en ensemble accessible, support préparé. Temps à adapter si fixation ou assemblage particulier.",
tags:
["boîte aux lettres",
"pose",
"scellement",
"ensemble"]
}),

p("BRI-BAL-BARILLET",
"Bricolage / Menuiserie légère",
"Remplacement d’un barillet de boîte aux lettres",
"u",
0.5,
[
  "Dépose du barillet existant ; pose d’un barillet standard compatible.",
  "Réglage du verrouillage.",
  "Contrôle de la fermeture et essai avec les clés.",
],
{ conditions:
"Barillet et clés fournis séparément. Pour boîte aux lettres existante accessible et porte conservée. Hors perçage d’un barillet bloqué, modification importante de la porte ou remplacement complet de la boîte aux lettres.",
tags:
["boîte aux lettres",
"barillet",
"serrure",
"clé",
"remplacement"]
}),

p("BRI-BAL-PORTE-REG",
"Bricolage / Menuiserie légère",
"Redressage et réglage d’une porte de boîte aux lettres",
"u",
0.75,
[
  "Contrôle de la porte, des jeux et de la fermeture ; dépose partielle si nécessaire.",
  "Redressage localisé de la porte métallique ; réglage de l’alignement et de la fermeture.",
  "Repose et essai de fonctionnement.",
],
{ conditions:
"Pour déformation légère à modérée permettant la conservation de la porte, du caisson et des charnières. Hors remplacement de porte, remise en peinture ou remplacement complet de la boîte aux lettres.",
rentabilite:
"🟠 À contrôler",
tags:
["boîte aux lettres",
"porte",
"redressage",
"réglage",
"réparation"]
}),
// ================= FIXATIONS / MAINS COURANTES =================
p("BRI-MAIN-COURANTE-REP",
"Bricolage / Menuiserie légère",
"Réparation / reprise de fixations de main courante",
"h",
1,
[
  "Contrôle des fixations existantes accessibles ; dépose des éléments nécessaires à l’intervention.",
  "Retrait des fixations défectueuses ; reprise localisée des anciens points de fixation si nécessaire.",
  "Création de nouveaux points d’ancrage adaptés au support ; repose, réglage et contrôle de la tenue de la main courante.",
],

  {

    conditions:

      "Méthode de fixation à adapter à la nature et à l’état du support. Hors renforcement structurel de la paroi. Reprises de peinture comptées séparément si nécessaires.",

    rentabilite:
"🟠 À contrôler",

    tags:
[

      "main courante",

      "rambarde",

      "escalier",

      "fixation",

      "ancrage",

      "réparation",
],}
),

p("BRI-REB-FIX-MURAL",
"Bricolage / Menuiserie légère", "Rebouchage et reprise locale d’anciens points de fixation",
"u",
0.25,
[

    "Purge et nettoyage du point de fixation dégradé",

    "Rebouchage avec produit adapté au support",

    "Ponçage et préparation locale après séchage",

  ],

  {

    conditions:

      "Pour reprises localisées courantes. Hors réparation structurelle du support et hors mise en peinture.",

    tags:
[

      "rebouchage",

      "fixation",

      "trou",

      "mur",

      "enduit",

      "réparation",
],}
),
p("BRI-CAISSON-CLIM-EXT",
"Bricolage / Menuiserie légère",
"Fabrication et pose d’un caisson extérieur ventilé pour unité de climatisation",
"forfait",
7,
[
  "Prise de mesures et fabrication de l’ossature adaptée à l’emplacement ; création d’un rangement inférieur équipé de deux portes.",
  "Habillage extérieur avec les lames retenues pour le chantier ; réalisation d’une façade supérieure largement ajourée et démontable.",
  "Pose, réglage des ouvrants et contrôle des finitions.",
],
{ conditions:
"Dimensions, profondeur, habillage et ventilation à adapter au chantier. L’entrée et la sortie d’air de l’unité doivent rester dégagées conformément à la notice du fabricant. Hors déplacement, déconnexion, réparation ou modification de la climatisation.",
rentabilite:
"🟠 À contrôler",
tags:
["caisson",
"climatisation",
"unité extérieure",
"rangement",
"portes",
"ventilation",
"terrasse"]
}),
// ================= EXTERIEUR / METAL =================
p("EXT-METAL-PREP",
"Extérieur / Métal",
"Préparation d’un support métallique",
"m²",
0.35,
[

  "Grattage et élimination des parties non adhérentes",

  "Ponçage ou préparation mécanique légère",

  "Dépoussiérage avant finition",

],
{ conditions:
"Hors décapage lourd ou corrosion structurelle.",
tags:
["métal",
"préparation"]
}),

p("EXT-METAL-REP-H",
"Extérieur / Métal",
"Réparation / reprise légère d’un élément métallique",
"h",
1,
[

  "Repérage de la zone à reprendre",

  "Réparation ou renforcement léger prévu",

  "Nettoyage de la zone",

],
{ conditions:
"Hors élément structurel ou réparation nécessitant une certification spécifique.",
tags:
["métal",
"réparation"]
}),

p("EXT-SOUDURE",
"Extérieur / Métal",
"Reprise ponctuelle par soudure",
"u",
1,
[

  "Préparation de la zone",

  "Reprise ponctuelle de la soudure",

  "Nettoyage et contrôle visuel",

],
{ conditions:
"Petite reprise accessible, hors ouvrage structurel ou soumis à qualification spécifique.",
tags:
["soudure",
"métal"]
}),

p("EXT-ANTIROUILLE",
"Extérieur / Métal",
"Traitement anticorrosion",
"m²",
0.15,
[

  "Préparation légère des zones concernées",

  "Application du traitement anticorrosion prévu",

],
{ conditions:
"Hors corrosion perforante ou structurelle.",
tags:
["antirouille",
"métal"]
}),

p("EXT-METAL-PEINT",
"Extérieur / Métal",
"Mise en peinture d’un support métallique",
"m²",
0.25,
[

  "Application de la finition prévue",

  "Réalisation des reprises et finitions courantes",

],
{ conditions:
"Support préparé. Primaire anticorrosion à ajouter si nécessaire.",
tags:
["métal",
"peinture"]
}),
p("EXT-METAL-FABRICATION-H", "Extérieur / Métal",
  "Fabrication sur mesure d’un ouvrage métallique soudé", "h", 1, [
    "Vérification des cotes, débit et préparation des profilés.",
    "Assemblage et soudage des cadres, remplissages et supports de quincaillerie prévus au devis.",
    "Ébavurage et contrôle des dimensions et de l’équerrage."
  ], {
    conditions: "Pour ouvrage non structurel. Dimensions, sections, remplissage, procédé de soudage et quincaillerie à préciser au devis. Hors peinture, pose et fournitures sauf mention au devis.",
    action: "Saisir les heures estimées de fabrication. Chiffrer les profilés, la quincaillerie et les consommables.",
    rentabilite: "🟠 Temps à renseigner",
    tags: ["métallerie", "acier", "soudure", "TIG", "portail", "portillon", "grille", "barrière", "panneau fixe", "temps manuel"]
  }),

p("EXT-METAL-FINITION-H", "Extérieur / Métal",
  "Préparation et peinture de protection d’un ouvrage métallique", "h", 1, [
    "Nettoyage, dégraissage et préparation des surfaces à peindre.",
    "Application du système anticorrosion et des couches de finition prévues au devis."
  ], {
    conditions: "Temps de travail effectif hors séchage. Teinte, préparation, primaire et nombre de couches à préciser au devis. Hors décapage complet, thermolaquage et fournitures sauf mention au devis. Les opérations comprises sur les mêmes surfaces sont comptées une seule fois.",
    action: "Saisir les heures de préparation et d’application. Tenir compte des barreaux, arêtes et faces accessibles. Chiffrer la peinture séparément.",
    rentabilite: "🟠 Temps à renseigner",
    tags: ["métallerie", "acier", "peinture", "anticorrosion", "barreaudage", "portillon", "grille", "volet", "temps manuel"]
  }),

p("EXT-METAL-POSE-H", "Extérieur / Métal",
  "Pose et fixation d’un ouvrage métallique", "h", 1, [
    "Implantation, présentation et ancrage sur les supports existants prévus au devis.",
    "Mise à niveau, réglage des ouvrants et essai de fermeture lorsque l’ouvrage en comporte.",
    "Contrôle des fixations et retouches localisées de pose si prévues."
  ], {
    conditions: "Pour ouvrage non structurel sur supports existants sains et compatibles. Hors création de massif, reprise de maçonnerie, dépose, motorisation, moyens de levage et fournitures sauf mention au devis.",
    action: "Saisir les heures estimées de pose. Préciser le support, les ancrages et les réglages au devis. Chiffrer les fixations séparément.",
    rentabilite: "🟠 Temps à renseigner",
    tags: ["métallerie", "acier", "pose", "ancrage", "platine", "portail", "portillon", "grille", "barrière", "panneau fixe", "temps manuel"]
  }),

p("EXT-PERGOLA-ACIER-FAB",
"Extérieur / Métal",
"Fabrication d’une structure de pergola en acier",
"h",
1,
[
  "Contrôle des dimensions et préparation du débit des profilés ; découpe, perçage et assemblage des éléments de structure.",
  "Soudure des assemblages prévus et préparation des raccords.",
  "Meulage, ébavurage et contrôle visuel avant finition.",
],
{ conditions:
"Temps à adapter aux dimensions, au nombre de poteaux et de traverses. Sections et ancrages à valider avant fabrication. Hors étude de structure, couverture, finition, thermolaquage, transport spécialisé et moyen de levage.",
rentabilite:
"🟠 À contrôler",
tags:
["pergola",
"acier",
"fabrication",
"soudure",
"structure extérieure"]
}),

p("EXT-PERGOLA-ACIER-POS",
"Extérieur / Métal",
"Pose et fixation d’une structure de pergola en acier",
"h",
1,
[
  "Implantation et repérage des points de fixation ; mise en place des poteaux, poutres et traverses.",
  "Réalisation des ancrages au sol et au support mural prévus.",
  "Réglage de l’aplomb, contrôle des assemblages et finitions de pose.",
],
{ conditions:
"Support sain, stable et compatible avec les ancrages prévus. Hors étude structurelle, terrassement important, reprise du support, couverture, étanchéité, échafaudage et moyen de levage spécialisé.",
rentabilite:
"🟠 À contrôler",
tags:
["pergola",
"acier",
"pose",
"fixation",
"ancrage"]
}),

p("EXT-PERGOLA-RENFORT-POSE",
"Extérieur / Métal",
"Renfort ponctuel pour manutention et pose d’une structure métallique",
"forfait",
0,
[

  "Présence ponctuelle d’une seconde personne pour les manutentions lourdes",

  "Assistance à la mise en place et au maintien des éléments de grande longueur",

  "Sécurisation des opérations de levage et de fixation accessibles",

],
{ prixFixe:
180,
conditions:
"Forfait à adapter à la durée et au poids des éléments. Hors grue, nacelle, échafaudage ou engin de levage.",
rentabilite:
"🟠 À contrôler",
tags:
["pergola",
"renfort",
"manutention",
"pose lourde",
"seconde personne"]
}),

p("EXT-THERMOLAQUAGE-LOG",
"Extérieur / Métal",
"Préparation et manutention d’éléments destinés au thermolaquage",
"h",
1,
[
  "Repérage et préparation des éléments avant traitement extérieur ; protection, chargement et manutention des pièces.",
  "Dépôt et récupération auprès du prestataire retenu.",
  "Contrôle visuel de la finition avant pose.",
],
{ conditions:
"Le prix facturé par le prestataire de thermolaquage, les réparations de finition et les transports exceptionnels sont comptés séparément.",
rentabilite:
"🟠 À contrôler",
tags:
["thermolaquage",
"métal",
"préparation",
"manutention",
"prestataire"]
}),

// ================= EXTERIEUR / CLOTURE =================
p(
  "EXT-CLOTURE-APPRO-MANUT",
  "Extérieur / Clôture",
  "Approvisionnement et manutention de matériaux et équipements",
  "forfait",
  2.5,
  [
  "Préparation des matériaux et équipements nécessaires aux travaux ; chargement et transport courant.",
  "Déchargement et répartition des éléments sur la zone d’intervention.",
  "Manutention courante des fournitures avant pose.",
],
  {
    conditions:
      "Pour approvisionnement local et éléments de dimensions courantes. Hors livraison facturée par le fournisseur, transport exceptionnel, manutention mécanisée, stockage prolongé et évacuation des emballages volumineux.",
    rentabilite: "🟠 À contrôler",
    tags: [
      "chantier",
      "approvisionnement",
      "manutention",
      "matériaux",
      "équipements",
    ],
  }
),

p(
  "EXT-CLOTURE-POTEAU-PLATINE",
  "Extérieur / Clôture",
  "Pose d’un poteau de clôture sur platine",
  "u",
  0.9,
  [
  "Implantation et repérage de la position du poteau ; perçage du support et mise en place des fixations adaptées.",
  "Pose de la platine et du poteau ; réglage de l’alignement, de l’aplomb et du niveau.",
  "Serrage et contrôle de la fixation.",
],
  {
    conditions:
      "Support maçonné sain, stable, suffisamment large et résistant aux efforts transmis par la clôture. Fixations et scellement adaptés comptés en fournitures. Hors réparation ou renforcement de la maçonnerie, carottage important et étude de résistance au vent.",
    rentabilite: "🟠 À contrôler",
    tags: [
      "clôture",
      "grillage rigide",
      "poteau",
      "platine",
      "murette",
      "fixation",
      "scellement chimique",
    ],
  }
),

p(
  "EXT-CLOTURE-PANNEAU-POS",
  "Extérieur / Clôture",
  "Pose de panneaux de clôture rigide",
  "ml",
  0.4,
  [
  "Présentation des panneaux entre les poteaux préparés ; découpes droites nécessaires à l’ajustement des longueurs.",
  "Pose et fixation des panneaux rigides ; réglage de l’alignement et contrôle de la tenue de l’ensemble.",
  "Protection courante des coupes métalliques réalisées sur place.",
],
  {
    conditions:
      "Pour pose droite sur poteaux préparés et support accessible. Poteaux, platines, occultation, adaptation importante à une pente, reprise de maçonnerie et renforcement du support comptés séparément.",
    rentabilite: "🟠 À contrôler",
    tags: [
      "clôture",
      "grillage rigide",
      "panneau rigide",
      "pose",
      "découpe",
      "extérieur",
    ],
  }
),

p(
  "EXT-CLOTURE-ADAPT-PENTE",
  "Extérieur / Clôture",
  "Adaptation de panneaux de clôture à une pente",
  "ml",
  0.3,
  [
  "Relevé de la pente et traçage des hauteurs nécessaires ; découpe progressive des panneaux suivant la configuration.",
  "Ébavurage et protection des coupes métalliques.",
  "Ajustement des panneaux et contrôle de la continuité visuelle.",
],
  {
    conditions:
      "À ajouter à la pose des panneaux lorsque la hauteur doit évoluer suivant une pente ou une arase irrégulière. Hors fabrication sur mesure en atelier, modification structurelle des poteaux et reprise du support maçonné.",
    rentabilite: "🟠 À contrôler",
    tags: [
      "clôture",
      "grillage rigide",
      "pente",
      "découpe",
      "adaptation",
      "murette",
    ],
  }
),

p(
  "EXT-CLOTURE-OCCULT-PVC",
  "Extérieur / Clôture",
  "Pose de lames occultantes PVC sur clôture rigide",
  "m²",
  0.18,
  [
  "Contrôle de la compatibilité entre les lames et les mailles des panneaux ; découpe des lames occultantes aux hauteurs nécessaires.",
  "Mise en place des lames et des clips de maintien ; ajustement des extrémités, des panneaux recoupés et des zones en pente.",
  "Contrôle visuel et nettoyage de fin d’intervention.",
],
  {
    conditions:
      "Clôture rigide posée, stable et compatible avec le système d’occultation retenu. La résistance de la murette, des poteaux, platines et fixations aux efforts supplémentaires dus au vent doit être validée avant pose. Hors fourniture, renforcement du support et remplacement d’un panneau inadapté.",
    rentabilite: "🟠 À contrôler",
    tags: [
      "clôture",
      "grillage rigide",
      "occultation",
      "lame PVC",
      "brise-vue",
      "pente",
    ],
  }
),

p(
  "EXT-CLOTURE-IMPLANT",
  "Extérieur / Clôture",
  "Implantation et préparation d’une clôture / palissade",
  "forfait",
  2.5,
  [
    "Repérage de l’implantation et traçage au cordeau ; contrôle des niveaux et des alignements.",
    "Répartition des poteaux suivant le système de clôture retenu.",
    "Préparation courante de la zone avant terrassement.",
  ],
  {
    conditions:
      "Terrain accessible et limite d’implantation définie par le client. Hors bornage, recherche de réseaux enterrés et terrassement important.",
    rentabilite: "🟢 Rentable",
    tags: [
      "clôture",
      "palissade",
      "implantation",
      "traçage",
      "poteau",
    ],
  }
),

p(
  "EXT-CLOTURE-FONDATION-TERR",
  "Extérieur / Clôture",
  "Terrassement manuel pour fondation de poteau",
  "u",
  0.5,
  [
    "Repérage et creusement manuel du trou de fondation.",
    "Mise aux dimensions nécessaires suivant le poteau et le système de clôture.",
    "Regroupement des terres au droit de la zone de travail.",
  ],
  {
    conditions:
      "Terrain courant accessible. Hors roche, racines importantes, réseaux enterrés, évacuation des terres et terrassement mécanisé.",
    rentabilite: "🟠 À contrôler",
    tags: [
      "clôture",
      "palissade",
      "fondation",
      "terrassement",
      "poteau",
    ],
  }
),

p(
  "EXT-CLOTURE-MASSIF-BETON",
  "Extérieur / Clôture",
  "Réalisation d’un massif béton pour poteau de clôture",
  "u",
  0.3,
  [
    "Préparation du béton et remplissage de la fondation.",
    "Mise en forme et réglage du massif autour du poteau.",
    "Nettoyage courant de la zone après coulage.",
  ],
  {
    conditions:
      "Dimensions du massif adaptées au système de clôture et au terrain. Béton et fournitures comptés séparément.",
    rentabilite: "🟢 Rentable",
    tags: [
      "clôture",
      "palissade",
      "béton",
      "fondation",
      "massif",
    ],
  }
),

p(
  "EXT-CLOTURE-POTEAU-SCELLE",
  "Extérieur / Clôture",
  "Pose et scellement d’un poteau de clôture",
  "u",
  0.45,
  [
    "Mise en place du poteau dans la fondation préparée.",
    "Réglage de l’aplomb, de la hauteur et de l’alignement.",
    "Maintien et contrôle avant prise du scellement.",
  ],
  {
    conditions:
      "Fondation préparée et poteau compatible avec une pose scellée. Profondeur et dimensions selon prescriptions du système retenu.",
    rentabilite: "🟠 À contrôler",
    tags: [
      "clôture",
      "palissade",
      "poteau",
      "scellement",
      "PVC",
      "aluminium",
    ],
  }
),

p(
  "EXT-CLOTURE-PALISSADE-PVC",
  "Extérieur / Clôture",
  "Pose de lames horizontales de palissade PVC",
  "m²",
  0.3,
  [
    "Mise en place et emboîtement des lames horizontales entre les poteaux préparés.",
    "Découpes et ajustements nécessaires en extrémité de travée.",
    "Contrôle de l’alignement et de l’aspect général de la palissade.",
  ],
  {
    conditions:
      "Poteaux posés et réglés. Pour système de palissade PVC pleine à lames horizontales compatible avec la hauteur prévue.",
    rentabilite: "🟢 Rentable",
    tags: [
      "clôture",
      "palissade",
      "PVC",
      "lame horizontale",
      "occultation",
      "brise-vue",
    ],
  }
),

p(
  "EXT-CLOTURE-PALISSADE-FINITIONS",
  "Extérieur / Clôture",
  "Finitions d’une palissade PVC",
  "ml",
  0.12,
  [
    "Pose des profils et chapeaux de finition prévus par le système.",
    "Reprise des découpes visibles et ajustements courants.",
    "Contrôle final de l’ensemble et nettoyage de la zone.",
  ],
  {
    conditions:
      "Pour finitions courantes d’une palissade PVC posée. Accessoires et fournitures comptés séparément.",
    rentabilite: "🟢 Rentable",
    tags: [
      "clôture",
      "palissade",
      "PVC",
      "finition",
      "profil",
      "chapeau",
    ],
  }
),

// ================= TERRASSE BOIS =================
p("TERR-IMPLANT-GEOTEXTILE",
"Terrasse bois",
"Implantation et préparation du sol pour création d’une terrasse",
"m²",
0.2,
[
  "Implantation de l’emprise et repérage des niveaux finis ; préparation courante et nettoyage de la zone dégagée.",
  "Pose du géotextile sur l’emprise prévue.",
  "Repérage des futurs points d’appui de la structure.",
],
{ conditions:
"Zone dégagée et ancienne terrasse déposée avant intervention. Hors terrassement important, décaissement, compactage mécanique, drainage, évacuation de terre et traitement de réseaux enterrés.",
rentabilite:
"🟠 À contrôler",
tags:
["terrasse",
"création",
"implantation",
"sol",
"géotextile"]
}),

p("TERR-POINTS-APPUI",
"Terrasse bois",
"Réalisation et réglage des points d’appui d’une terrasse",
"m²",
0.4,
[
  "Répartition des appuis selon l’ossature prévue ; mise en place des supports béton ou dalles d’appui nécessaires.",
  "Pose et réglage des pieds ou plots réglables.",
  "Contrôle des niveaux, alignements et stabilité des appuis.",
],
{ conditions:
"Quantité et méthode à confirmer après contrôle du terrain et de la hauteur disponible. Hors fondations profondes, dalle béton complète, étude de sol et reprise d’un terrain instable.",
rentabilite:
"🟠 À contrôler",
tags:
["terrasse",
"création",
"plot béton",
"pied réglable",
"niveau",
"appui"]
}),

p("TERR-OSSATURE-NEUVE",
"Terrasse bois",
"Création d’une structure porteuse neuve en lambourdes",
"m²",
0.45,
[
  "Calepinage et débit des lambourdes selon l’emprise ; pose de la structure porteuse sur les appuis réglés.",
  "Renfort des périphéries, aboutages et zones particulières ; réglage de la planéité, fixation et contrôle de la stabilité.",
  "Pose des bandes de protection prévues sur les lambourdes.",
],
{ conditions:
"Pour une structure courante de terrasse piétonne. Sections, entraxes et doubles lambourdes à adapter aux lames choisies. Hors structure porteuse surélevée, garde-corps, escalier et étude structurelle.",
rentabilite:
"🟠 À contrôler",
tags:
["terrasse",
"création",
"structure neuve",
"lambourdes",
"ossature"]
}),

p("TERR-POSE-LAMES-NEUF",
"Terrasse bois",
"Pose de lames de terrasse sur structure neuve",
"m²",
0.588636,
[
  "Implantation et calepinage courant des lames ; pose avec visserie inox ou clips adaptés au produit retenu.",
  "Respect des jeux, espacements et prescriptions de pose ; réalisation des coupes droites, rives et finitions périphériques courantes.",
  "Contrôle de l’alignement, de la stabilité et nettoyage de fin de pose.",
],
{ conditions:
"Sur structure neuve plane, stable et compatible. Hors fourniture, traitement de finition, marches, trappes, motifs particuliers et coupes complexes facturées séparément. Temps à ajuster pour un système de fixation spécifique.",
rentabilite:
"🟠 À contrôler",
tags:
["terrasse",
"création",
"lames",
"bois",
"composite",
"pose neuve",
"rives"]
}),

p("TERR-PROT-CHEMINEMENT",
"Terrasse bois",
"Protection du cheminement intérieur pour accès au chantier",
"h",
1,
[

  "Protection des sols et des zones de passage concernées",

  "Mise en place d’un cheminement adapté aux manutentions",

  "Dépose des protections en fin d’intervention",

],
{ conditions:
"À quantifier selon le nombre de pièces, les étages, la longueur du cheminement et la fragilité des surfaces.",
rentabilite:
"🟠 À contrôler",
tags:
["terrasse",
"protection",
"intérieur",
"cheminement",
"accès"]
}),

p("TERR-DEPOSE-LAMES",
"Terrasse bois",
"Dépose de lames de terrasse existantes",
"m²",
0.25,
[

  "Dépose méthodique des lames et de leurs fixations accessibles",

  "Regroupement des éléments déposés en vue de leur évacuation",

  "Préservation de la structure porteuse destinée à être conservée",

],
{ conditions:
"Pour des lames démontables sur une structure accessible. Hors dépose ou remplacement des lambourdes, évacuation et frais de traitement.",
rentabilite:
"🟠 À contrôler",
tags:
["terrasse",
"dépose",
"lames",
"bois",
"composite"]
}),

p("TERR-MANUT-ACCES",
"Terrasse bois",
"Manutention en accès difficile",
"h",
1,
[

  "Acheminement manuel des matériaux et de l’outillage",

  "Manutention fractionnée adaptée aux contraintes d’accès",

  "Transport manuel des éléments déposés vers la zone de chargement",

],
{ conditions:
"À quantifier selon les étages, passages intérieurs, longueurs transportables, poids des matériaux et contraintes réelles d’accès. Hors moyen de levage, échafaudage et circulation sur une verrière.",
rentabilite:
"🟠 À contrôler",
tags:
["terrasse",
"manutention",
"accès difficile",
"étage",
"transport manuel"]
}),

p("TERR-CONTROLE-SUPPORT",
"Terrasse bois",
"Contrôle et préparation de la structure porteuse existante",
"m²",
0.15,
[

  "Contrôle visuel de la structure accessible après dépose",

  "Nettoyage des appuis et retrait des fixations résiduelles",

  "Petits réglages nécessaires avant la pose des nouvelles lames",

],
{ conditions:
"Chiffrage établi pour une structure existante saine, stable et compatible avec les nouvelles lames. Toute réparation importante ou tout remplacement de lambourdes est compté séparément.",
rentabilite:
"🟠 À contrôler",
tags:
["terrasse",
"support",
"structure",
"lambourdes",
"préparation"]
}),

p("TERR-POSE-LAMES-BOIS",
"Terrasse bois",
"Pose de lames de terrasse en bois sur structure existante",
"m²",
0.65,
[
  "Implantation et calepinage courant des lames ; pose des lames avec fixations adaptées au bois retenu.",
  "Respect des jeux de dilatation et des espacements nécessaires.",
  "Contrôle de l’alignement et de la stabilité de l’ensemble.",
],
{ conditions:
"Sur structure existante saine, plane, stable et compatible. Hors fourniture des lames et fixations, coupes complexes, finitions de rives, reprise de structure et traitement de finition.",
rentabilite:
"🟠 À contrôler",
tags:
["terrasse",
"bois",
"lames",
"pose",
"cumaru",
"bois exotique"]
}),

p("TERR-COUPES-FINITIONS",
"Terrasse bois",
"Coupes complexes et finitions de terrasse",
"h",
1,
[

  "Traçage et réalisation des coupes biaises ou particulières",

  "Ajustement autour des angles et décrochements",

  "Réalisation des finitions de rives prévues au devis",

],
{ conditions:
"Prestation facturée selon le temps nécessaire. Les coupes droites courantes restent comprises dans la pose des lames.",
rentabilite:
"🟠 À contrôler",
tags:
["terrasse",
"coupe biaise",
"découpe",
"rive",
"finition"]
}),

p("TERR-TRI-EVAC",
"Terrasse bois",
"Tri, chargement et évacuation des éléments déposés",
"h",
1,
[

  "Tri et regroupement des lames et fixations déposées",

  "Chargement dans le véhicule",

  "Transport, déchargement et retour depuis une filière adaptée",

],
{ conditions:
"À quantifier selon le volume, le poids, l’accès et la distance. Hors frais exceptionnels de traitement et trajets supplémentaires.",
rentabilite:
"🟠 À contrôler",
typeTravaux:
"deplacement",
tags:
["terrasse",
"tri",
"chargement",
"évacuation",
"déchèterie"]
}),

p("TERR-SATURATEUR",
"Terrasse bois",
"Application d’un saturateur sur terrasse bois",
"m²",
0.15,
[

  "Dépoussiérage et préparation légère des lames",

  "Application régulière du saturateur prévu",

  "Essuyage des éventuels excédents et contrôle de finition",

],
{ conditions:
"Sur bois propre, sec et compatible avec le produit retenu. Nombre de couches, nettoyage approfondi, dégrisage et renouvellement ultérieur à adapter au chantier.",
rentabilite:
"🟠 À contrôler",
tags:
["terrasse",
"bois",
"saturateur",
"protection",
"entretien",
"uv"]
}),
// ================= TOITURE LEGERE =================
p("TOIT-DIAG",
"Toiture légère",
"Diagnostic visuel ponctuel d’une couverture",
"forfait",
1.5,
[

  "Contrôle visuel des éléments accessibles",

  "Repérage d’une anomalie apparente",

  "Compte rendu de l’observation",

],
{ conditions:
"Accès sécurisé obligatoire. Ne remplace pas un diagnostic spécialisé.",
rentabilite:
"🟠 À contrôler",
tags:
["toiture",
"diagnostic"]
}),

p("TOIT-ELEM",
"Toiture légère",
"Remplacement ponctuel d’un élément de couverture",
"u",
0.5,
[

  "Dépose de l’élément endommagé accessible",

  "Pose de l’élément de remplacement",

  "Contrôle visuel de la zone",

],
{ conditions:
"Intervention ponctuelle uniquement, accès sécurisé, hors réfection de couverture.",
rentabilite:
"🟠 À contrôler",
tags:
["tuile",
"couverture"]
}),

p("TOIT-FINITION",
"Toiture légère",
"Intervention légère de finition de couverture",
"ml",
0.3,
[

  "Contrôle de la zone",

  "Pose ou reprise ponctuelle de l’élément de finition prévu",

  "Fixations et ajustements courants",

],
{ conditions:
"Accès sécurisé obligatoire. Hors étanchéité lourde et réfection complète.",
rentabilite:
"🟠 À contrôler",
tags:
["rive",
"finition",
"toiture"]
}),
// ================= HABILLAGE SOUS-FACE =================
p("TOIT-HAB-DEPOSE-COMP",
"Toiture légère",
"Dépose complète d’un habillage de sous-face",
"m²",
0.22,
[
  "Protection et préparation de la zone d’intervention ; dépose complète de l’habillage existant.",
  "Retrait des fixations accessibles devenues inutiles ; regroupement des éléments déposés.",
  "Contrôle visuel du support rendu accessible.",
],

  {

    conditions:

      "Hors réparation ou remplacement des éléments porteurs découverts après dépose et hors évacuation en déchèterie.",

    rentabilite:
"🟠 À contrôler",

    tags:
[

      "lambris",

      "sous-face",

      "sous toiture",

      "dépose",

      "habillage",
],}
),

p("TOIT-HABILLAGE",
"Toiture légère",
"Pose / remplacement d’un habillage sous toiture",
"m²",
0.45,
[

  "Dépose locale si prévue",

  "Découpe et pose de l’habillage",

  "Ajustements et finitions courantes",

],
{ conditions:
"Hors intervention structurelle sur charpente.",
tags:
["lambris",
"sous toiture"]
}),

p(
  "TOIT-HAB-REPOSE",
  "Toiture légère",
  "Repose d’un habillage de sous-face existant",
  "m²",
  0.45,
  [
  "Contrôle visuel des éléments déposés et du support accessible ; remise en place de l’habillage existant conservé.",
  "Remplacement ou complément des fixations courantes si nécessaire ; ajustements et finitions périphériques courantes.",
  "Contrôle visuel de la bonne tenue de l’ensemble.",
],
  {
    conditions:
      "Repose sous réserve de l’état des éléments existants et du support après dépose. Les éléments détériorés, déformés ou ne permettant pas une repose correcte ne sont pas compris et feront l’objet d’un accord complémentaire. Hors réparation de charpente, structure ou infiltration.",
    rentabilite: "🟠 À contrôler",
    tags: [
      "lambris",
      "sous-face",
      "sous toiture",
      "habillage",
      "repose",
      "réemploi",
      "existant",
    ],
  }
),

p("TOIT-HAB-PVC",
"Toiture légère",
"Pose d’un habillage PVC de sous-face",
"m²",
0.5,
[
  "Contrôle du support existant accessible ; implantation de l’habillage.",
  "Pose des profils de départ et de finition ; découpe et pose des lames PVC.",
  "Fixation sur support adapté ; ajustements et finitions périphériques.",
],

  {

    conditions:

      "Support existant sain, stable et apte à recevoir l’habillage. Fourniture PVC adaptée à l’usage prévu. Hors réparation de charpente, structure ou infiltration.",

    rentabilite:
"🟠 À contrôler",

    tags:
[

      "PVC",

      "lambris PVC",

      "sous-face",

      "sous toiture",

      "habillage",

      "extérieur",
], }),

// ================= JARDIN - REMISE EN ÉTAT =================

p("JAR-TONTE",
"Jardin", "Tonte d’entretien d’une pelouse",
"m²", 0.01, [

   "Préparation et contrôle de la zone accessible",

   "Tonte de la surface prévue au devis",

   "Réalisation des finitions courantes",

 ],

 {

   conditions:

     "Pour une pelouse régulièrement entretenue, sur terrain courant, dégagé et accessible. Herbe haute, débroussaillage, ramassage et évacuation comptés séparément.",

   tags: [

     "jardin",

     "tonte",

     "pelouse",

     "entretien", ], }),

p("JAR-DEBROU",
"Jardin", "Débroussaillage léger", "m²",
0.02, [

   "Préparation et contrôle de la zone accessible",

   "Débroussaillage léger de la surface prévue",

   "Regroupement sommaire des déchets verts",

 ],

 {

   conditions:

     "Pour une végétation légère et un terrain accessible. Hors végétation très dense, ronces importantes, coupe mécanisée lourde, ramassage complet et évacuation.",

   rentabilite: "🟠 À contrôler",

   tags: [

     "jardin",

     "débroussaillage",

     "herbe haute",

     "végétation",  ],}),

p(
"JAR-HAIE", "Jardin", "Taille d’entretien d’une haie", "ml", 0.15, [
  "Préparation de la zone d’intervention ; taille d’entretien des faces accessibles.",
  "Taille du dessus de la haie lorsqu’il est accessible ; réalisation des finitions courantes.",
  "Regroupement des déchets de taille.",
],

 {

   conditions:

     "Pour une haie courante jusqu’à environ 2 m de hauteur, accessible et régulièrement entretenue. Tarif à adapter selon hauteur, largeur, densité et difficultés d’accès. Ramassage complet et évacuation comptés séparément.",

   rentabilite: "🟠 À contrôler",

   tags: [

     "jardin",

     "haie",

     "taille",

     "entretien", ], }),

p(
"JAR-ARBUSTE", "Jardin", "Taille et entretien d’arbustes", "h", 1, [
  "Repérage des végétaux concernés ; taille d’entretien des arbustes prévus.",
  "Réalisation des finitions accessibles.",
  "Regroupement sommaire des déchets verts.",
],

 {

   conditions:

     "Prestation facturée selon le temps nécessaire. Hors élagage spécialisé, abattage et travail nécessitant un déplacement dans l’arbre. Ramassage complet et évacuation comptés séparément.",

   tags: [

     "jardin",

     "arbuste",

     "taille",

     "entretien", ], }),

p("JAR-RAMASSAGE",
"Jardin", "Ramassage des déchets verts", "m²",
0.008, [

   "Ramassage des déchets verts issus de l’intervention",

   "Regroupement des déchets dans la zone prévue",

   "Préparation pour stockage sur place ou évacuation",

 ],

 {

   conditions:

     "À utiliser lorsque le ramassage complet n’est pas déjà compris dans une prestation facturée au temps. Hors transport et frais de traitement.",

   rentabilite: "🟠 À contrôler",

   tags: [

     "jardin",

     "déchets verts",

     "ramassage",

     "nettoyage", ], }),

p("JAR-NET-H",
"Jardin", "Ramassage et nettoyage extérieur",
"h", 1, [
  "Ramassage des déchets végétaux ou salissures courantes ; nettoyage des bordures et zones accessibles.",
  "Regroupement des déchets.",
  "Nettoyage sommaire de fin d’intervention.",
],

 {

   conditions:

     "Prestation facturée selon le temps nécessaire. Hors nettoyage spécialisé, enlèvement d’encombrants et évacuation en déchèterie.",

   tags: [

     "jardin",

     "extérieur",

     "nettoyage",

     "ramassage", ], }),

p(
"JAR-EVAC", "Jardin", "Évacuation de déchets verts", "forfait", 2, [
  "Chargement des déchets verts préparés ; transport vers une filière adaptée.",
  "Déchargement des déchets.",
  "Retour de l’intervention.",
],

 {

   prixFixe: 70,

   conditions:

     "Forfait de base à adapter selon le volume, le poids, la distance, le nombre de trajets et les éventuels frais de traitement.",

   typeTravaux: "deplacement",

   rentabilite: "🟠 À adapter",

   tags: [

     "jardin",

     "déchets verts",

     "évacuation",

     "transport",

     "déchèterie", ],} ),

p("JAR-H",
"Jardin", "Intervention courante d’entretien extérieur", "h", 1, [
  "Préparation de la zone d’intervention ; réalisation de l’entretien extérieur prévu au devis.",
  "Regroupement sommaire des déchets produits.",
  "Nettoyage courant de fin d’intervention.",
],

 {

   conditions:

     "Pour une intervention extérieure courante ne correspondant pas à une prestation plus précise du catalogue. Évacuation comptée séparément.",

   tags: [

     "jardin",

     "extérieur",

     "entretien",

     "intervention courante", ], } ),

p("JAR-REMISE-ETAT",
"Jardin", "Remise en état d’un espace vert",
"h", 1, [
  "Préparation et contrôle de la zone d’intervention ; tonte ou débroussaillage selon l’état de la végétation.",
  "Taille légère des arbustes prévue au devis ; nettoyage des bordures et zones accessibles.",
  "Ramassage et regroupement des déchets verts ; nettoyage sommaire de fin d’intervention.",
],

 {

   conditions:

     "Prestation globale facturée selon le temps nécessaire. À utiliser lorsque plusieurs travaux d’entretien sont mélangés. Ne pas cumuler avec les lignes détaillées pour les mêmes travaux. Hors élagage spécialisé, abattage et évacuation.",

   rentabilite: "🟠 À contrôler",

   tags: [

     "jardin",

     "remise en état",

     "espace vert",

     "tonte",

     "débroussaillage",

     "arbuste",

     "nettoyage",  ],} ),
// ================= DEPLACEMENT / LOGISTIQUE =================
p("deplacement_premier_jour_chantier",
"Déplacement / logistique",
"Déplacement premier jour chantier",
"km",
0,
[

  "Déplacement aller-retour chantier",

  "Temps de trajet et usure du véhicule",

],
{ prixFixe:
0.75,
conditions:
"Tarif par kilomètre aller-retour, premier passage chantier.",
typeTravaux:
"deplacement",
tags:
["déplacement",
"km"]
}),

p("deplacement_jours_suivants",
"Déplacement / logistique",
"Déplacement jours suivants",
"km",
0,
[

  "Déplacement aller-retour chantier",

  "Trajet journalier",

],
{ prixFixe:
0.7,conditions:
"Tarif par kilomètre aller-retour après le premier jour.",
typeTravaux:
"deplacement",
tags:
["déplacement",
"km"]
}),

p("forfait_mise_en_place_chantier",
"Déplacement / logistique",
"Forfait mise en place chantier",
"forfait",
0,
[

  "Organisation du chantier",

  "Chargement du matériel",

  "Temps logistique de mise en place",

],
{ prixFixe:
20,
conditions:
"Forfait logistique chantier.",
typeTravaux:
"deplacement",
tags:
["logistique",
"mise en place"]
}),

p(
  "LOG-ACCES-MOBILE-HAUTEUR",
  "Déplacement / logistique",
  "Mise en place d’un accès mobile pour travail en hauteur",
  "forfait",
  2,
  [
    "Installation et sécurisation du moyen d’accès adapté à la hauteur prévue.",
    "Déplacements nécessaires pendant l’intervention.",
    "Repli et rangement du matériel en fin de travaux.",
  ],
  {
    conditions:
      "Pour intervention intérieure sur sol stable et dégagé, avec échafaudage roulant ou équipement équivalent. Hors location ou fourniture du matériel, nacelle, montage complexe, protection renforcée du sol et intervention au-dessus d’un vide.",
    rentabilite: "🟠 À contrôler",
    tags: [
      "logistique",
      "accès",
      "hauteur",
      "échafaudage roulant",
      "travail en hauteur",
      "intérieur",
    ],
  }
),


// ================= CLOISONS / PLACO - COMPLEMENTS =================

p(
  "MAC-CLOISON-CARREAUX-PLATRE",
  "Maçonnerie légère",
  "Création d’une cloison en carreaux de plâtre",
  "m²",
  1.05,
  [
  "Implantation et traçage de la cloison ; préparation des liaisons avec les supports existants.",
  "Montage des carreaux de plâtre avec liant adapté ; réalisation des découpes et ajustements courants.",
  "Création des réservations prévues au devis ; dressage et préparation courante des raccords avant finition.",
],
  {
    conditions:
      "Surface calculée sur une face de cloison finie. Épaisseur et type de carreaux à adapter au chantier. Hors fourniture, bloc-porte, dépose de l’existant, évacuation des gravats, reprise structurelle, réseaux intégrés, ratissage généralisé et peinture. Pour une séparation de logement vers palier ou partie commune, la composition retenue doit être compatible avec les exigences applicables au bâtiment.",
    rentabilite: "🟠 À contrôler",
    tags: [
      "maçonnerie",
      "cloison",
      "carreau de plâtre",
      "carreaux de plâtre",
      "Promonta",
      "caroplatre",
      "séparation",
      "mur intérieur",
    ],
  }
),

p("PLAC-CLOISON-DEPOSE",
"Placo",
"Dépose d’une cloison légère existante",
"m²",
0.3,
[
  "Protection de la zone d’intervention ; dépose méthodique de la cloison existante.",
  "Retrait des éléments de fixation accessibles.",
  "Regroupement des éléments déposés et gravats.",
],
{ conditions:
"Pour cloison légère non porteuse de type carreaux de plâtre, Promonta ou plaques de plâtre. Hors dépose de bloc-porte, évacuation en déchèterie, désamiantage, reprise structurelle et réseaux intégrés.",
rentabilite:
"🟠 À contrôler",
tags:
["cloison","dépose","démolition","carreaux de plâtre","Promonta","placo"]
}),

p("PLAC-CLOISON-BA13",
"Placo",
"Création d’une cloison sur ossature métallique avec plaques de plâtre",
"m²",
0.8,
[
  "Implantation et traçage de la cloison ; pose des rails et montants métalliques.",
  "Mise en place des renforts courants nécessaires ; découpe et pose des plaques de plâtre sur les deux faces.",
  "Réalisation des ajustements périphériques.",
],
{ conditions:
"Surface calculée sur une face de cloison finie, plaques sur les deux faces comprises. Hors isolant, bandes et enduits, peinture, renfort spécifique pour charge lourde et création ou modification de réseaux.",
rentabilite:
"🟠 À contrôler",
tags:
["placo","cloison","BA13","ossature métallique","création"]
}),

p("PLAC-CLOISON-RENFORT-PORTE",
"Placo",
"Renforcement d’une cloison pour intégration d’un bloc-porte",
"u",
1.5,
[
  "Implantation de l’ouverture ; renforcement de l’ossature au droit du bloc-porte.",
  "Création du chevêtre et des montants nécessaires.",
  "Contrôle de l’aplomb et des dimensions de réservation.",
],
{ conditions:
"Pour intégration d’un bloc-porte courant dans une cloison légère neuve. Hors fourniture et pose du bloc-porte.",
rentabilite:
"🟠 À contrôler",
tags:
["placo","cloison","porte","bloc-porte","renfort","chevêtre"]
}),


p("PLAC-CLOISON-SEPARATIVE-RENF",
"Placo",
"Création d’une cloison séparative renforcée sur ossature métallique",
"m²",
1.15,
[
  "Implantation et traçage de la cloison ; pose d’une ossature métallique renforcée adaptée à la configuration.",
  "Mise en place d’un isolant dans l’ossature ; pose de parements adaptés sur les deux faces.",
  "Découpes et ajustements périphériques ; traitement courant des raccords avec les supports existants.",
],
{ conditions:
"Surface calculée sur une face de cloison finie, parements sur les deux faces et isolant compris. Prestation destinée notamment aux séparations entre un logement et une circulation, un palier ou une partie commune. Composition exacte des parements, de l’isolant et de l’ossature à adapter aux exigences applicables au bâtiment, notamment acoustiques et de résistance au feu. Hors bandes et enduits de finition, peinture, bloc-porte, renfort spécifique de bloc-porte, modification de réseaux et travaux structurels.",
rentabilite:
"🟠 À contrôler",
tags:
["placo","cloison","séparative","renforcée","logement","palier","partie commune","acoustique","feu","isolation"]
}),

// ================= BRICOLAGE / MENUISERIE LEGERE - COMPLEMENTS =================
p("BRI-BLOC-PORTE-DEPOSE",
"Bricolage / Menuiserie légère",
"Dépose soignée d’un bloc-porte existant à conserver",
"u",
1.5,
[
  "Protection de la zone d’intervention ; dépose de l’ouvrant.",
  "Dépose soigneuse de l’huisserie ou du dormant ; retrait des fixations accessibles.",
  "Stockage provisoire des éléments conservés.",
],
{ conditions:
"Pour bloc-porte existant destiné à être reposé. Hors réparation importante, remplacement du bloc-porte et démolition de la cloison.",
rentabilite:
"🟠 À contrôler",
tags:
["porte","bloc-porte","dépose","huisserie","conservation"]
}),

p("BRI-BLOC-PORTE-REPOSE",
"Bricolage / Menuiserie légère",
"Repose et réglage d’un bloc-porte existant",
"u",
2,
[
  "Mise en place du bloc-porte conservé ; contrôle de l’aplomb, du niveau et des jeux.",
  "Fixation adaptée au support ; repose de l’ouvrant.",
  "Réglage et essais de fonctionnement.",
],
{ conditions:
"Pour repose d’un bloc-porte existant en état compatible avec sa réutilisation. Hors réparation importante du bloc-porte, fourniture de quincaillerie et reprises importantes du support.",
rentabilite:
"🟠 À contrôler",
tags:
["porte","bloc-porte","repose","huisserie","réglage"]
}),

p("BRI-POIGNEE-FENETRE-REMPL",
"Bricolage / Menuiserie légère",
"Remplacement d’une poignée de fenêtre",
"u",
0.5,
[
  "Dépose de la poignée existante ; contrôle de la fixation et du mécanisme accessible.",
  "Pose de la nouvelle poignée.",
  "Réglage et essai de fonctionnement.",
],
{ conditions:
"Pour remplacement simple d’une poignée compatible avec la menuiserie existante. Hors remplacement ou réparation du mécanisme de fermeture.",
rentabilite:
"🟠 À contrôler",
tags:
["fenêtre","poignée","remplacement","quincaillerie"]
}),

// ================= SOLS - COMPLEMENT =================
p("SOL-SEUIL-PORTE",
"Sols",
"Pose d’une barre de seuil",
"u",
0.5,
[
  "Prise de mesure et repérage ; découpe de la barre de seuil.",
  "Pose et fixation adaptées au support.",
  "Contrôle et finitions courantes.",
],
{ conditions:
"Pour barre de seuil droite de dimensions courantes. Hors reprise importante du sol ou différence de niveau nécessitant un profil spécifique.",
rentabilite:
"🟠 À contrôler",
tags:
["sol","seuil","barre de seuil","inox","porte"]
}),


// ================= COMPLÉMENTS RÉUTILISABLES - RÉNOVATION / DOUCHE =================
p(
  "PEINT-VOLET-RENOV-SURFACE-2C", "Peinture", "Préparation et peinture de volets - 2 couches", "m²",
  0.9,
  [
  "Grattage, ponçage et primaire local adapté au support.",
  "Deux couches sur les faces et chants prévus ; dépose et repose courantes si nécessaires."
],
  {
  "conditions": "Surface correspondant à la somme des faces réellement peintes, comptées une seule fois. Préparation courante de volets à panneaux bois ou métal. Hors décapage intégral, persiennes complexes, réparation importante, fourniture et moyen d’accès spécifique. Ne pas cumuler avec une autre préparation ou peinture de volet pour les mêmes faces.",
  "tags": [
    "volet",
    "peinture",
    "deux faces",
    "rénovation",
    "surface"
  ]
}
),
p(
  "PEINT-PORTE-BOIS-RENOV-FACE-2C", "Peinture", "Préparation et peinture d’une face de porte bois - 2 couches", "u",
  3.5,
  [
  "Protection des accessoires, grattage, ponçage et primaire local.",
  "Deux couches de peinture adaptée sur une face et les chants accessibles."
],
  {
  "conditions": "Une unité correspond à une face d’ouvrant bois courant jusqu’à environ 3 m². Hors dormant, décapage intégral, réparation importante et fourniture. Adapter pour reliefs complexes. Ne pas cumuler avec une autre préparation ou peinture de la même face.",
  "tags": [
    "porte",
    "bois",
    "peinture",
    "rénovation",
    "face"
  ]
}
),
p(
  "PLOMB-REC-DCH-DEPOSE", "Plomberie / Sanitaires", "Dépose d’un receveur de douche existant", "u",
  2,
  [
  "Désolidarisation et dépose du receveur existant.",
  "Déconnexion de la bonde accessible et protection de l’évacuation."
],
  {
  "conditions": "Receveur et raccordement accessibles après dépose de la paroi. Hors dépose de faïence, démolition importante du socle, modification des réseaux et évacuation des déchets. État du support à contrôler après ouverture.",
  "tags": [
    "receveur",
    "douche",
    "dépose"
  ]
}
),
p(
  "PLOMB-REC-DCH-POS-SIMPLE", "Plomberie / Sanitaires", "Pose d’un receveur de douche sur raccordements existants", "u",
  4,
  [
  "Pose et calage sur support sain ; installation de la bonde et raccordement.",
  "Contrôle des écoulements et fuites ; joints périphériques du receveur."
],
  {
  "conditions": "Receveur courant jusqu’à environ 170 × 90 cm, compatible avec les attentes accessibles. Hors dépose, reprise importante du sol, création ou déplacement des réseaux, faïence, protection à l’eau sous faïence et fourniture. Respecter la notice du receveur et les séchages. Ne pas ajouter les mêmes joints périphériques à CAR-SILICONE.",
  "tags": [
    "receveur",
    "douche",
    "pose",
    "remplacement",
    "raccordement"
  ]
}
),
p(
  "PLOMB-COL-DCH-DEPOSE-REPOSE", "Plomberie / Sanitaires", "Dépose et repose d’une colonne de douche conservée", "u",
  1.5,
  [
  "Déconnexion, dépose soigneuse et stockage de la colonne.",
  "Repose sur fixations adaptées, raccordement et contrôle des fuites."
],
  {
  "conditions": "Colonne et mitigeur existants réutilisables, raccordements conservés et accessibles. Hors modification des réseaux encastrés, réparation de l’équipement et fourniture. Pas de remplacement inclus. Renfort du support à prévoir dans la reconstruction de cloison.",
  "tags": [
    "colonne",
    "douche",
    "dépose",
    "repose",
    "réemploi"
  ]
}
),
p(
  "MAC-CLOISON-REPRISE-LOCAL-HUMIDE", "Maçonnerie", "Reconstruction localisée d’une cloison de pièce d’eau", "m²",
  2.4,
  [
  "Dépose contrôlée de la zone dégradée et reconstruction adaptée à l’existant.",
  "Renforts courants et raccords ; finition locale des deux faces avant revêtement."
],
  {
  "conditions": "Surface mesurée sur une seule face de la cloison, traitement des deux côtés inclus. Base pour une reprise localisée non porteuse d’environ 1 à 3 m². Carreaux de plâtre hydrofuges de même épaisseur ou ossature avec parement hydrofuge H1 côté humide ; composition, renforts et raccords à préciser après contrôle. Hors faïence, protection à l’eau, peinture, évacuation, réseaux, extension des dégâts et fourniture. Ne pas cumuler avec dépose de cloison, ossature, plaques, bandes ou ratissage déjà compris pour cette zone.",
  "tags": [
    "cloison",
    "reprise",
    "pièce d’eau",
    "Promonta",
    "carreaux de plâtre",
    "hydrofuge",
    "BA13"
  ]
}
),
p(
  "CAR-REPRISE-SOL-LOCALISEE", "Carrelage / Faïence", "Reprise localisée d’un sol carrelé", "forfait",
  2,
  [
  "Préparation locale du support et pose des carreaux de raccord.",
  "Découpes, joints et nettoyage de la zone reprise."
],
  {
  "conditions": "Petite reprise jusqu’à environ 1 m² sur support sain, sans réfection complète de chape ni étanchéité de sol. Carreaux adaptés à préciser ; concordance exacte avec l’existant non garantie. Hors réparation importante du support et fourniture. Ne pas cumuler avec CAR-PREP, CAR-SOL et CAR-JOINT pour la même reprise.",
  "tags": [
    "carrelage",
    "sol",
    "reprise",
    "raccord",
    "douche"
  ]
}
),
];

// Ordre validé : étapes du chantier puis sous-catégories.
const CLASSEMENT_CHANTIER: Record<string, {
  categorieChantier: string; sousCategorie: string; ordreCatalogue: number;
}> = {
  "NET-CANAPE-TEXTILE": {"categorieChantier": "10. Évacuation et nettoyage", "sousCategorie": "Nettoyage final et extérieur", "ordreCatalogue": 184.1},
  "NET-MATELAS": {"categorieChantier": "10. Évacuation et nettoyage", "sousCategorie": "Nettoyage final et extérieur", "ordreCatalogue": 184.2},
  "NET-MUR-LOCAL": {"categorieChantier": "10. Évacuation et nettoyage", "sousCategorie": "Nettoyage final et extérieur", "ordreCatalogue": 184.3},
  "ELEC-PRISE-REFIX": {"categorieChantier": "05. Réseaux et équipements techniques", "sousCategorie": "Électricité : connexions et appareillage", "ordreCatalogue": 43.1},
  "CUI-HOTTE-REMPL": {"categorieChantier": "08. Équipements et finitions", "sousCategorie": "Cuisine : évier et équipements", "ordreCatalogue": 121.1},
  "EQP-MICRO-ONDES-POS-LIBRE": {"categorieChantier": "08. Équipements et finitions", "sousCategorie": "Cuisine : évier et équipements", "ordreCatalogue": 122.1},
  "BRI-PLACARD-RAILS-ROULETTES-REMPL": {"categorieChantier":"11. Entretien, dépannage et interventions globales","sousCategorie":"Portes, fenêtres et quincaillerie","ordreCatalogue":194.5},
  "BRI-PLACARD-COULISSANT-REMPL": {"categorieChantier":"08. Équipements et finitions","sousCategorie":"Menuiseries intérieures et accessoires","ordreCatalogue":106.5},
  "BRI-SERRURE-ENCASTREE-REMPL": {"categorieChantier":"11. Entretien, dépannage et interventions globales","sousCategorie":"Portes, fenêtres et quincaillerie","ordreCatalogue":195.5},
  "EXT-FERMETURE-GRILLAGE-SUR-MESURE": {"categorieChantier":"09. Aménagements extérieurs et jardin","sousCategorie":"Pergolas et métallerie","ordreCatalogue":156.5},
  "BRI-POUBELLE-MURALE-POS": {"categorieChantier":"08. Équipements et finitions","sousCategorie":"Menuiseries intérieures et accessoires","ordreCatalogue":108.5},
  "MAC-TRAVERSEE-PAROI-RESEAU": {"categorieChantier":"03. Maçonnerie et structure","sousCategorie":"Reprises maçonnées et réservations","ordreCatalogue":26.5},
  "PLOMB-PIQUAGE-ALIMENTATION": {"categorieChantier":"05. Réseaux et équipements techniques","sousCategorie":"Plomberie : alimentations et distribution","ordreCatalogue":36.1},
  "PLOMB-VANNE-ARRET": {"categorieChantier":"05. Réseaux et équipements techniques","sousCategorie":"Plomberie : alimentations et distribution","ordreCatalogue":36.2},
  "PLOMB-CANALISATION-TRANCHEE": {"categorieChantier":"05. Réseaux et équipements techniques","sousCategorie":"Plomberie : alimentations et distribution","ordreCatalogue":36.3},
  "PLOMB-REGARD-VISITE": {"categorieChantier":"05. Réseaux et équipements techniques","sousCategorie":"Plomberie : alimentations et distribution","ordreCatalogue":36.4},
  "PLOMB-DERIVATION-ATTENTE": {"categorieChantier":"05. Réseaux et équipements techniques","sousCategorie":"Plomberie : alimentations et distribution","ordreCatalogue":36.5},
  "PLOMB-ROBINET-PUISAGE-REMONTEE": {"categorieChantier":"08. Équipements et finitions","sousCategorie":"Sanitaires : vasques et robinetterie","ordreCatalogue":126.5},
  "PLOMB-ESSAI-RESEAU-EAU": {"categorieChantier":"05. Réseaux et équipements techniques","sousCategorie":"Plomberie : alimentations et distribution","ordreCatalogue":36.6},
  "MAC-OUVERTURE-CLOISON-LOCAL": {"categorieChantier": "02. Déposes et démolition", "sousCategorie": "Cloisons, plafonds et menuiseries", "ordreCatalogue": 19},
  "PLOMB-EVAC-CREATION": {"categorieChantier": "05. Réseaux et équipements techniques", "sousCategorie": "Plomberie : raccordements et évacuations", "ordreCatalogue": 38},
  "BRI-TRAPPE-VISITE-SUR-MESURE": {"categorieChantier": "08. Équipements et finitions", "sousCategorie": "Menuiseries intérieures et accessoires", "ordreCatalogue": 111},
  "deplacement_premier_jour_chantier": {
    "categorieChantier": "01. Installation du chantier",
    "sousCategorie": "Déplacements et installation",
    "ordreCatalogue": 0
  },
  "deplacement_jours_suivants": {
    "categorieChantier": "01. Installation du chantier",
    "sousCategorie": "Déplacements et installation",
    "ordreCatalogue": 1
  },
  "forfait_mise_en_place_chantier": {
    "categorieChantier": "01. Installation du chantier",
    "sousCategorie": "Déplacements et installation",
    "ordreCatalogue": 2
  },
  "PEINT-PROT": {
    "categorieChantier": "01. Installation du chantier",
    "sousCategorie": "Protections et accès",
    "ordreCatalogue": 3
  },
  "TERR-PROT-CHEMINEMENT": {
    "categorieChantier": "01. Installation du chantier",
    "sousCategorie": "Protections et accès",
    "ordreCatalogue": 4
  },
  "LOG-ACCES-MOBILE-HAUTEUR": {
    "categorieChantier": "01. Installation du chantier",
    "sousCategorie": "Protections et accès",
    "ordreCatalogue": 5
  },
  "TERR-MANUT-ACCES": {
    "categorieChantier": "01. Installation du chantier",
    "sousCategorie": "Approvisionnement et manutention",
    "ordreCatalogue": 6
  },
  "EXT-CLOTURE-APPRO-MANUT": {
    "categorieChantier": "01. Installation du chantier",
    "sousCategorie": "Approvisionnement et manutention",
    "ordreCatalogue": 7
  },
  "PLOMB-PAROI-DEP": {
    "categorieChantier": "02. Déposes et démolition",
    "sousCategorie": "Sanitaires et équipements",
    "ordreCatalogue": 8
  },
  "PLOMB-REC-DCH-DEPOSE": {
    "categorieChantier": "02. Déposes et démolition",
    "sousCategorie": "Sanitaires et équipements",
    "ordreCatalogue": 9
  },
  "PLOMB-DEPOSE-EQP": {
    "categorieChantier": "02. Déposes et démolition",
    "sousCategorie": "Sanitaires et équipements",
    "ordreCatalogue": 10
  },
  "EQP-DEPOSE": {
    "categorieChantier": "02. Déposes et démolition",
    "sousCategorie": "Sanitaires et équipements",
    "ordreCatalogue": 11
  },
  "CUI-PLAN-DEPOSE": {
    "categorieChantier": "02. Déposes et démolition",
    "sousCategorie": "Sanitaires et équipements",
    "ordreCatalogue": 12
  },
  "DECO-DEPOSE-MURAL": {
    "categorieChantier": "02. Déposes et démolition",
    "sousCategorie": "Revêtements de murs et sols",
    "ordreCatalogue": 13
  },
  "CAR-DEPOSE": {
    "categorieChantier": "02. Déposes et démolition",
    "sousCategorie": "Revêtements de murs et sols",
    "ordreCatalogue": 14
  },
  "SOL-DEPOSE": {
    "categorieChantier": "02. Déposes et démolition",
    "sousCategorie": "Revêtements de murs et sols",
    "ordreCatalogue": 15
  },
  "SOL-PLINTHE-DEPOSE": {
    "categorieChantier": "02. Déposes et démolition",
    "sousCategorie": "Revêtements de murs et sols",
    "ordreCatalogue": 16
  },
  "PLAC-FAUX-PLAFOND-DEPOSE": {
    "categorieChantier": "02. Déposes et démolition",
    "sousCategorie": "Cloisons, plafonds et menuiseries",
    "ordreCatalogue": 17
  },
  "PLAC-CLOISON-DEPOSE": {
    "categorieChantier": "02. Déposes et démolition",
    "sousCategorie": "Cloisons, plafonds et menuiseries",
    "ordreCatalogue": 18
  },
  "BRI-BLOC-PORTE-DEPOSE": {
    "categorieChantier": "02. Déposes et démolition",
    "sousCategorie": "Cloisons, plafonds et menuiseries",
    "ordreCatalogue": 20
  },
  "TOIT-HAB-DEPOSE-COMP": {
    "categorieChantier": "02. Déposes et démolition",
    "sousCategorie": "Ouvrages extérieurs",
    "ordreCatalogue": 21
  },
  "TERR-DEPOSE-LAMES": {
    "categorieChantier": "02. Déposes et démolition",
    "sousCategorie": "Ouvrages extérieurs",
    "ordreCatalogue": 22
  },
  "BRI-BAL-DEPOSE-BLOC": {
    "categorieChantier": "02. Déposes et démolition",
    "sousCategorie": "Ouvrages extérieurs",
    "ordreCatalogue": 23
  },
  "MAC-ENCADREMENT-OUVERTURE-REP": {
    "categorieChantier": "03. Maçonnerie et structure",
    "sousCategorie": "Reprises maçonnées et réservations",
    "ordreCatalogue": 24
  },
  "BRI-BAL-PREP": {
    "categorieChantier": "03. Maçonnerie et structure",
    "sousCategorie": "Reprises maçonnées et réservations",
    "ordreCatalogue": 25
  },
  "BRI-BAL-FIN-MAC": {
    "categorieChantier": "03. Maçonnerie et structure",
    "sousCategorie": "Reprises maçonnées et réservations",
    "ordreCatalogue": 26
  },
  "TOIT-ELEM": {
    "categorieChantier": "04. Toiture et enveloppe extérieure",
    "sousCategorie": "Couverture",
    "ordreCatalogue": 27
  },
  "TOIT-FINITION": {
    "categorieChantier": "04. Toiture et enveloppe extérieure",
    "sousCategorie": "Couverture",
    "ordreCatalogue": 28
  },
  "TOIT-HABILLAGE": {
    "categorieChantier": "04. Toiture et enveloppe extérieure",
    "sousCategorie": "Sous-faces et habillages",
    "ordreCatalogue": 29
  },
  "TOIT-HAB-REPOSE": {
    "categorieChantier": "04. Toiture et enveloppe extérieure",
    "sousCategorie": "Sous-faces et habillages",
    "ordreCatalogue": 30
  },
  "TOIT-HAB-PVC": {
    "categorieChantier": "04. Toiture et enveloppe extérieure",
    "sousCategorie": "Sous-faces et habillages",
    "ordreCatalogue": 31
  },
  "PEINT-EXT-NET-HP": {
    "categorieChantier": "04. Toiture et enveloppe extérieure",
    "sousCategorie": "Façades et maçonneries extérieures",
    "ordreCatalogue": 32
  },
  "PEINT-FACADE-PREP-LEG": {
    "categorieChantier": "04. Toiture et enveloppe extérieure",
    "sousCategorie": "Façades et maçonneries extérieures",
    "ordreCatalogue": 33
  },
  "PEINT-FACADE-1C": {
    "categorieChantier": "04. Toiture et enveloppe extérieure",
    "sousCategorie": "Façades et maçonneries extérieures",
    "ordreCatalogue": 34
  },
  "PEINT-FACADE-2C": {
    "categorieChantier": "04. Toiture et enveloppe extérieure",
    "sousCategorie": "Façades et maçonneries extérieures",
    "ordreCatalogue": 35
  },
  "PEINT-ENCADREMENT-EXT-2C": {
    "categorieChantier": "04. Toiture et enveloppe extérieure",
    "sousCategorie": "Façades et maçonneries extérieures",
    "ordreCatalogue": 36
  },
  "PLOMB-RACC": {
    "categorieChantier": "05. Réseaux et équipements techniques",
    "sousCategorie": "Plomberie : raccordements et évacuations",
    "ordreCatalogue": 37
  },
  "PLOMB-SIPHON": {
    "categorieChantier": "05. Réseaux et équipements techniques",
    "sousCategorie": "Plomberie : raccordements et évacuations",
    "ordreCatalogue": 39
  },
  "PLOMB-REC-DCH": {
    "categorieChantier": "05. Réseaux et équipements techniques",
    "sousCategorie": "Douche : pose du receveur",
    "ordreCatalogue": 40
  },
  "PLOMB-REC-DCH-POS-SIMPLE": {
    "categorieChantier": "05. Réseaux et équipements techniques",
    "sousCategorie": "Douche : pose du receveur",
    "ordreCatalogue": 41
  },
  "ELEC-SORTIE": {
    "categorieChantier": "05. Réseaux et équipements techniques",
    "sousCategorie": "Électricité : connexions et appareillage",
    "ordreCatalogue": 42
  },
  "ELEC-PRISE": {
    "categorieChantier": "05. Réseaux et équipements techniques",
    "sousCategorie": "Électricité : connexions et appareillage",
    "ordreCatalogue": 43
  },
  "ELEC-INT": {
    "categorieChantier": "05. Réseaux et équipements techniques",
    "sousCategorie": "Électricité : connexions et appareillage",
    "ordreCatalogue": 44
  },
  "ELEC-APP": {
    "categorieChantier": "05. Réseaux et équipements techniques",
    "sousCategorie": "Électricité : connexions et appareillage",
    "ordreCatalogue": 45
  },
  "VMC-TRAVERSEE-MUR": {
    "categorieChantier": "05. Réseaux et équipements techniques",
    "sousCategorie": "Ventilation : passages et équipements",
    "ordreCatalogue": 46
  },
  "VMC-GROUPE": {
    "categorieChantier": "05. Réseaux et équipements techniques",
    "sousCategorie": "Ventilation : passages et équipements",
    "ordreCatalogue": 47
  },
  "VMC-EXTRACTEUR": {
    "categorieChantier": "05. Réseaux et équipements techniques",
    "sousCategorie": "Ventilation : passages et équipements",
    "ordreCatalogue": 48
  },
  "VMC-ENTREE-AIR": {
    "categorieChantier": "05. Réseaux et équipements techniques",
    "sousCategorie": "Ventilation : passages et équipements",
    "ordreCatalogue": 49
  },
  "VMC-BOUCHE": {
    "categorieChantier": "05. Réseaux et équipements techniques",
    "sousCategorie": "Ventilation : passages et équipements",
    "ordreCatalogue": 50
  },
  "VMC-GRILLE-EXT": {
    "categorieChantier": "05. Réseaux et équipements techniques",
    "sousCategorie": "Ventilation : passages et équipements",
    "ordreCatalogue": 51
  },
  "CHAU-RADIATEUR": {
    "categorieChantier": "05. Réseaux et équipements techniques",
    "sousCategorie": "Chauffage électrique",
    "ordreCatalogue": 52
  },
  "MAC-CLOISON-CARREAUX-PLATRE": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Cloisons maçonnées",
    "ordreCatalogue": 53
  },
  "MAC-CLOISON-REPRISE-LOCAL-HUMIDE": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Cloisons maçonnées",
    "ordreCatalogue": 54
  },
  "PLAC-OSSATURE": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Ossatures, cloisons et doublages",
    "ordreCatalogue": 55
  },
  "PLAC-CLOISON-RENFORT-PORTE": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Ossatures, cloisons et doublages",
    "ordreCatalogue": 56
  },
  "PLAC-DOUBLAGE": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Ossatures, cloisons et doublages",
    "ordreCatalogue": 57
  },
  "PLAC-PLAQUE": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Ossatures, cloisons et doublages",
    "ordreCatalogue": 58
  },
  "PLAC-CLOISON-BA13": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Ossatures, cloisons et doublages",
    "ordreCatalogue": 59
  },
  "PLAC-CLOISON-SEPARATIVE-RENF": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Ossatures, cloisons et doublages",
    "ordreCatalogue": 60
  },
  "PLAC-FAUX-PLAFOND-POSE": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Plafonds et réservations",
    "ordreCatalogue": 61
  },
  "PLAC-FAUX-PLAFOND-SPOT": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Plafonds et réservations",
    "ordreCatalogue": 62
  },
  "PLAC-BANDES": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Bandes, réparations et rebouchages",
    "ordreCatalogue": 63
  },
  "PLAC-REPARATION": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Bandes, réparations et rebouchages",
    "ordreCatalogue": 64
  },
  "BRI-REB-FIX-MURAL": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Bandes, réparations et rebouchages",
    "ordreCatalogue": 65
  },
  "DECO-PREP-LEG": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Préparation des murs et plafonds",
    "ordreCatalogue": 66
  },
  "DECO-PREP-RENF": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Préparation des murs et plafonds",
    "ordreCatalogue": 67
  },
  "PEINT-PREP-LEG": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Préparation des murs et plafonds",
    "ordreCatalogue": 68
  },
  "PEINT-PREP-RENF": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Préparation des murs et plafonds",
    "ordreCatalogue": 69
  },
  "PEINT-RATISSAGE": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Préparation des murs et plafonds",
    "ordreCatalogue": 70
  },
  "PEINT-TOILE-PLAFOND-POS": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Préparation des murs et plafonds",
    "ordreCatalogue": 71
  },
  "SOL-PREP-MECA": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Préparation des sols et supports carrelés",
    "ordreCatalogue": 72
  },
  "SOL-RAGREAGE": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Préparation des sols et supports carrelés",
    "ordreCatalogue": 73
  },
  "CAR-PREP": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Préparation des sols et supports carrelés",
    "ordreCatalogue": 74
  },
  "CAR-ETANCH": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Carrelage : protection à l’eau",
    "ordreCatalogue": 75
  },
  "CAR-SOL": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Carrelage et faïence : pose et joints",
    "ordreCatalogue": 76
  },
  "CAR-COMPLEXE": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Carrelage et faïence : pose et joints",
    "ordreCatalogue": 77
  },
  "CAR-FAIENCE": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Carrelage et faïence : pose et joints",
    "ordreCatalogue": 78
  },
  "CAR-JOINT": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Carrelage et faïence : pose et joints",
    "ordreCatalogue": 79
  },
  "CAR-REPRISE-SOL-LOCALISEE": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Carrelage et faïence : pose et joints",
    "ordreCatalogue": 80
  },
  "PEINT-PRIMAIRE": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Peinture : primaires",
    "ordreCatalogue": 81
  },
  "PEINT-ISOLANT": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Peinture : primaires",
    "ordreCatalogue": 82
  },
  "PEINT-PLAFOND": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Peinture : plafonds puis murs",
    "ordreCatalogue": 83
  },
  "PEINT-PLAFOND-2C": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Peinture : plafonds puis murs",
    "ordreCatalogue": 84
  },
  "PEINT-MURS": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Peinture : plafonds puis murs",
    "ordreCatalogue": 85
  },
  "PEINT-MURS-2C": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Peinture : plafonds puis murs",
    "ordreCatalogue": 86
  },
  "PEINT-FINITION-PAILLETTES": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Peinture : plafonds puis murs",
    "ordreCatalogue": 87
  },
  "DECO-POSE-MURAL": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Revêtements muraux décoratifs",
    "ordreCatalogue": 88
  },
  "PEINT-BOIS-SURF": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Peinture : bois, portes et volets",
    "ordreCatalogue": 89
  },
  "PEINT-BOIS-SURF-2C": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Peinture : bois, portes et volets",
    "ordreCatalogue": 90
  },
  "PEINT-MENUISERIE": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Peinture : bois, portes et volets",
    "ordreCatalogue": 91
  },
  "PEINT-MENUISERIE-2C": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Peinture : bois, portes et volets",
    "ordreCatalogue": 92
  },
  "PEINT-PORTE-BOIS-RENOV-FACE-2C": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Peinture : bois, portes et volets",
    "ordreCatalogue": 93
  },
  "PEINT-VOLET-BOIS-RENOV-2C": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Peinture : bois, portes et volets",
    "ordreCatalogue": 94
  },
  "PEINT-VOLET-RENOV-SURFACE-2C": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Peinture : bois, portes et volets",
    "ordreCatalogue": 95
  },
  "SOL-SOUS-COUCHE": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Sols : sous-couches et pose",
    "ordreCatalogue": 96
  },
  "SOL-FLOTTANT": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Sols : sous-couches et pose",
    "ordreCatalogue": 97
  },
  "SOL-PARQUET-COLLE": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Sols : sous-couches et pose",
    "ordreCatalogue": 98
  },
  "SOL-PVC-CLIP": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Sols : sous-couches et pose",
    "ordreCatalogue": 99
  },
  "SOL-PVC-COLLE": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Sols : sous-couches et pose",
    "ordreCatalogue": 100
  },
  "SOL-MOQUETTE": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Sols : sous-couches et pose",
    "ordreCatalogue": 101
  },
  "SOL-ROULEAU": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Sols : sous-couches et pose",
    "ordreCatalogue": 102
  },
  "SOL-DECOUPE-CPLX": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Sols : sous-couches et pose",
    "ordreCatalogue": 103
  },
  "SOL-PONCAGE-PARQUET": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Parquets : rénovation et finition",
    "ordreCatalogue": 104
  },
  "SOL-FINITION-PARQUET": {
    "categorieChantier": "07. Revêtements et peinture",
    "sousCategorie": "Parquets : rénovation et finition",
    "ordreCatalogue": 105
  },
  "BRI-BLOC-PORTE-REPOSE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Menuiseries intérieures et accessoires",
    "ordreCatalogue": 106
  },
  "BRI-MEUBLE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Menuiseries intérieures et accessoires",
    "ordreCatalogue": 107
  },
  "BRI-FIX-MURAL": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Menuiseries intérieures et accessoires",
    "ordreCatalogue": 108
  },
  "BRI-ETAGERE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Menuiseries intérieures et accessoires",
    "ordreCatalogue": 109
  },
  "BRI-TRINGLE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Menuiseries intérieures et accessoires",
    "ordreCatalogue": 110
  },
  "CUI-MEUBLE-MONT": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Cuisine : meubles et plan de travail",
    "ordreCatalogue": 112
  },
  "CUI-MEUBLE-POS": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Cuisine : meubles et plan de travail",
    "ordreCatalogue": 113
  },
  "CUI-DECOUPE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Cuisine : meubles et plan de travail",
    "ordreCatalogue": 114
  },
  "CUI-PLAN-REMPL-L": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Cuisine : meubles et plan de travail",
    "ordreCatalogue": 115.1
  },
  "CUI-PLAN": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Cuisine : meubles et plan de travail",
    "ordreCatalogue": 115
  },
  "CUI-CREDENCE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Cuisine : meubles et plan de travail",
    "ordreCatalogue": 116
  },
  "CUI-AJUST": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Cuisine : meubles et plan de travail",
    "ordreCatalogue": 117
  },
  "CUI-EVIER": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Cuisine : évier et équipements",
    "ordreCatalogue": 118
  },
  "CUI-EVIER-DEPOSE-REPOSE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Cuisine : évier et équipements",
    "ordreCatalogue": 119
  },
  "CUI-MITIGEUR": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Cuisine : évier et équipements",
    "ordreCatalogue": 120
  },
  "CUI-ENCASTRABLE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Cuisine : évier et équipements",
    "ordreCatalogue": 121
  },
  "EQP-ELECTRO": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Cuisine : évier et équipements",
    "ordreCatalogue": 122
  },
  "PLOMB-MEUBLE-VASQUE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Sanitaires : vasques et robinetterie",
    "ordreCatalogue": 123
  },
  "PLOMB-MEUBLE-VASQUE-REEMPLOI": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Sanitaires : vasques et robinetterie",
    "ordreCatalogue": 124
  },
  "PLOMB-VASQUE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Sanitaires : vasques et robinetterie",
    "ordreCatalogue": 125
  },
  "PLOMB-ROBINET": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Sanitaires : vasques et robinetterie",
    "ordreCatalogue": 126
  },
  "PLOMB-WC": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Sanitaires : WC",
    "ordreCatalogue": 127
  },
  "PLOMB-WC-DEPOSE-REPOSE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Sanitaires : WC",
    "ordreCatalogue": 128
  },
  "PLOMB-COL-DCH-DEPOSE-REPOSE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Douche : colonne, accessoires et paroi",
    "ordreCatalogue": 129
  },
  "PLOMB-POMME-HAUTE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Douche : colonne, accessoires et paroi",
    "ordreCatalogue": 130
  },
  "PLOMB-PAROI-POS": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Douche : colonne, accessoires et paroi",
    "ordreCatalogue": 131
  },
  "ELEC-LUM": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Luminaires",
    "ordreCatalogue": 132
  },
  "SOL-PLINTHE-BOIS": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Plinthes, seuils et joints de finition",
    "ordreCatalogue": 133
  },
  "SOL-PLINTHE-CARR": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Plinthes, seuils et joints de finition",
    "ordreCatalogue": 134
  },
  "SOL-SEUIL-PORTE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Plinthes, seuils et joints de finition",
    "ordreCatalogue": 135
  },
  "PEINT-ACRYLIQUE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Plinthes, seuils et joints de finition",
    "ordreCatalogue": 136
  },
  "CAR-SILICONE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Plinthes, seuils et joints de finition",
    "ordreCatalogue": 137
  },
  "CAR-SILICONE-REMPLACEMENT": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Plinthes, seuils et joints de finition",
    "ordreCatalogue": 137.1
  },
  "BRI-BAL-POSE": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Boîtes aux lettres et caissons extérieurs",
    "ordreCatalogue": 138
  },
  "BRI-CAISSON-CLIM-EXT": {
    "categorieChantier": "08. Équipements et finitions",
    "sousCategorie": "Boîtes aux lettres et caissons extérieurs",
    "ordreCatalogue": 139
  },
  "TERR-IMPLANT-GEOTEXTILE": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Terrasses : préparation et structure",
    "ordreCatalogue": 140
  },
  "TERR-POINTS-APPUI": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Terrasses : préparation et structure",
    "ordreCatalogue": 141
  },
  "TERR-CONTROLE-SUPPORT": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Terrasses : préparation et structure",
    "ordreCatalogue": 142
  },
  "TERR-OSSATURE-NEUVE": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Terrasses : préparation et structure",
    "ordreCatalogue": 143
  },
  "TERR-POSE-LAMES-NEUF": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Terrasses : lames et finitions",
    "ordreCatalogue": 144
  },
  "TERR-POSE-LAMES-BOIS": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Terrasses : lames et finitions",
    "ordreCatalogue": 145
  },
  "TERR-COUPES-FINITIONS": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Terrasses : lames et finitions",
    "ordreCatalogue": 146
  },
  "TERR-SATURATEUR": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Terrasses : lames et finitions",
    "ordreCatalogue": 147
  },
  "EXT-PERGOLA-ACIER-FAB": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Pergolas et métallerie",
    "ordreCatalogue": 148
  },
  "EXT-PERGOLA-RENFORT-POSE": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Pergolas et métallerie",
    "ordreCatalogue": 149
  },
  "EXT-PERGOLA-ACIER-POS": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Pergolas et métallerie",
    "ordreCatalogue": 150
  },
  "EXT-METAL-REP-H": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Pergolas et métallerie",
    "ordreCatalogue": 151
  },
  "EXT-SOUDURE": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Pergolas et métallerie",
    "ordreCatalogue": 152
  },
  "EXT-METAL-PREP": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Pergolas et métallerie",
    "ordreCatalogue": 153
  },
  "EXT-ANTIROUILLE": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Pergolas et métallerie",
    "ordreCatalogue": 154
  },
  "EXT-METAL-PEINT": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Pergolas et métallerie",
    "ordreCatalogue": 155
  },
  "EXT-METAL-FABRICATION-H": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Pergolas et métallerie",
    "ordreCatalogue": 155.1
  },
  "EXT-METAL-FINITION-H": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Pergolas et métallerie",
    "ordreCatalogue": 155.2
  },
  "EXT-METAL-POSE-H": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Pergolas et métallerie",
    "ordreCatalogue": 155.3
  },
  "EXT-THERMOLAQUAGE-LOG": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Pergolas et métallerie",
    "ordreCatalogue": 156
  },
  "EXT-CLOTURE-IMPLANT": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Clôtures : implantation et fondations",
    "ordreCatalogue": 157
  },
  "EXT-CLOTURE-FONDATION-TERR": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Clôtures : implantation et fondations",
    "ordreCatalogue": 158
  },
  "EXT-CLOTURE-MASSIF-BETON": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Clôtures : implantation et fondations",
    "ordreCatalogue": 159
  },
  "EXT-CLOTURE-POTEAU-PLATINE": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Clôtures : poteaux, panneaux et occultation",
    "ordreCatalogue": 160
  },
  "EXT-CLOTURE-POTEAU-SCELLE": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Clôtures : poteaux, panneaux et occultation",
    "ordreCatalogue": 161
  },
  "EXT-CLOTURE-PANNEAU-POS": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Clôtures : poteaux, panneaux et occultation",
    "ordreCatalogue": 162
  },
  "EXT-CLOTURE-ADAPT-PENTE": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Clôtures : poteaux, panneaux et occultation",
    "ordreCatalogue": 163
  },
  "EXT-CLOTURE-OCCULT-PVC": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Clôtures : poteaux, panneaux et occultation",
    "ordreCatalogue": 164
  },
  "EXT-CLOTURE-PALISSADE-PVC": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Clôtures : poteaux, panneaux et occultation",
    "ordreCatalogue": 165
  },
  "EXT-CLOTURE-PALISSADE-FINITIONS": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Clôtures : poteaux, panneaux et occultation",
    "ordreCatalogue": 166
  },
  "JAR-REMISE-ETAT": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Jardin : remise en état et entretien",
    "ordreCatalogue": 167
  },
  "JAR-DEBROU": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Jardin : remise en état et entretien",
    "ordreCatalogue": 168
  },
  "JAR-HAIE": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Jardin : remise en état et entretien",
    "ordreCatalogue": 169
  },
  "JAR-ARBUSTE": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Jardin : remise en état et entretien",
    "ordreCatalogue": 170
  },
  "JAR-TONTE": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Jardin : remise en état et entretien",
    "ordreCatalogue": 171
  },
  "JAR-H": {
    "categorieChantier": "09. Aménagements extérieurs et jardin",
    "sousCategorie": "Jardin : remise en état et entretien",
    "ordreCatalogue": 172
  },
  "DEB-ENCOMBRANTS": {
    "categorieChantier": "10. Évacuation et nettoyage",
    "sousCategorie": "Débarras, tri et manutention",
    "ordreCatalogue": 173
  },
  "DEB-TRI": {
    "categorieChantier": "10. Évacuation et nettoyage",
    "sousCategorie": "Débarras, tri et manutention",
    "ordreCatalogue": 174
  },
  "DEB-GRAVATS": {
    "categorieChantier": "10. Évacuation et nettoyage",
    "sousCategorie": "Débarras, tri et manutention",
    "ordreCatalogue": 175
  },
  "PLAC-FAUX-PLAFOND-EVAC": {
    "categorieChantier": "10. Évacuation et nettoyage",
    "sousCategorie": "Évacuation des déchets",
    "ordreCatalogue": 176
  },
  "TERR-TRI-EVAC": {
    "categorieChantier": "10. Évacuation et nettoyage",
    "sousCategorie": "Évacuation des déchets",
    "ordreCatalogue": 177
  },
  "DEB-DECHETTERIE": {
    "categorieChantier": "10. Évacuation et nettoyage",
    "sousCategorie": "Évacuation des déchets",
    "ordreCatalogue": 178
  },
  "JAR-RAMASSAGE": {
    "categorieChantier": "10. Évacuation et nettoyage",
    "sousCategorie": "Évacuation des déchets",
    "ordreCatalogue": 179
  },
  "JAR-EVAC": {
    "categorieChantier": "10. Évacuation et nettoyage",
    "sousCategorie": "Évacuation des déchets",
    "ordreCatalogue": 180
  },
  "NET-FIN-CHANTIER": {
    "categorieChantier": "10. Évacuation et nettoyage",
    "sousCategorie": "Nettoyage final et extérieur",
    "ordreCatalogue": 181
  },
  "NET-LOGEMENT": {
    "categorieChantier": "10. Évacuation et nettoyage",
    "sousCategorie": "Nettoyage final et extérieur",
    "ordreCatalogue": 182
  },
  "NET-VITRAGE": {
    "categorieChantier": "10. Évacuation et nettoyage",
    "sousCategorie": "Nettoyage final et extérieur",
    "ordreCatalogue": 183
  },
  "NET-EQUIPEMENT-LOCAL": {
    "categorieChantier": "10. Évacuation et nettoyage",
    "sousCategorie": "Nettoyage final et extérieur",
    "ordreCatalogue": 184
  },
  "JAR-NET-H": {
    "categorieChantier": "10. Évacuation et nettoyage",
    "sousCategorie": "Nettoyage final et extérieur",
    "ordreCatalogue": 185
  },
  "ELEC-DIAG": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Diagnostics",
    "ordreCatalogue": 186
  },
  "VMC-DIAG": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Diagnostics",
    "ordreCatalogue": 187
  },
  "TOIT-DIAG": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Diagnostics",
    "ordreCatalogue": 188
  },
  "PLOMB-FUITE-RECH": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Plomberie : fuites et petites réparations",
    "ordreCatalogue": 189
  },
  "PLOMB-FUITE-REP": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Plomberie : fuites et petites réparations",
    "ordreCatalogue": 190
  },
  "PLOMB-WC-MECA": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Plomberie : fuites et petites réparations",
    "ordreCatalogue": 191
  },
  "VMC-NET": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Ventilation : entretien",
    "ordreCatalogue": 192
  },
  "BRI-MENUISERIE-H": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Portes, fenêtres et quincaillerie",
    "ordreCatalogue": 193
  },
  "BRI-COULISSANTE": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Portes, fenêtres et quincaillerie",
    "ordreCatalogue": 194
  },
  "BRI-PORTE-REG": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Portes, fenêtres et quincaillerie",
    "ordreCatalogue": 195
  },
  "BRI-RABOT": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Portes, fenêtres et quincaillerie",
    "ordreCatalogue": 196
  },
  "BRI-FENETRE-REG": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Portes, fenêtres et quincaillerie",
    "ordreCatalogue": 197
  },
  "BRI-POIGNEE-PETITE-REP": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Portes, fenêtres et quincaillerie",
    "ordreCatalogue": 198
  },
  "BRI-POIGNEE-FENETRE-REMPL": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Portes, fenêtres et quincaillerie",
    "ordreCatalogue": 199
  },
  "BRI-BAL-BARILLET": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Portes, fenêtres et quincaillerie",
    "ordreCatalogue": 200
  },
  "BRI-BAL-PORTE-REG": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Portes, fenêtres et quincaillerie",
    "ordreCatalogue": 201
  },
  "BRI-MAIN-COURANTE-REP": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Portes, fenêtres et quincaillerie",
    "ordreCatalogue": 202
  },
  "SOL-PLINTHE-REFIX": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Portes, fenêtres et quincaillerie",
    "ordreCatalogue": 203
  },
  "ELEC-H": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Interventions courantes et forfait global",
    "ordreCatalogue": 204
  },
  "PLOMB-H": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Interventions courantes et forfait global",
    "ordreCatalogue": 205
  },
  "BRI-H": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Interventions courantes et forfait global",
    "ordreCatalogue": 206
  },
  "BRI-REMISE-ETAT-LOCAUX-MOBILIER": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Interventions courantes et forfait global",
    "ordreCatalogue": 207
  }
};


// ================= COMPLÉMENTS NETTOYAGE / RÉNOVATION =================
TARIFS_PRESTATIONS_SOURCE.push(
  p("NET-LOGEMENT-INTENSIF",
"Nettoyage",
"Nettoyage approfondi d’un logement très encrassé",
"h",
1,
[
  "Dépoussiérage, décrassage et dégraissage des surfaces et équipements conservés prévus au devis.",
  "Nettoyage des portes, huisseries, plinthes, rangements, radiateurs et surfaces extérieures des prises et interrupteurs.",
  "Nettoyage de la cuisine, des meubles intérieurs et extérieurs et des équipements concernés selon le périmètre retenu.",
  "Aspiration et lavage des sols conservés ; contrôle et nettoyage de finition."
],
{
  "conditions": "Temps à renseigner selon l’état réel du logement. Pièces, équipements, faces traitées et exclusions à préciser au devis. Vitrages et menuiseries de fenêtres compris uniquement si expressément indiqués, avec temps intégré. Nettoyage extérieur des appareillages électriques sans projection de liquide ni intervention sur les connexions. Hors traitement de l’humidité, moisissures, nuisibles, déchets dangereux, débarras, démontage technique et fournitures. Les dégradations, rayures et taches incrustées peuvent rester visibles. Ne pas cumuler avec une autre prestation pour les mêmes surfaces et opérations.",
  "action": "Renseigner le nombre total d’heures après estimation par poste. Adapter le périmètre si des meubles ou sols sont remplacés.",
  "rentabilite": "🟠 Temps à renseigner",
  "tags": [
    "nettoyage",
    "logement",
    "intensif",
    "décrassage",
    "dégraissage",
    "très sale",
    "portes",
    "prises",
    "interrupteurs",
    "cuisine"
  ]
}),
  p("NET-FENETRE-INTENSIF",
"Nettoyage",
"Nettoyage approfondi d’une fenêtre et de ses vitrages",
"u",
1,
[
  "Dépoussiérage et nettoyage des cadres, ouvrants, feuillures et rainures accessibles.",
  "Nettoyage des faces de vitrage accessibles depuis l’intérieur en sécurité.",
  "Nettoyage de l’appui intérieur et essuyage de finition."
],
{
  "conditions": "Base pour une fenêtre courante ; adapter le temps aux dimensions, au nombre de vantaux et à l’encrassement. Hors volets, démontage, accès extérieur en hauteur, grattage spécialisé et fournitures. Les rayures et altérations existantes ne sont pas réparées. Ne pas cumuler avec NET-VITRAGE ou un nettoyage global comprenant les mêmes opérations.",
  "rentabilite": "🟠 À adapter",
  "tags": [
    "fenêtre",
    "vitres",
    "vitrage",
    "cadre",
    "rainures",
    "nettoyage approfondi"
  ]
}),
  p("PEINT-LESSIVAGE",
"Peinture",
"Lessivage et dégraissage d’un support avant peinture",
"m²",
0.12,
[
  "Essai préalable de tenue du revêtement et protection locale.",
  "Lessivage et dégraissage du support compatible avec un produit adapté.",
  "Rinçage si nécessaire selon le produit ; séchage avant préparation et mise en peinture."
],
{
  "conditions": "Surface réellement traitée de mur ou plafond. Base à adapter au relief et au niveau d’encrassement. Hors grattage, enduit, ponçage, primaire, peinture, traitement des moisissures et de la cause d’une humidité. Fournitures séparées. Ne pas cumuler avec un nettoyage comprenant déjà le lessivage du même support.",
  "rentabilite": "🟠 À adapter",
  "tags": [
    "peinture",
    "préparation",
    "lessivage",
    "dégraissage",
    "mur",
    "plafond"
  ]
}),
  p("CUI-MEUBLE-DEPOSE",
"Cuisine",
"Dépose d’un meuble de cuisine existant",
"u",
0.75,
[
  "Retrait des portes, tiroirs et tablettes nécessaires à la manutention.",
  "Désolidarisation et dépose du meuble en préservant les éléments conservés.",
  "Démontage sommaire et regroupement des éléments dans la zone prévue."
],
{
  "conditions": "Base par caisson courant accessible. Adapter selon dimensions, poids et fixations. Meuble vidé et équipements déconnectés avant intervention. Hors dépose du plan de travail, évier, robinetterie, électroménager, crédence, réparation des supports, descente des étages et évacuation. Ne pas cumuler avec une dépose globale comprenant les mêmes opérations.",
  "rentabilite": "🟠 À adapter",
  "tags": [
    "cuisine",
    "meuble",
    "caisson",
    "dépose",
    "démontage",
    "remplacement"
  ]
}),
  p("BRI-CHARNIERE-MEUBLE-REMPL",
"Bricolage / Menuiserie légère",
"Remplacement d’une charnière de meuble",
"u",
0.5,
[
  "Dépose de la charnière défectueuse et contrôle des points de fixation.",
  "Pose d’une charnière compatible sur support réutilisable.",
  "Réglage de la porte et essais d’ouverture et de fermeture."
],
{
  "conditions": "Base par charnière sur meuble accessible et support sain. Hors reconstruction d’un panneau dégradé, reprise importante des ancrages, remplacement de porte et fournitures. Ne pas cumuler avec une réparation globale comprenant le même remplacement.",
  "tags": [
    "meuble",
    "cuisine",
    "charnière",
    "porte",
    "remplacement"
  ]
}),
  p("BRI-POIGNEE-PORTE-REMPL",
"Bricolage / Menuiserie légère",
"Remplacement d’un ensemble de poignées de porte intérieure",
"ensemble",
0.75,
[
  "Dépose des poignées et plaques ou rosaces existantes.",
  "Pose d’un ensemble compatible avec la porte et la serrure conservées.",
  "Serrage des fixations et essais de fonctionnement."
],
{
  "conditions": "Base pour un ensemble comprenant les deux côtés d’une porte intérieure. Hors dépose difficile d’éléments collés ou bloqués, réparation du support, remplacement de serrure, peinture et fournitures. Adapter le temps si présence de colle ou fixations détériorées.",
  "rentabilite": "🟠 À adapter",
  "tags": [
    "porte",
    "poignée",
    "béquille",
    "plaque",
    "rosace",
    "remplacement"
  ]
})
);

Object.assign(CLASSEMENT_CHANTIER, {
  "NET-LOGEMENT-INTENSIF": {
    "categorieChantier": "10. Évacuation et nettoyage",
    "sousCategorie": "Nettoyage final et extérieur",
    "ordreCatalogue": 182.1
  },
  "NET-FENETRE-INTENSIF": {
    "categorieChantier": "10. Évacuation et nettoyage",
    "sousCategorie": "Nettoyage final et extérieur",
    "ordreCatalogue": 183.1
  },
  "PEINT-LESSIVAGE": {
    "categorieChantier": "06. Cloisons et préparation des supports",
    "sousCategorie": "Préparation des murs et plafonds",
    "ordreCatalogue": 67.5
  },
  "CUI-MEUBLE-DEPOSE": {
    "categorieChantier": "02. Déposes et démolition",
    "sousCategorie": "Sanitaires et équipements",
    "ordreCatalogue": 12.1
  },
  "BRI-CHARNIERE-MEUBLE-REMPL": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Portes, fenêtres et quincaillerie",
    "ordreCatalogue": 198.1
  },
  "BRI-POIGNEE-PORTE-REMPL": {
    "categorieChantier": "11. Entretien, dépannage et interventions globales",
    "sousCategorie": "Portes, fenêtres et quincaillerie",
    "ordreCatalogue": 198.2
  }
});


// Prestations réutilisables facturées au temps : fournitures séparées.
// Identifiants conservés pour la compatibilité avec les devis déjà enregistrés.
TARIFS_PRESTATIONS_SOURCE.push(
  p("BRI-PORTAIL-BOIS-REPARATION-PARTIELLE", "Bricolage / Menuiserie légère",
    "Réparation et remplacement partiel d’éléments de menuiserie en bois", "h", 1, [
      "Dépose des éléments dégradés prévus au devis et préparation des parties conservées.",
      "Fabrication, découpe et ajustement des pièces de remplacement : montants, traverses, panneaux ou autres éléments prévus.",
      "Assemblage et fixation des pièces neuves ; contrôle de la réparation."
    ], {
      conditions: "Main-d’œuvre facturée selon le nombre d’heures renseigné au devis. Éléments concernés, dimensions et périmètre à préciser pour chaque chantier. Hors fournitures, peinture, interventions sur les mécanismes de fermeture et évacuation en déchèterie, sauf mention au devis. Toute extension de la réparation nécessite un accord chiffré préalable.",
      action: "Renseigner en quantité le nombre d’heures de réparation. Préciser les éléments remplacés dans le devis et saisir les fournitures séparément. Ne pas cumuler les mêmes opérations avec une autre ligne.",
      rentabilite: "🟠 Temps à renseigner",
      tags: ["portail", "porte", "porte de garage", "volet", "menuiserie", "bois", "réparation", "montants", "traverses", "panneaux"]
    }),
  p("PEI-PORTAIL-BOIS-DEUX-FACES", "Peinture",
    "Préparation et mise en peinture de menuiseries en bois", "h", 1, [
      "Protection des vitrages éventuels et des abords ; grattage, décapage localisé et ponçage des surfaces prévues au devis.",
      "Dépoussiérage et application d’une sous-couche adaptée selon les besoins du support et les travaux prévus.",
      "Application des couches de finition selon le nombre, les faces et les teintes précisés au devis.",
      "Retrait des protections et nettoyage de fin d’intervention."
    ], {
      conditions: "Main-d’œuvre facturée selon le nombre d’heures renseigné au devis. Menuiseries concernées, surfaces, faces, niveau de préparation, sous-couche, nombre de couches et teintes à préciser pour chaque chantier. Décapage intégral à bois nu uniquement si prévu et chiffré au devis. Temps de travail effectif hors séchage. Hors réparation de menuiserie, fournitures et déplacements, sauf mention au devis. Ne pas cumuler les mêmes opérations de protection, préparation ou peinture avec une autre ligne.",
      action: "Renseigner en quantité le nombre d’heures de préparation et peinture. Préciser les faces, teintes et couches dans le devis ; saisir les fournitures séparément.",
      rentabilite: "🟠 Temps à renseigner",
      tags: ["portail", "porte", "porte de garage", "volet", "boiserie", "menuiserie", "bois", "peinture", "ponçage", "décapage localisé"]
    })
);

Object.assign(CLASSEMENT_CHANTIER, {
  "BRI-PORTAIL-BOIS-REPARATION-PARTIELLE": {
    categorieChantier: "11. Entretien, dépannage et interventions globales",
    sousCategorie: "Portes, fenêtres et quincaillerie",
    ordreCatalogue: 193.1
  },
  "PEI-PORTAIL-BOIS-DEUX-FACES": {
    categorieChantier: "07. Revêtements et peinture",
    sousCategorie: "Peinture : bois, portes et volets",
    ordreCatalogue: 95.1
  }
});

// Compléments réutilisables : rénovation sanitaire et agencement.
TARIFS_PRESTATIONS_SOURCE.push(
  p("MAC-SUPPORT-MACONNE-EQUIPEMENT", "Maçonnerie légère", "Réalisation d’un support maçonné pour équipement", "m²", 2.5, ["Préparation de la zone et repérage des niveaux et des réseaux accessibles.", "Réalisation d’une rehausse ou d’un socle non structurel adapté au support et à l’équipement prévu.", "Mise à niveau et contrôle du support avant pose de l’équipement."], {"conditions": "Surface réelle du support. Base indicative pour une petite surface et une épaisseur jusqu’à 10 cm, à adapter au volume et à la manutention. Composition, adhérence, charge admissible et temps de séchage à définir selon le support et le produit. Hors dalle structurelle, chauffage au sol, déplacement de réseaux, étanchéité, pose de l’équipement, dépose et fournitures. Ne pas cumuler la même préparation avec la pose du receveur.", "action": "Renseigner les quantités et le périmètre du chantier ; fournitures séparées. Éviter tout doublon avec les prestations déjà incluses.", "rentabilite": "🟠 À adapter", "tags": ["socle", "rehausse", "receveur", "support maçonné"]}),
  p("REV-PANNEAUX-MURAUX-POSE", "Revêtements muraux", "Pose de panneaux de revêtement mural", "m²", 0.9, ["Contrôle du support préparé et implantation du revêtement.", "Découpe et pose des panneaux et profils selon les prescriptions du système.", "Traitement des raccords, angles et traversées ; joints de finition compatibles."], {"conditions": "Surface nette habillée. Panneaux et système de pose adaptés à la destination, notamment à la zone de douche le cas échéant. Vérifier l’aptitude du support et le traitement de l’eau prescrit par le fabricant. Hors dépose, remise à plat importante, étanchéité sous panneaux si nécessaire, réseaux et fournitures. Ne pas cumuler les mêmes profils et joints avec une autre ligne.", "action": "Renseigner les quantités et le périmètre du chantier ; fournitures séparées. Éviter tout doublon avec les prestations déjà incluses.", "rentabilite": "🟠 À adapter", "tags": ["panneaux muraux", "douche", "habillage mural", "profils"]}),
  p("VMC-BOUCHE-DEPLACEMENT", "Ventilation", "Déplacement d’une bouche de ventilation existante", "u", 3, ["Dépose de la bouche et récupération de la gaine accessible.", "Adaptation du conduit accessible, création du nouvel emplacement et fixation de la bouche.", "Contrôle des raccords, du maintien du conduit et du fonctionnement apparent de l’extraction."], {"conditions": "Base pour un déplacement local avec prolongation accessible jusqu’à environ 2 m. Implantation, diamètre et compatibilité à contrôler ; ne vaut pas diagnostic complet ni mesure de débit. Ouverture d’accès et reprise du plafond comptées séparément. Hors remplacement du groupe, réseau inaccessible, rééquilibrage, isolation thermique et fournitures. Toute difficulté découverte fait l’objet d’un chiffrage complémentaire avant poursuite.", "action": "Renseigner les quantités et le périmètre du chantier ; fournitures séparées. Éviter tout doublon avec les prestations déjà incluses.", "rentabilite": "🟠 À adapter", "tags": ["VMC", "bouche", "déplacement", "gaine"]}),
  p("PLAC-OUVERTURE-ACCES-REBOUCHAGE", "Placo", "Ouverture et fermeture localisées d’un parement pour accès technique", "h", 1, ["Repérage des réseaux et ouverture contrôlée du parement non structurel accessible.", "Fermeture après intervention technique, avec renforts locaux et parement compatibles avec l’existant.", "Traitement des raccords et préparation locale avant finition."], {"conditions": "Quantité = heures de travail effectif, hors séchage. Nature du parement, dimensions et périmètre à préciser au devis. Hors plancher porteur, isolation, intervention sur réseaux, traitement de l’humidité, peinture et fournitures. Ne pas cumuler avec une réparation de plaque, bandes ou ratissage déjà compris sur la même zone.", "action": "Renseigner les quantités et le périmètre du chantier ; fournitures séparées. Éviter tout doublon avec les prestations déjà incluses.", "rentabilite": "🟠 À adapter", "tags": ["plafond", "accès technique", "ouverture", "rebouchage", "VMC"]}),
  p("PLAC-HABILLAGE-TECHNIQUE", "Placo", "Création d’un habillage technique non structurel", "h", 1, ["Implantation et réalisation de l’ossature ou des appuis de l’habillage.", "Découpe et fixation des parements adaptés à l’usage et au support.", "Traitement des joints et préparation locale avant finition ; maintien des accès techniques prévus."], {"conditions": "Quantité = heures de travail effectif. Dimensions, parements, renforts et accès d’entretien à préciser. Pour bâti-support sanitaire, respecter les prescriptions du fabricant et prévoir les renforcements nécessaires. Hors modification des réseaux, fourniture et pose d’une trappe spéciale, étanchéité, carrelage, peinture et fournitures. Ne pas cumuler ossature, plaques, bandes et préparation déjà comprises pour le même habillage.", "action": "Renseigner les quantités et le périmètre du chantier ; fournitures séparées. Éviter tout doublon avec les prestations déjà incluses.", "rentabilite": "🟠 À adapter", "tags": ["coffrage", "habillage", "bâti-support", "WC suspendu", "canalisations"]}),
  p("BRI-MEUBLE-MONTAGE-ADAPTATION", "Bricolage / Menuiserie légère", "Montage et adaptation de meubles modulaires", "h", 1, ["Contrôle des éléments et montage des modules prévus au devis.", "Ajustements réalisables selon la conception du mobilier, pose des fileurs et fixations adaptées.", "Installation des portes et aménagements prévus ; réglages et contrôle de stabilité."], {"conditions": "Quantité = heures de travail effectif. Modules, dimensions, portes et aménagements à préciser après choix du mobilier. Vérifier les jeux de montage, de relevage et d’ouverture avant achat. Hors fabrication intégrale sur mesure, modification structurelle non autorisée par le fabricant, réseaux et fournitures. Ne pas cumuler avec le montage ou la fixation déjà compris des mêmes modules.", "action": "Renseigner les quantités et le périmètre du chantier ; fournitures séparées. Éviter tout doublon avec les prestations déjà incluses.", "rentabilite": "🟠 À adapter", "tags": ["meuble", "IKEA", "modules", "adaptation", "penderie", "étagères", "fileurs"]}),
  p("PLOMB-COLONNE-DOUCHE-POSE", "Plomberie / Sanitaires", "Pose d’une colonne de douche sur raccordements existants", "u", 1.5, ["Implantation et fixation de la colonne et de ses accessoires.", "Raccordement du mitigeur fourni avec la colonne sur les attentes compatibles et accessibles.", "Mise en eau, contrôle d’étanchéité et essais de fonctionnement."], {"conditions": "Raccordements existants compatibles, supports adaptés et emplacement validé avant perçage. Hors dépose de l’ancien équipement, modification des réseaux encastrés, renfort du support et fournitures. La pose du mitigeur fourni avec la colonne est comprise : ne pas ajouter une pose de robinet pour le même équipement.", "action": "Renseigner les quantités et le périmètre du chantier ; fournitures séparées. Éviter tout doublon avec les prestations déjà incluses.", "rentabilite": "🟠 À adapter", "tags": ["colonne de douche", "mitigeur", "douchette", "pomme haute"]}),
  p("CAR-DEPOSE-SUPPORT-PRESERVE", "Carrelage / Faïence", "Dépose soignée d’un revêtement carrelé sur support à préserver", "m²", 1.1, ["Repérage du support et des réseaux connus ; essai local de dépose.", "Dépose progressive des carreaux avec moyens adaptés pour limiter l’atteinte du support.", "Retrait prudent des résidus de colle accessibles et regroupement des déchets sur place."], {"conditions": "Surface réellement carrelée déposée, hors zones non carrelées sous les équipements. Temps indicatif à ajuster après essai selon l’adhérence et la nature de la chape. Présence de plancher chauffant à préciser et protections à adapter. La conservation intacte du support ne peut pas être garantie avant essai ; arrêter et réévaluer si la dépose l’endommage. Hors réparation de chape ou de réseau, ragréage, transport en déchèterie et fournitures. Remplace la dépose standard sur cette surface ; ne pas compter deux fois le retrait de colle.", "action": "Renseigner les quantités et le périmètre du chantier ; fournitures séparées. Éviter tout doublon avec les prestations déjà incluses.", "rentabilite": "🟠 À adapter", "tags": ["dépose", "carrelage", "chape", "plancher chauffant", "support à préserver"]}),
  p("PEINT-MOISISSURES-SUPERFICIELLES", "Peinture", "Nettoyage et traitement de moisissures superficielles avant finition", "m²", 0.3, ["Protection locale et nettoyage des traces superficielles selon la nature du support.", "Application d’un produit adapté en respectant sa notice et les conditions d’aération.", "Séchage et contrôle visuel avant les reprises et finitions prévues séparément."], {"conditions": "Surface réellement traitée sur support sain, après identification et prise en charge de la cause d’humidité. Hors contamination profonde ou étendue nécessitant un spécialiste, remplacement de parement, diagnostic, isolation, enduit, primaire, peinture et fournitures. Ne garantit pas l’absence de récidive si la cause persiste ; ne pas cumuler le même nettoyage avec un lessivage déjà prévu.", "action": "Renseigner les quantités et le périmètre du chantier ; fournitures séparées. Éviter tout doublon avec les prestations déjà incluses.", "rentabilite": "🟠 À adapter", "tags": ["moisissure", "plafond", "humidité", "nettoyage avant peinture"]}),
);

Object.assign(CLASSEMENT_CHANTIER, {"MAC-SUPPORT-MACONNE-EQUIPEMENT": {"categorieChantier": "03. Maçonnerie et structure", "sousCategorie": "Reprises maçonnées et réservations", "ordreCatalogue": 26.6}, "REV-PANNEAUX-MURAUX-POSE": {"categorieChantier": "07. Revêtements et peinture", "sousCategorie": "Revêtements muraux : panneaux", "ordreCatalogue": 90.5}, "VMC-BOUCHE-DEPLACEMENT": {"categorieChantier": "05. Réseaux et équipements techniques", "sousCategorie": "Ventilation : passages et équipements", "ordreCatalogue": 50.5}, "PLAC-OUVERTURE-ACCES-REBOUCHAGE": {"categorieChantier": "06. Cloisons et préparation des supports", "sousCategorie": "Ossatures, cloisons et doublages", "ordreCatalogue": 60.5}, "PLAC-HABILLAGE-TECHNIQUE": {"categorieChantier": "06. Cloisons et préparation des supports", "sousCategorie": "Ossatures, cloisons et doublages", "ordreCatalogue": 60.6}, "BRI-MEUBLE-MONTAGE-ADAPTATION": {"categorieChantier": "08. Équipements et finitions", "sousCategorie": "Menuiseries intérieures et accessoires", "ordreCatalogue": 107.5}, "PLOMB-COLONNE-DOUCHE-POSE": {"categorieChantier": "08. Équipements et finitions", "sousCategorie": "Sanitaires et accessoires", "ordreCatalogue": 127.5}, "CAR-DEPOSE-SUPPORT-PRESERVE": {"categorieChantier": "02. Déposes et démolition", "sousCategorie": "Sols et revêtements", "ordreCatalogue": 17.5}, "PEINT-MOISISSURES-SUPERFICIELLES": {"categorieChantier": "06. Cloisons et préparation des supports", "sousCategorie": "Préparation des murs et plafonds", "ordreCatalogue": 67.6}});

// Montage de kits préfabriqués, distinct de la création d’un habillage.
TARIFS_PRESTATIONS_SOURCE.push(
  p("PLOMB-KIT-HABILLAGE-WC-POS", "Plomberie / Sanitaires",
    "Montage et fixation d’un kit d’habillage pour WC suspendu", "u", 1.5, [
      "Déballage et contrôle du kit d’habillage compatible avec le bâti-support existant.",
      "Assemblage des éléments préfabriqués, ajustements légers prévus par le fabricant et fixation.",
      "Contrôle de l’alignement et maintien de l’accès à la commande et à l’entretien."
    ], {
      conditions: "Base pour un kit préfabriqué complet, compatible avec le bâti-support et prévu pour une pose sur l’existant. Hors fabrication d’un coffrage, modification du bâti-support ou des réseaux, dépose/repose de la cuvette, habillage complémentaire de tuyaux non compris dans le kit, enduit, carrelage, peinture et fournitures. Ajuster le temps en cas de découpes importantes ou d’accès difficile. Ne pas cumuler avec la création d’un habillage technique pour la même zone.",
      action: "Renseigner le nombre de kits et vérifier leur compatibilité avant pose. Fourniture cliente ou achat séparé.",
      rentabilite: "🟠 À adapter",
      tags: ["WC suspendu", "kit", "habillage", "montage", "fixation", "bâti-support"]
    })
);
Object.assign(CLASSEMENT_CHANTIER, {
  "PLOMB-KIT-HABILLAGE-WC-POS": {
    categorieChantier: "08. Équipements et finitions",
    sousCategorie: "Sanitaires et accessoires",
    ordreCatalogue: 127.6
  }
});

// Caisson en plaques de plâtre mesuré suivant sa longueur réelle.
TARIFS_PRESTATIONS_SOURCE.push(
  p("PLAC-CAISSON-RESEAUX-ML", "Placo",
    "Création d’un caisson en plaques de plâtre pour dissimuler des réseaux", "ml", 1.1, [
      "Repérage des réseaux et implantation d’un caisson vertical ou horizontal.",
      "Création et fixation de l’ossature ; découpe et pose des plaques adaptées à l’usage.",
      "Pose des bandes de joints et renforts d’angles ; enduisage et ponçage local avant finition."
    ], {
      conditions: "Longueur mesurée suivant l’axe du caisson, une seule fois, sans multiplier par le nombre de faces. Base pour un caisson droit non structurel jusqu’à 60 cm de largeur développée cumulée des faces habillées (exemple : deux faces de 30 cm), sur supports sains et accessibles. Plaques hydrofuges lorsque nécessaires. Dimensions et forme à préciser au devis ; majorer pour grandes sections, nombreux retours, obstacles ou intervention en hauteur. Préserver les accès de maintenance ; aucune connexion électrique devant rester accessible ne doit être condamnée. Hors déplacement des réseaux, isolation, exigences feu/acoustiques particulières, trappe de visite, peinture, carrelage et fournitures. Temps effectif hors séchage. Ne pas cumuler ossature, plaques, bandes, angles, préparation locale ou habillage technique déjà compris sur le même caisson. Le ratissage des murs ne doit pas recompter cette préparation du caisson.",
      action: "Renseigner la longueur réelle en ml et les dimensions de section. Chiffrer les fournitures et éventuelles trappes séparément. À utiliser à la place de l’habillage technique à l’heure pour les caissons courants.",
      rentabilite: "🟠 À adapter à la section",
      tags: ["caisson", "coffrage", "placo", "tuyaux", "câbles", "gaines", "réseaux", "habillage", "ml"]
    })
);
Object.assign(CLASSEMENT_CHANTIER, {
  "PLAC-CAISSON-RESEAUX-ML": {
    categorieChantier: "06. Cloisons et préparation des supports",
    sousCategorie: "Ossatures, cloisons et doublages",
    ordreCatalogue: 60.7
  }
});

// Dépose de papier peint, facturée au temps effectif estimé.
TARIFS_PRESTATIONS_SOURCE.push(
 p("PEINT-DETAPISSAGE-H", "Peinture", "Dépose de papier peint et retrait des résidus de colle", "h", 1, [
   "Protection locale et essai de décollement sur le support existant.",
   "Dépose du papier peint sur les zones prévues au devis, retrait des résidus de colle avec une méthode adaptée au support.",
   "Regroupement des déchets sur place et séchage avant préparation."
 ], {
   conditions: "Quantité = nombre d’heures estimées au devis. Surface restante, nombre de couches et adhérence à préciser après essai. Travail effectif hors séchage. Hors réparation du support, ratissage, impression, peinture, évacuation en déchèterie et fournitures. Ne pas cumuler le retrait de colle ou les mêmes protections avec une autre ligne.",
   action: "Estimer le temps selon la surface restant réellement à détapisser et le résultat de l’essai ; fournitures séparées.",
   rentabilite: "🟠 Temps à renseigner",
   tags: ["papier peint", "détapissage", "dépose", "colle", "murs"]
 })
);
Object.assign(CLASSEMENT_CHANTIER, {
 "PEINT-DETAPISSAGE-H": {
   categorieChantier: "02. Déposes et démolition",
   sousCategorie: "Sols et revêtements",
   ordreCatalogue: 17.6
 }
});

// Compléments réutilisables : déposes et réemploi des équipements.
TARIFS_PRESTATIONS_SOURCE.push(
  p("CHAU-RADIATEUR-ELEC-DEPOSE-REPOSE", "Chauffage", "Dépose et repose d’un radiateur électrique conservé", "u", 1.5, ["Déconnexion de l’appareil sur alimentation existante mise en sécurité ; dépose et stockage protégé.", "Repose à l’emplacement conservé, avec fixations adaptées au support fini.", "Raccordement sur alimentation existante et essai de fonctionnement."], {"conditions": "Pour un appareil conservé, en bon état, accessible et compatible avec son emplacement après travaux. Hors déplacement du point électrique, création de circuit, renfort important du support, remplacement de l’appareil et fournitures. Ne pas cumuler avec la pose ou le remplacement du même radiateur.", "action": "Préciser le périmètre et les quantités au devis ; fournitures séparées. Ne pas cumuler les mêmes opérations.", "rentabilite": "🟠 À adapter", "tags": ["radiateur", "électrique", "dépose", "repose", "réemploi"]}),
  p("CHAU-RADIATEUR-EAU-DEPOSE-REPOSE", "Chauffage", "Dépose et repose d’un radiateur à eau conservé", "u", 3, ["Contrôle des organes d’isolement accessibles, isolement et vidange locale du radiateur.", "Déconnexion, dépose et stockage protégé ; repose et fixation à l’emplacement conservé.", "Raccordement sur attentes existantes, remise en eau, purge et contrôle des raccords accessibles."], {"conditions": "Base pour un radiateur isolable localement par des organes fonctionnels, raccords accessibles et compatibles, sans vidange générale de l’installation. Appareil et supports réutilisables. Hors réseau collectif nécessitant une intervention de l’exploitant, intervention sur chaudière, déplacement des canalisations, vidange générale, remplacement de vannes, réparation de fuite préexistante, manutention exceptionnelle et fournitures. Toute impossibilité d’isolement nécessite un chiffrage complémentaire avant intervention. Ne pas cumuler avec une autre pose du même radiateur.", "action": "Préciser le périmètre et les quantités au devis ; fournitures séparées. Ne pas cumuler les mêmes opérations.", "rentabilite": "🟠 À adapter", "tags": ["radiateur", "eau chaude", "chauffage", "dépose", "repose", "purge"]}),
  p("MAC-HABILLAGE-NON-STRUCTUREL-DEPOSE", "Maçonnerie légère", "Dépose d’un habillage maçonné non structurel", "h", 1, ["Repérage de l’habillage et protection des équipements et réseaux conservés.", "Déconstruction contrôlée des éléments non porteurs prévus au devis.", "Regroupement des gravats sur place et dégagement de la zone."], {"conditions": "Quantité = heures de travail effectif estimées au devis. Pour tablier, socle léger ou habillage maçonné non porteur. Composition et accès à préciser après contrôle. Hors démolition de dalle ou chape chauffante, élément structurel, intervention sur réseaux, matériaux dangereux, réparation du support, transport des déchets et fournitures. Dépose du revêtement carrelé comptée séparément uniquement si elle est réellement effectuée séparément ; sinon intégrer son retrait à ce temps sans cumuler une autre dépose sur la même surface. Dépose de baignoire ou d’appareil sanitaire séparée.", "action": "Préciser le périmètre et les quantités au devis ; fournitures séparées. Ne pas cumuler les mêmes opérations.", "rentabilite": "🟠 À adapter", "tags": ["habillage", "tablier", "baignoire", "socle", "maçonnerie", "démolition"]}),
  p("BRI-MIROIR-ACCESSOIRE-MURAL-DEPOSE", "Bricolage / Menuiserie légère", "Dépose d’un miroir ou accessoire mural", "u", 0.5, ["Protection des abords et dépose contrôlée de l’élément mural fixé mécaniquement.", "Retrait des fixations accessibles et stockage ou regroupement sur place selon devis."], {"conditions": "Base par élément courant fixé mécaniquement, jusqu’à environ 1 m² pour un miroir, manipulable en sécurité par une personne. Adapter le temps au nombre, au poids, aux dimensions et à l’accès. Hors miroir collé ou encastré, déconnexion électrique, réparation du mur, transport en déchèterie, pose du nouvel élément et fournitures. Une dépose de miroir collé ou de grand format doit être chiffrée après contrôle. Ne pas cumuler avec une dépose déjà comprise dans celle du meuble ou du revêtement.", "action": "Préciser le périmètre et les quantités au devis ; fournitures séparées. Ne pas cumuler les mêmes opérations.", "rentabilite": "🟠 À adapter", "tags": ["miroir", "accessoire mural", "dépose", "fixations"]}),
);
Object.assign(CLASSEMENT_CHANTIER, {"CHAU-RADIATEUR-ELEC-DEPOSE-REPOSE": {"categorieChantier": "05. Réseaux et équipements techniques", "sousCategorie": "Chauffage électrique", "ordreCatalogue": 52.1}, "CHAU-RADIATEUR-EAU-DEPOSE-REPOSE": {"categorieChantier": "05. Réseaux et équipements techniques", "sousCategorie": "Chauffage : radiateurs à eau", "ordreCatalogue": 52.2}, "MAC-HABILLAGE-NON-STRUCTUREL-DEPOSE": {"categorieChantier": "02. Déposes et démolition", "sousCategorie": "Sanitaires et équipements", "ordreCatalogue": 13.7}, "BRI-MIROIR-ACCESSOIRE-MURAL-DEPOSE": {"categorieChantier": "02. Déposes et démolition", "sousCategorie": "Sanitaires et équipements", "ordreCatalogue": 12.2}});

// Entretien des fermetures et des menuiseries extérieures.
TARIFS_PRESTATIONS_SOURCE.push(
  p(
    "BRI-SERRURE-APPLIQUE-PORTAIL-REMPL",
    "Bricolage / Menuiserie légère",
    "Remplacement d’une serrure en applique sur portail ou portillon",
    "u",
    1.5,
    [
      "Dépose de la serrure existante sur ouvrant accessible et ouvert.",
      "Pose d’une serrure compatible avec le sens d’ouverture, l’axe et les fixations existantes. Ajustement mineur de la gâche si nécessaire.",
      "Contrôle de la fermeture et essais du verrouillage."
    ],
    {
      conditions: "Base par serrure mécanique sur support sain. Hors ouverture forcée, soudure, reprise du support métallique, remplacement de la gâche, motorisation et fournitures.",
      action: "Relever les cotes, le sens d’ouverture et les fixations avant commande. Chiffrer séparément les pièces et une éventuelle reprise du support.",
      tags: ["serrure", "applique", "portail", "portillon", "gâche", "quincaillerie"]
    }
  ),
  p(
    "PEINT-BOIS-EXT-LASURE-2C",
    "Peinture",
    "Ponçage et lasure de menuiseries extérieures en bois - 2 couches",
    "m²",
    0.8,
    [
      "Protection des abords, ponçage de préparation et dépoussiérage du bois.",
      "Application de deux couches de lasure extérieure compatible avec le support, en respectant le séchage entre les couches.",
      "Retrait des protections et contrôle de la finition."
    ],
    {
      conditions: "Surface réellement traitée, mesurée face par face. Base pour du bois sain, sec et accessible. Temps de travail effectif hors séchage. Hors décapage complet, réparation du bois, dépose et repose des ouvrants et fournitures.",
      action: "Préciser les faces traitées et ajuster le temps selon les reliefs et l’état du bois. Ne pas recompter le ponçage de préparation sur les mêmes surfaces.",
      tags: ["bois", "lasure", "ponçage", "porte de garage", "volet", "portail", "extérieur"]
    }
  )
);

Object.assign(CLASSEMENT_CHANTIER, {
  "BRI-SERRURE-APPLIQUE-PORTAIL-REMPL": {
    categorieChantier: "11. Entretien, dépannage et interventions globales",
    sousCategorie: "Portes, fenêtres et quincaillerie",
    ordreCatalogue: 195.6
  },
  "PEINT-BOIS-EXT-LASURE-2C": {
    categorieChantier: "07. Revêtements et peinture",
    sousCategorie: "Peinture : bois, portes et volets",
    ordreCatalogue: 95.2
  }
});

export const TARIFS_PRESTATIONS: PrestationTarif[] = TARIFS_PRESTATIONS_SOURCE
  .map((prestation) => ({ ...prestation, ...CLASSEMENT_CHANTIER[prestation.id] }))
  .sort((a, b) => (a.ordreCatalogue ?? 9999) - (b.ordreCatalogue ?? 9999));
