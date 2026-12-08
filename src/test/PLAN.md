# Plan de tests — Frontend

## Consignes

- Couvrir tous les services et composants du front-end.
- Obtenir au moins 80 % de couverture de test sur la partie front-end.
- Vérifier que tous les tests s’exécutent avec succès.
- Commencer par les cas de tests les plus simples et réaliser d’abord les tests des services.
- Se limiter aux cas de succès.

## Convention

Nommage des tests : `method_condition_result`.

Exemple : `login_withValidCredentials_navigatesToHome`.

## Services

### UserService

#### Tests unitaires — `HttpClient` de test

- [x] Initialisation : service créé.
- [x] Token : `setToken()` puis `getToken()` → token retourné.
- [x] Inscription : `register()` avec des données valides → requête envoyée.
- [x] Connexion : `login()` avec des identifiants valides → réponse attendue.
- [x] Liste : `getUsers()` → liste attendue.
- [x] Consultation : `getUser()` avec un identifiant valide → détails attendus.
- [x] Création : `addUser()` avec des données valides → requête envoyée.
- [ ] Modification : `updateUser()` avec des données valides → détails modifiés attendus.
- [ ] Suppression : `deleteUser()` avec un identifiant existant → requête envoyée.

### UserMockService

#### Tests unitaires

- [ ] Inscription : données valides → observable de réponse.

### AuthGuard

#### Tests unitaires — service et routeur simulés

- [ ] Accès : token présent → navigation autorisée.
- [ ] Accès : token absent → redirection vers Login.

### AuthInterceptor

#### Tests unitaires — service simulé

- [ ] Requête : token présent → en-tête d’autorisation ajouté.
- [ ] Requête : token absent → requête transmise sans en-tête d’autorisation.

## Composants

### AppComponent

#### Tests unitaires — `UserService` simulé

- [x] Initialisation : composant créé → instance disponible.
- [x] Titre : composant créé → titre `etudiant-frontend`.
- [ ] Navigation : utilisateur sans token → liens Login et Register affichés.
- [ ] Navigation : utilisateur avec token → lien Users affiché.

### HomeComponent

#### Tests unitaires

- [ ] Initialisation : composant créé → instance disponible.

### RegisterComponent

#### Tests unitaires — `UserService` simulé

- [x] Initialisation : composant créé → instance disponible.
- [ ] Formulaire : formulaire valide soumis → `register()` appelé avec les données saisies.

### LoginComponent

#### Tests unitaires — `UserService`, formulaire et routeur simulés

- [ ] Initialisation : composant créé → instance disponible.
- [ ] Connexion : formulaire valide soumis → `login()` appelé avec les identifiants saisis.
- [ ] Connexion : réponse valide reçue → token enregistré et navigation effectuée.

### UsersComponent

#### Tests unitaires — `UserService` simulé

- [ ] Initialisation : composant créé → instance disponible.
- [ ] Liste : utilisateurs reçus → utilisateurs affichés.

### UserCreateComponent

#### Tests unitaires — `UserService`, formulaire et routeur simulés

- [ ] Initialisation : composant créé → instance disponible.
- [ ] Création : formulaire valide soumis → `addUser()` appelé avec les données saisies.
- [ ] Création : réponse valide reçue → navigation effectuée.

### UserDetailComponent

#### Tests unitaires — `UserService`, formulaire et routeur simulés

- [ ] Consultation : identifiant valide présent dans la route → détails demandés et affichés.
- [ ] Modification : formulaire valide soumis → `updateUser()` appelé avec l’identifiant et les données.
- [ ] Suppression : utilisateur existant → `deleteUser()` appelé avec son identifiant.
