---
title: "Filtrer les accès web avec un proxy Squid"
court: "Squid"
description: "J’ai configuré une liste de domaines bloqués et contrôlé depuis le poste client qu’Instagram était bloqué et que les autres sites testés restaient accessibles."
contexte: "formation"
cadre: "BTS SIO SISR · Administration Linux"
periode: "Décembre 2025"
competences: ["deployer", "usages"]
outils: ["Squid", "Linux"]
ordre: 11
---

[Comparer les deux règles de filtrage · PDF, p. 1](/carnet-technique.pdf#page=1)

## Le besoin

Autoriser la navigation courante tout en bloquant une sélection de réseaux sociaux sur les postes qui utilisent le proxy.

## Ma démarche

J’ai modifié la configuration de Squid et créé une liste de domaines à filtrer. Pour chaque service ciblé, j’ai pris en compte le domaine principal et ses sous-domaines. J’ai ensuite appliqué la configuration et contrôlé la navigation depuis un poste client.

## Résultat

| Essai | Observation |
| --- | --- |
| Configuration intermédiaire | Google inaccessible, Facebook accessible |
| Après ajout de la liste de domaines | Instagram bloqué, sites témoins hors liste accessibles |

## Ce que je retiens

Pour rendre le test reproductible, je distinguerais les deux configurations et je conserverais, pour la règle finale, une requête bloquée et une requête autorisée depuis le même poste.
