# Hakatech Assistant

Application React/Vite prête à l’emploi pour gérer un tableau de bord de support client avec WhatsApp et téléphone.

## Structure

- `src/components/` : composants réutilisables du layout, du dashboard, de WhatsApp et du téléphone.
- `src/pages/` : pages principales de l’application.
- `src/context/` : contexte global pour la navigation et les notifications.
- `src/hooks/` : hooks métiers pour WhatsApp et téléphone.
- `src/services/` : API simulées pour les messages et les appels.
- `src/styles/` : styles globaux.

## Commandes

Dans `hakatech-assistant/hakatech-assistant` :

```bash
npm install
npm run dev
```

Pour construire l’application :

```bash
npm run build
```

## Fonctionnalités

- navigation interne entre `Dashboard`, `WhatsApp`, `Telephone` et `Settings`
- chat WhatsApp simulé avec envoi de messages
- contrôles d’appel téléphonique simulés et historique des appels
- notification visuelle

## Notes

Le projet est déjà compilable et prêt à être lancé dans `hakatech-assistant/hakatech-assistant`.
