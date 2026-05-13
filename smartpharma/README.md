# SmartPharma

Application Flask de gestion de pharmacie pour le suivi d'inventaire, des alertes d'expiration et des ventes.

## Installation

1. Ouvrez un terminal dans `smartpharma/`
2. Créez un environnement virtuel :
   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```
3. Installez les dépendances :
   ```powershell
   pip install -r requirements.txt
   ```

## Lancement local

```powershell
python app.py
```

Puis ouvrez `http://127.0.0.1:5000` dans votre navigateur.

## Déploiement

### Vercel
Le fichier `vercel.json` est déjà configuré pour déployer l'application avec `@vercel/python`.

### Heroku
Ajoutez un `Procfile` contenant :

```text
web: python app.py
```

## Structure

- `app.py` : application Flask principale
- `models.py` : définitions SQLAlchemy
- `templates/` : vues HTML Jinja2
- `requirements.txt` : dépendances Python
- `vercel.json` : configuration de déploiement Vercel
