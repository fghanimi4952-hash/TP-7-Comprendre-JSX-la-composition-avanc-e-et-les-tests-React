# TP 7 : Comprendre JSX, la composition avancée et les tests React

## 📋 Description

Ce projet est un travail pratique (TP) qui explore les concepts fondamentaux de React, notamment :
- La compréhension de JSX et sa transformation en JavaScript
- Les patterns de composition avancés (HOC et Render Props)
- L'écriture de tests unitaires et d'intégration avec Jest et Testing Library

L'application démontre plusieurs concepts React à travers des composants interactifs et des tests complets.

## 🎯 Objectifs

Ce TP permet de :
- ✅ Comprendre ce qu'est JSX et comment il fonctionne
- ✅ Créer des composants réutilisables avec Higher-Order Components (HOC)
- ✅ Implémenter le pattern Render Props
- ✅ Écrire des tests unitaires et d'intégration avec Jest et Testing Library
- ✅ Appliquer les bonnes pratiques JSX (className, htmlFor, etc.)

## 🚀 Installation et Démarrage

### Prérequis
- Node.js (version 14 ou supérieure)
- npm ou yarn

### Installation

```bash
# Cloner ou naviguer dans le projet
cd tp-jsx-tests

# Installer les dépendances
npm install
```

### Démarrage

```bash
# Lancer l'application en mode développement
npm start
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

### Tests

```bash
# Lancer les tests en mode watch
npm test

# Lancer les tests une seule fois
npm test -- --watchAll=false
```

## 📁 Structure du Projet

```
tp-jsx-tests/
├── src/
│   ├── App.js                 # Composant principal
│   ├── App.css                # Styles de l'application
│   ├── App.test.js            # Tests du composant App
│   ├── JSXDemo.js             # Démonstration JSX vs JavaScript pur
│   ├── Button.js              # Composant bouton simple
│   ├── withLogging.js         # Higher-Order Component (HOC)
│   ├── ButtonWithLogging.js   # Bouton enrichi avec HOC
│   ├── DataLoader.js          # Composant avec Render Props
│   ├── Greeting.js            # Composant de salutation
│   ├── Greeting.test.js       # Tests unitaires pour Greeting
│   ├── Counter.js             # Compteur avec état
│   ├── Counter.test.js        # Tests d'intégration pour Counter
│   └── index.js               # Point d'entrée de l'application
├── public/                    # Fichiers statiques
└── package.json               # Dépendances et scripts
```

## 🧩 Composants et Concepts

### 1. JSXDemo - Comprendre JSX

**Fichier :** `src/JSXDemo.js`

Démontre la différence entre JSX et JavaScript pur :
- `elementJSX` : Syntaxe JSX courte et lisible
- `elementJS` : Version équivalente avec `React.createElement()`

**Bonnes pratiques JSX :**
- Utilisation de `className` au lieu de `class`
- Utilisation de `htmlFor` au lieu de `for`
- Intégration d'éléments HTML standards (input, label)

### 2. Higher-Order Component (HOC)

**Fichiers :**
- `src/withLogging.js` : HOC qui ajoute des logs de debug
- `src/Button.js` : Composant bouton simple
- `src/ButtonWithLogging.js` : Bouton enrichi avec le HOC

**Fonctionnement :**
Le HOC `withLogging` enveloppe un composant et affiche les props dans la console avant le rendu. Cela permet d'ajouter une fonctionnalité commune à plusieurs composants sans modifier leur code.

### 3. Render Props Pattern

**Fichier :** `src/DataLoader.js`

Le composant `DataLoader` utilise le pattern Render Props pour passer des données à une fonction de rendu personnalisée. Cela rend le composant flexible et réutilisable.

**Utilisation :**
```jsx
<DataLoader
  render={(data) => (
    <ul>
      {data.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  )}
/>
```

### 4. Composant avec État

**Fichier :** `src/Counter.js`

Composant qui utilise le hook `useState` pour gérer un compteur. Démontre la gestion d'état locale dans React.

### 5. Composant de Salutation

**Fichier :** `src/Greeting.js`

Composant simple qui affiche un message de salutation personnalisé. Utilisé pour les tests unitaires.

## 🧪 Tests

### Résultats des Tests

Tous les tests passent avec succès ✅

```
Test Suites: 3 passed, 3 total
Tests:       7 passed, 7 total
```

### Détails des Tests

#### 1. Tests du Composant App (`App.test.js`)
- ✅ Affiche le titre "TP JSX et Composition"
- ✅ Rend le composant JSXDemo avec les deux titres
- ✅ Rend le bouton avec logging
- ✅ Rend la liste de données via Render Props
- ✅ Rend le composant Counter

#### 2. Tests Unitaires - Greeting (`Greeting.test.js`)
- ✅ Affiche le message correct avec le nom fourni

#### 3. Tests d'Intégration - Counter (`Counter.test.js`)
- ✅ Incrémente le compteur au clic sur le bouton

### Exécution des Tests

```bash
# Mode interactif (watch)
npm test

# Mode non-interactif
npm test -- --watchAll=false

# Avec couverture de code
npm test -- --coverage
```

## 🎨 Design et Styles

L'application utilise un design moderne avec :
- **Fond dégradé** : Dégradé violet/bleu pour un aspect moderne
- **Cartes blanches** : Chaque section est dans une carte avec ombre portée
- **Effets de survol** : Animations subtiles sur les cartes et boutons
- **Design responsive** : Adaptation automatique sur mobile et tablette
- **Typographie claire** : Hiérarchie visuelle avec différentes tailles de police

## 📊 Résultats et Fonctionnalités

### Fonctionnalités Implémentées

1. ✅ **Démonstration JSX** : Affichage de JSX et JavaScript pur côte à côte
2. ✅ **Champ de saisie** : Input avec label utilisant les bonnes pratiques JSX
3. ✅ **HOC avec logging** : Bouton qui log les props dans la console
4. ✅ **Render Props** : Liste de noms affichée via le pattern Render Props
5. ✅ **Compteur interactif** : Compteur fonctionnel avec bouton d'incrémentation

### Console du Navigateur

Lors du rendu du bouton avec HOC, vous verrez dans la console :
```
Props reçues : { label: 'Cliquer ici' }
```

## 🔍 Concepts Clés Expliqués

### JSX
JSX est une syntaxe qui ressemble à HTML mais qui est transformée en appels `React.createElement()`. Cela rend le code plus lisible et maintenable.

### Higher-Order Components (HOC)
Un HOC est une fonction qui prend un composant et retourne un nouveau composant avec des fonctionnalités supplémentaires. C'est un pattern de composition puissant.

### Render Props
Le pattern Render Props consiste à passer une fonction comme prop qui décrit comment rendre le contenu. Cela permet une grande flexibilité et réutilisabilité.

### Tests avec Testing Library
React Testing Library encourage les tests qui se concentrent sur le comportement de l'utilisateur plutôt que sur les détails d'implémentation.

## 📝 Scripts Disponibles

- `npm start` : Lance l'application en mode développement
- `npm test` : Lance les tests en mode watch
- `npm run build` : Crée une version de production optimisée
- `npm run eject` : Éjecte la configuration (irréversible)

## 🛠️ Technologies Utilisées

- **React** 19.2.0 : Bibliothèque JavaScript pour construire des interfaces utilisateur
- **Jest** : Framework de test JavaScript
- **React Testing Library** : Utilitaires pour tester les composants React
- **Create React App** : Outil de configuration pour React

## 📚 Ressources

- [Documentation React](https://reactjs.org/)
- [React Testing Library](https://testing-library.com/react)
- [Jest Documentation](https://jestjs.io/)
- [JSX en profondeur](https://reactjs.org/docs/introducing-jsx.html)

## ✨ Exercices Complémentaires (Optionnels)

Pour aller plus loin, vous pouvez :

1. Créer un HOC qui ajoute un timestamp au rendu
2. Créer un composant avec Render Props pour filtrer une liste
3. Écrire un test pour vérifier qu'un formulaire affiche une erreur si un champ est vide
4. Ajouter des animations CSS supplémentaires
5. Créer un composant avec plusieurs Render Props

## 📄 Licence

Ce projet est créé dans le cadre d'un travail pratique éducatif.

## 👤 Auteur

Projet réalisé dans le cadre du cours "Développement Front-End moderne avec React"

---

**Note :** Ce TP démontre les concepts fondamentaux de React et constitue une base solide pour construire des applications React plus complexes et maintenables.
