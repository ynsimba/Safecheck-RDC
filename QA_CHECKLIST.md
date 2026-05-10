# QA Checklist - Contact et Rendez-vous

Cette checklist sert a valider rapidement les parcours critiques avant mise en production.

## 1) Chargement general

- [ ] La page d'accueil se charge sans erreur console bloquante.
- [ ] Le CTA `Prendre un rendez-vous` ouvre la modal.

## 2) Modal de rendez-vous

- [ ] Fermeture via bouton `X`.
- [ ] Fermeture via clic en dehors de la modal.
- [ ] Fermeture via touche `Echap`.
- [ ] Le scroll de fond est bloque quand la modal est ouverte.

## 3) Validation formulaire rendez-vous

- [ ] Nom inferieur a 3 caracteres -> message d'erreur.
- [ ] Email invalide -> message d'erreur.
- [ ] Telephone invalide -> message d'erreur.
- [ ] Message inferieur a 10 caracteres -> message d'erreur.
- [ ] Date passee -> refus.
- [ ] Dimanche -> refus.
- [ ] Jour ferie configure dans `VITE_HOLIDAY_DATES` -> refus.
- [ ] Creneau non autorise pour la date -> refus.

## 4) Creneaux dynamiques

- [ ] Lundi a vendredi: creneaux `08:00` a `16:00`.
- [ ] Samedi: creneaux `08:00` a `12:00`.
- [ ] Dimanche/jour ferie: aucun creneau disponible.
- [ ] Le select heure est desactive tant qu'aucune date n'est choisie.

## 5) Soumission rendez-vous

- [ ] Envoi valide -> message de succes visible.
- [ ] Recapitulatif (nom, email, date, heure) affiche.
- [ ] Fermeture auto de la modal apres succes.
- [ ] En cas d'echec API -> message d'erreur lisible.

## 6) Formulaire contact (regression)

- [ ] Le formulaire contact envoie toujours vers `/api/contact`.
- [ ] Le cooldown anti-spam est actif.
- [ ] Le consentement reste obligatoire.

## 7) API et forwarding

- [ ] `POST /api/contact` repond correctement.
- [ ] `POST /api/appointments` repond correctement.
- [ ] Les payloads arrivent bien sur le webhook/API cible.

## 8) Variables d'environnement

- [ ] `VITE_CONTACT_ENDPOINT` est correct.
- [ ] `VITE_APPOINTMENT_ENDPOINT` est correct.
- [ ] `VITE_HOLIDAY_DATES` respecte le format `YYYY-MM-DD,YYYY-MM-DD`.
- [ ] `APPOINTMENT_FORWARD_ENDPOINT` est configure ou fallback vers `CONTACT_FORWARD_ENDPOINT`.

## 9) Accessibilite de base

- [ ] Navigation clavier possible dans la modal.
- [ ] Labels lisibles pour champs et boutons.
- [ ] Messages d'etat lisibles (contraste suffisant).

## 10) Responsive

- [ ] Mobile (360px): formulaire utilisable sans blocage.
- [ ] Tablette: mise en page correcte.
- [ ] Desktop: mise en page correcte.
