# Rapports contrôlés

Déposer un tableau, le contrôler, et l'envoyer à la bonne personne.

## Où on en est
- [ ] 1. Votre projet (10 min) : `etapes/1-votre-projet.md`
- [ ] 2. Votre page en ligne (10 min) : `etapes/2-en-ligne.md`
- [ ] 3. Le premier écran (35 min) : `etapes/3-premier-ecran.md`
- [ ] 4. La mémoire : Supabase (30 min) : `etapes/4-la-base.md`
- [ ] 5. Claude dans votre application (20 min) : `etapes/5-claude-dedans.md`
- [ ] 6. L'essayer pour de vrai (10 min) : `etapes/6-essayer.md`
- [ ] 7. Vos trois minutes (10 min) : `etapes/7-presenter.md`

- **Mon lien :** (à l'étape 2)
- **Mes choix :**

## Ma première version
(à écrire ensemble, à l'étape 1)

- **Nom :**
- **Pour qui :**
- **L'écran :**
- **L'action principale :**
- **Les informations :**

## Plus tard
- Déposer directement un fichier .xlsx
- L'historique et la tendance des notes
- Prévenir le destinataire par e-mail

---

# Les notes du guide

## Le point de départ
Une équipe reçoit plusieurs fois par semaine des tableaux Excel à contrôler avant le reporting. Les mêmes erreurs reviennent : une case vide, une valeur hors limite, un doublon. Elle veut déposer un tableau, voir tout de suite ce qui ne va pas, obtenir une note, et savoir à qui l'envoyer.

## Questions de départ
1. Quel rapport revient le plus souvent ? Donnez-lui un nom.
2. Quelles sont ses colonnes ? (4 à 6, avec un exemple **inventé** de ligne)
3. Quelles sont les trois erreurs que vous cherchez toujours ? (proposition : case vide, valeur hors limite, doublon)
4. Laquelle est grave, laquelle est un simple avertissement ?
5. Qui reçoit le rapport quand tout va bien ? Et quand il y a un problème grave ? (un rôle suffit)

## L'écran
Une grande zone où **coller** un tableau copié depuis Excel (les colonnes arrivent séparées par des tabulations), et un bouton « Contrôler ». Dessous : la note sur 100, les lignes en erreur avec la raison, et la personne qui doit recevoir le rapport. Puis la liste des rapports déposés, avec « Valider » ou « Renvoyer ». Un bouton « Charger un exemple ».

## Les règles de ce projet, qui ne changent jamais
1. La note est **calculée par des règles**, dans un fichier à part, `public/regles.js`, jamais par Claude : le même tableau donne toujours la même note.
2. Une donnée absente est signalée, jamais remplacée par zéro.
3. Montre les règles dans un petit tableau, et attends son accord avant de les changer.

## La base
Une table `rapports` : `titre text`, `lignes jsonb`, `erreurs jsonb`, `note integer`, `destinataire text`, `statut text` (`a_valider`, `valide`, `renvoye`), `synthese text`.

## Claude dedans
L'action `synthese` : Claude reçoit la note et les erreurs **déjà trouvées**, et écrit un message de cinq lignes pour le destinataire. Il n'invente pas de cause et ne recalcule rien.

## À essayer
- Coller un tableau propre : note 100, il part chez la première personne.
- Coller un tableau avec une erreur grave : il part chez l'autre.
- Coller un tableau avec une colonne en moins : un message clair le dit.

## Avant de vraies données
Avant de vrais fichiers : demander à votre entreprise le droit d'utiliser ces services avec ses données.

---

# Le carnet

## Lexique

## Leçons

## Pour continuer
