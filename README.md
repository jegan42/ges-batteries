![Laravel](https://img.shields.io/badge/Laravel-REST-red)
![React](https://img.shields.io/badge/React-Frontend-blue)
![SQLite](https://img.shields.io/badge/Database-SQLite-green)

# 📦 Connected Batteries Management API

## 📖 Description

Application de gestion de batteries connectées permettant :

-   Gestion CRUD des batteries
-   Enregistrement des mesures (niveau de charge, température)
-   Calcul d’indicateurs (moyenne, min, max)
-   Calcul de l’état de santé (State of Health)
-   Visualisation graphique des données dans le temps

Projet réalisé avec **Laravel (API REST sécurisée)** et **React (visualisation dynamique)**.

---

# 📸 Screenshots

## Liste des batteries

![Liste](./screenshots/GES-01.png)

## Ajout d'une batterie

![Formulaire d'ajout](./screenshots/GES-06.png)
![Remplissage du formulaire](./screenshots/GES-07.png)
![Affichage nouvelle batterie dans la liste](./screenshots/GES-08.png)

## Modification d'une batterie

![Sélection du bouton Éditer](./screenshots/GES-12.png)
![Formulaire de modification](./screenshots/GES-13.png)
![Affichage batterie modifiée dans la liste](./screenshots/GES-14.png)

## Suppression d'une batterie

![Sélection du bouton supprimer](./screenshots/GES-02.png)
![Confirmation de la suppression](./screenshots/GES-03.png)
![Sélection du bouton supprimer de la fenêtre de confirmation](./screenshots/GES-04.png)
![Liste sans la batterie supprimée](./screenshots/GES-05.png)

## Ajout de mesures à une batterie

![Affichage sans détail car nouvelle batterie avec formulaire pour ajout mesure](./screenshots/GES-09.png)

## Détail + graphique

![Affichage détail et graphique charge/température](./screenshots/GES-10.png)
![Graphique et liste des mesures](./screenshots/GES-11.png)

---

## 🔍 Choix techniques

-   SQLite pour simplicité d'installation
-   API Key pour sécurisation légère adaptée à un test technique
-   Endpoint unique /analytics pour optimiser les requêtes

## 🛠 Stack Technique

### Backend

-   Laravel
-   SQLite
-   Eloquent ORM
-   API Key Middleware
-   Requêtes SQL optimisées (AVG, MIN, MAX en une seule requête)

### Frontend

-   React
-   Chart.js
-   Fetch API
-   Gestion d’état avec hooks

---

# 🚀 Getting Started

## 🔹 1. Backend (Laravel)

```bash
git clone <repo>
cd backend
composer install
```

### Configuration

Copier le fichier `.env` :

```bash
cp .env.example .env
```

Configurer :

```env
DB_CONNECTION=sqlite
API_KEY=your-secret-key
```

Créer la base SQLite :

```bash
touch database/database.sqlite
```

Générer la clé Laravel :

```bash
php artisan key:generate
```

Lancer migrations + seed :

```bash
php artisan migrate --seed
```

Démarrer serveur :

```bash
php artisan serve
```

L’API est disponible sur : `http://127.0.0.1:8000/api`

---

## 🔐 Authentification

Toutes les requêtes doivent contenir le header :

```
x-api-key: your-secret-key
```

---

## 🔹 2. Frontend (React)

```bash
cd frontend
npm install
npm start
```

Configurer l’API URL et la clé API dans le fichier `api/config.js` ou équivalent.

> ⚠️ Note : La clé API est stockée en clair dans le frontend pour ce projet de démonstration. En production, sécuriser via un backend ou variables d’environnement.

---

# 📡 Endpoints API

### Batteries

| Méthode | Endpoint        |
| ------- | --------------- |
| GET     | /batteries      |
| POST    | /batteries      |
| GET     | /batteries/{id} |
| PUT     | /batteries/{id} |
| DELETE  | /batteries/{id} |

### Measurements

| Méthode | Endpoint                     |
| ------- | ---------------------------- |
| POST    | /batteries/{id}/measurements |
| GET     | /batteries/{id}/measurements |

### Analytics

| Méthode | Endpoint                  |
| ------- | ------------------------- |
| GET     | /batteries/{id}/analytics |

Retourne :

-   Moyenne charge
-   Min charge
-   Max charge
-   Moyenne température
-   Min température
-   Max température
-   State of Health (SOH)

---

# 🗂 Structure du Projet

```
backend/
 ├── app/Models
 ├── app/Http/Controllers
 ├── database/migrations
 ├── database/seeders
 └── routes/api.php

frontend/
 ├── components/
 │   ├── BatteriesPage.jsx
 │   ├── BatteryMeasurements.jsx
 ├── api/
 │   ├── batteries.js
 │   ├── measurements.js
```

---

# 🔹 Seeder & Sample Data

Le seeder `BatterySeeder.php` génère 2 batteries avec 10 mesures chacune.
Un fichier `sample-data.json` peut être généré avec :

```terminal
php artisan tinker
file_put_contents(base_path('sample-data.json'), json_encode(['batteries'=>\App\Models\Battery::with('measurements')->get()->map(fn()=>['id'=>$b->id,'serialNumber'=>$b->serial_number,'capacity'=>$b->capacity,'location'=>$b->location,'measurements'=>$b->measurements->map(fn($m)=>['timestamp'=>$m->measured_at->toIso8601String(),'chargeLevel'=>$m->charge_level,'temperature'=>$m->temperature])->toArray()])->toArray()], JSON_PRETTY_PRINT));
```

---

# ✅ Checklist

## Backend

-   [✅] `.env` propre (pas de clé exposée)
-   [✅] `database.sqlite` non commit
-   [✅] `php artisan migrate --seed` fonctionne
-   [✅] API répond avec header x-api-key
-   [✅] Analytics OK

## Frontend

-   [✅] API URL correcte
-   [✅] Graphique s’affiche
-   [✅] Ajout mesure fonctionne
-   [✅] Validation fonctionne
-   [✅] Messages succès/erreur visibles

## Livrables

-   [✅] README.md propre
-   [✅] sample-data.json inclus
-   [✅] Seeder inclus
-   [✅] Screenshot du dashboard
-   [✅] Repo Git propre (pas de node_modules)

---

# 🏁 Conclusion

Le projet est maintenant :

-   Complet et fonctionnel
-   Structuré et maintenable
-   Prêt à être livré ou présenté

> ⚡ Note : Ce projet a été réalisé dans un contexte de découverte de Laravel.

> Mon expérience principale étant en React / Node / JavaScript / TypeScript, ce projet démontre ma capacité d’adaptation rapide à un nouvel écosystème backend et à livrer une API REST complète et sécurisée.

> Aucune configuration supplémentaire nécessaire, projet prêt à tester.
