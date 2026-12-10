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
- [x] Modification : `updateUser()` avec des données valides → détails modifiés attendus.
- [x] Suppression : `deleteUser()` avec un identifiant existant → requête envoyée.

### AuthGuard

#### Tests unitaires — service et routeur simulés

- [x] Accès : token présent → navigation autorisée.
- [ ] Accès : token absent → redirection vers Login.

### AuthInterceptor

#### Tests unitaires — service simulé

- [x] Requête : token présent → en-tête d’autorisation ajouté.
- [x] Requête : token absent → requête transmise sans en-tête d’autorisation.

## Composants

### AppComponent

#### Tests unitaires — `UserService` simulé

- [x] Initialisation : composant créé → instance disponible.
- [x] Titre : composant créé → titre `etudiant-frontend`.
- [ ] Navigation : utilisateur sans token → liens Login et Register affichés.
- [ ] Navigation : utilisateur avec token → lien Users affiché.

### HomeComponent

#### Tests unitaires

- [x] Initialisation : composant créé → instance disponible.

### RegisterComponent

#### Tests unitaires — composant et formulaire

- [x] Initialisation : composant créé → instance disponible.
- [x] Formulaire : données requises renseignées → formulaire valide.

#### Test d’intégration — composant, `UserService` réel et HTTP simulé

- [x] Inscription : formulaire valide soumis → requête `POST /api/register` avec les données saisies.

### LoginComponent

#### Tests unitaires — composant et formulaire

- [x] Initialisation : composant créé → instance disponible.
- [x] Formulaire : identifiants saisis → formulaire valide.
- [x] Réinitialisation : formulaire soumis puis annulé → champs et état réinitialisés.

#### Test d’intégration — composant, `UserService` réel et HTTP simulé

- [x] Connexion : formulaire valide soumis → requête `/api/login` émise et réponse reçue par le composant.

### UsersComponent

#### Test d’intégration — composant, `UserService` réel et HTTP simulé

- [x] Initialisation : composant créé → instance disponible.
- [x] Liste : utilisateurs reçus → utilisateurs affichés.

### UserCreateComponent

#### Test unitaire — création du composant

- [x] Initialisation : composant créé → instance disponible.

#### Test d’intégration — composant, `UserService` réel et HTTP simulé

- [x] Création : formulaire valide soumis → requête `POST /api/users` avec les données saisies.
- [ ] Création : réponse valide reçue → navigation effectuée.

### UserDetailComponent

#### Tests unitaires — composant et formulaire

- [x] Initialisation : composant créé → instance disponible.
- [x] Mode édition : activé → champs modifiables activés.

#### Tests d’intégration — composant, `UserService` réel et HTTP simulé

- [x] Consultation : identifiant fourni par `ActivatedRoute` → détails chargés et affichés.
- [x] Modification : formulaire soumis → requête `PUT` et détails mis à jour dans le formulaire.
- [ ] Suppression : utilisateur existant → `deleteUser()` appelé avec son identifiant.
