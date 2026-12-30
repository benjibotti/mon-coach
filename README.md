# Mon coach

Appli de sport à la maison : séances guidées, chronos, défis, badges et suivi du poids.

- `public/index.html` : toute l'appli (aucune étape de construction)
- `public/config.js` : adresse et clé publiques Supabase
- `public/supabase.js` : bibliothèque supabase-js 2.45.0
- `supabase/schema.sql` : la base de données

## Mise en ligne (Cloudflare Workers)

Importer ce dépôt, laisser la commande de build vide, commande de déploiement `npx wrangler deploy`.
Chaque modification envoyée sur `main` met l'appli à jour.
