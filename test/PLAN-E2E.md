# Plan de tests E2E — Frontend

## Consignes

- Utiliser Cypress pour vérifier les parcours visibles dans le navigateur.
- Mocker les appels API lorsqu’un scénario en dépend.
- Ajouter un nouveau scénario après avoir vérifié le précédent.
- Objectif final : couvrir tous les écrans et atteindre au moins 80 % de couverture E2E.

## Périmètre actuel

### Home

Spec : `cypress/e2e/home.cy.ts`

- [x] Visiteur : ouverture de `/` → liens Home, Login et Register visibles.
- [x] Depuis Home : clic sur Login → chemin `/login`.
- [x] Depuis Home : clic sur Register → chemin `/register`.

### Register

Spec : `cypress/e2e/register.cy.ts`

- [x] Ouverture de `/register` → formulaire, champs First Name, Last Name, Login et Password, boutons Register et Cancel visibles.
- [x] Annulation : champs remplis puis clic sur Cancel → tous les champs sont vides.
- [x] Inscription : formulaire valide soumis → requête API mockée avec les données saisies et navigation vers `/login`.
