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

### Login

Spec : `cypress/e2e/login.cy.ts`

- [x] Ouverture de `/login` → formulaire, champs Login et Password, boutons Login et Cancel visibles.
- [x] Annulation : champs remplis puis clic sur Cancel → tous les champs sont vides.
- [x] Connexion : formulaire valide soumis → requête API mockée avec les identifiants saisis, liste vide reçue et navigation vers `/users`.

### User creation

Spec : `cypress/e2e/user-create.cy.ts`

- [x] Connexion mockée puis ouverture de `/users/new` → formulaire et champs visibles.
- [x] Annulation → retour à `/users`.
- [x] Création : formulaire valide soumis → requête API mockée avec les données saisies et utilisateur affiché dans la liste.

### User details

Spec : `cypress/e2e/user-detail.cy.ts`

- [x] Connexion mockée puis ouverture des détails d’un utilisateur → requête GET et informations affichées.
- [x] Mode édition : clic sur Edit → login, password, prénom et nom activés, ID et date toujours désactivés.
- [x] Modification : champs édités puis Save → requête PUT mockée, message de succès et retour au mode consultation.
- [x] Suppression : clic sur Delete puis confirmation → requête DELETE mockée, retour à `/users` et utilisateur absent de la liste.

