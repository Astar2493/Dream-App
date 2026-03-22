# Documentation Technique – Application de Journal de Rêves

---

## 1. README – Lancer l’application

### Prérequis

* Node.js installé
* Expo CLI (optionnel mais recommandé)
* Un émulateur ou un téléphone avec l’application Expo Go

---

### Installation

```bash
npm install
```

---

### Lancer le projet

```bash
npx expo start
```

Ensuite :

* Scanner le QR code avec **Expo Go**
* Ou lancer sur :

  * Android (touche `a`)
  * Web (touche `w`)

---

## 2. Structure du projet & architecture

### Organisation générale

```
app/
 ├── index.tsx (écran principal)
 ├── EditDream/
 │    └── [id].tsx (édition d’un rêve)
components/
 ├── DreamForm.tsx (formulaire de création)
 ├── DreamList.tsx (liste des rêves)
```

---

### Architecture globale

L’application repose sur une architecture simple :

* **Frontend uniquement (React Native + Expo)**
* **Stockage local avec AsyncStorage**
* **Navigation avec Expo Router**

---

### Flux des données

1. L’utilisateur remplit le formulaire (`DreamForm`)
2. Les données sont stockées dans `AsyncStorage`
3. `DreamList` récupère et affiche les rêves
4. L’utilisateur peut :

   * supprimer un rêve
   * modifier un rêve via une route dynamique (`/EditDream/[id]`)
5. Les modifications sont sauvegardées dans `AsyncStorage`

---

## 3. Choix de conception

### Stockage local (AsyncStorage)

* Simple à mettre en place
* Suffisant pour une app sans backend
* Permet de persister les données utilisateur

---

### Utilisation des UUID

* Chaque rêve possède un `id` unique
* Permet :

  * modification
  * suppression fiable
  * navigation dynamique

---

### Gestion dynamique des personnages

* Tableau de personnages (`characters`)
* Ajout / suppression dynamique
* Plus flexible qu’un champ fixe

---

### Champs enrichis du rêve

Chaque rêve contient :

* texte du rêve
* personnages
* hashtags
* émotions (avant / après)
* intensité émotionnelle
* tags
* qualité du sommeil
* signification personnelle
* tonalité
* type de rêve
* lucidité
* date / heure

---

### Navigation (Expo Router)

* Routes dynamiques : `/EditDream/[id]`
* Permet d’éditer un rêve spécifique

---

## 4. Fonctionnalités implémentées

### Création de rêve

* Formulaire complet
* Champs dynamiques (personnages)
* Validation partielle (ex: intensité, date)

---

### Lecture des rêves

* Liste des rêves stockés

---

### Suppression

* Suppression d’un rêve spécifique
* Mise à jour immédiate UI + AsyncStorage

---

### Modification

* Écran dédié (`EditDream`)
* Tous les champs modifiables

---

### Recherche et filtrage

* Recherche textuelle
* Support des mots-clés :

  * personnages
  * émotions
  * tags
  * type de rêve
  * lucidité

---

## Conclusion

L’application repose sur une architecture simple mais efficace :

* gestion locale des données
* composants réutilisables
* navigation claire

Elle permet déjà une gestion complète des rêves :
création
lecture
modification
suppression
recherche

Tout en restant facilement extensible pour des fonctionnalités futures.

---
