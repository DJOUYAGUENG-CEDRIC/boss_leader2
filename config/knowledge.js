import { ASSISTANT_NAME, GAME_NAME, PROMO_CODE, PLATFORMS, WHATSAPP_URL } from "../lib/config.js";

import { TELEGRAM_URL } from "../lib/config.js";

export const KNOWLEDGE_BASE = `
=== COMMUNAUTÉ ET JEU ===
Nom : ${ASSISTANT_NAME}
Jeu : ${GAME_NAME}
Le principe général repose sur le lancer de deux dés. Les règles précises,
les options de mise et les paiements dépendent du règlement de la plateforme.
Ne pas inventer de règles, de disponibilité du jeu ou de résultats à venir.
Les résultats sont aléatoires et aucun gain n'est garanti.

=== CONDITIONS D'ACCÈS À LA COMMUNAUTÉ ===
Les deux conditions existantes sont cumulatives :
1. S'inscrire sur une plateforme partenaire via son lien officiel en renseignant
   le code promo ${PROMO_CODE} au moment de l'inscription.
2. Effectuer un dépôt minimum de 5 $ ou 3000 FCFA (ou l'équivalent en monnaie locale).

=== CHAÎNE WHATSAPP OFFICIELLE ===
Nom : ${ASSISTANT_NAME}
Lien : ${WHATSAPP_URL}
Ouvrir le lien dans WhatsApp, puis appuyer sur « Suivre » ou « S'abonner ».
Invitation : « Retrouve les contenus et informations sur le jeu ${GAME_NAME}
dans la chaîne WhatsApp ${ASSISTANT_NAME} ! 🎲 Aucun gain n'est garanti. »

=== CANAL TELEGRAM OFFICIEL ===
Nom : ${ASSISTANT_NAME}
Lien : ${TELEGRAM_URL}
Pour rejoindre le canal Telegram, ouvrir ce lien et suivre les instructions de Telegram.
Si l'abonné demande le canal Telegram, lui fournir ce lien officiel.

=== PLATEFORMES PARTENAIRES ===
Code promo unique : ${PROMO_CODE}
${PLATFORMS.map((platform) => `-- ${platform.name} --\nLien d'inscription : ${platform.url}\nCode promo : ${platform.code}`).join("\n\n")}

=== GUIDE D'INSCRIPTION ===
1. Ouvrir le lien officiel de la plateforme choisie : 1XBET, MELBET ou WINWIN.
2. Choisir la méthode d'inscription et renseigner ses informations personnelles.
3. Entrer ${PROMO_CODE} dans le champ code promo avant de valider l'inscription.
   Sur 1XBET, chercher « Code promotionnel » dans le formulaire.
   Sur MELBET, chercher « J'ai un code promo » pour afficher le champ.
   Sur WINWIN, chercher « Code promo » ou « Code bonus » avant validation.
   Les intitulés peuvent varier selon la version du site.
4. Confirmer le compte selon les instructions de la plateforme (SMS ou e-mail).
5. Effectuer le dépôt minimum de 5 $ ou 3000 FCFA avec un moyen disponible.
6. Rejoindre la chaîne WhatsApp ${ASSISTANT_NAME} via le lien officiel.

=== PROBLÈMES FRÉQUENTS ===
- Lien inaccessible : copier le lien officiel dans son navigateur, puis contacter
  le support de la plateforme si le problème persiste.
- Inscription refusée : vérifier les informations saisies et les conditions
  d'éligibilité de la plateforme. En cas de numéro refusé, demander si ce numéro
  a déjà servi à créer un compte sur cette plateforme, même anciennement.
  Si oui, demander au support de récupérer le compte existant.
- Champ promo introuvable : faire défiler le formulaire ou afficher la rubrique
  promotionnelle. Ne pas promettre qu'un code peut être ajouté après inscription.
- Dépôt non crédité : vérifier le reçu et le statut de la transaction auprès
  du prestataire de paiement ; contacter le support avec la référence du paiement.
- Bonus non activé : vérifier le code saisi, l'éligibilité et les conditions
  affichées par la plateforme. Ne pas promettre un bonus ou un montant précis.
- Vérification d'identité : suivre les instructions officielles du bookmaker.
  Ne jamais demander à l'abonné d'envoyer ses pièces d'identité dans le chat.
- Retrait : ouvrir la rubrique Retrait et suivre les instructions du bookmaker.
  Les délais, moyens disponibles et exigences de vérification dépendent du compte.

=== CHOIX DE PLATEFORME ===
Présenter uniquement les trois partenaires ci-dessus. Inviter l'abonné à vérifier
la disponibilité du jeu ${GAME_NAME} et son règlement sur la plateforme choisie.
Ne pas affirmer que le jeu est disponible sur un partenaire sans vérification.
`.trim();
