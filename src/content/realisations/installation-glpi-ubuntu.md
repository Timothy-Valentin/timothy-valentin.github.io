---
title: "Installation et paramétrage de GLPI sur Ubuntu : gestion de parc et assistance"
court: "GLPI"
description: "En binôme, nous avons documenté l’installation de GLPI sur Ubuntu et suivi un ticket jusqu’à sa résolution. J’ai aussi comparé la saisie manuelle et l’inventaire du parc."
contexte: formation
cadre: "BTS SIO SISR — lycée Henri Matisse"
periode: "Formation BTS SIO"
competences:
  - patrimoine
  - incidents
  - service
  - deployer
outils:
  - "GLPI"
  - "Ubuntu"
ordre: 4
---

[Voir le ticket simulé et le retour de la demandeuse · PDF, p. 2](/carnet-technique.pdf#page=2)

## Contexte

**GLPI** est un logiciel libre français de gestion des services informatiques. Il répond à deux
besoins de tout service informatique : **savoir ce que l'on possède** (inventaire du parc :
ordinateurs, logiciels, matériels réseau) et **suivre les demandes des utilisateurs** (tickets
d'assistance).

Notre binôme a documenté une installation sur Ubuntu avec Apache, PHP et MariaDB. J’ai complété la documentation de l’installation et consigné les étapes de configuration de la base utilisée par GLPI.

## Architecture

![Architecture : plusieurs machines Ubuntu de test se connectent, avec des comptes utilisateurs différents, à l'interface web de GLPI installé sur une machine Ubuntu](../../assets/schemas/glpi-parc-assistance.svg)

GLPI est une **application web** : elle s'installe sur un serveur et s'utilise ensuite depuis le
navigateur de n'importe quel poste du réseau. Pour fonctionner, elle a besoin de trois briques
sur le serveur :

| Brique | Rôle |
| --- | --- |
| **Serveur web** | Reçoit les requêtes des navigateurs et y répond |
| **PHP** | Exécute le code de l'application GLPI |
| **Base de données** | Conserve le parc, les tickets, les comptes et la configuration |

## Inventaire du parc

Dans un TP complémentaire, j’ai estimé à cinq minutes le temps nécessaire pour saisir cinq logiciels sur un poste. À ce rythme, **200 postes représenteraient 16 h 40 de saisie**. Cette extrapolation m’a aidé à comprendre l’intérêt de l’inventaire automatique. Mon relevé mentionne 34 composants et un essai de filtrage par éditeur.

## Suivi d’une demande

Le scénario associe quatre profils de salariés à des postes identifiés. Nous avons suivi les échanges entre le demandeur et le support, l’ajout d’une capture puis le passage du ticket à l’état « Résolu ». Il a alors quitté la liste des tickets en attente.

Le statut « Résolu » indique qu’une solution a été proposée. Dans cette présentation, je distingue ce changement d’état de la clôture définitive, qui nécessiterait une preuve supplémentaire.

### La gravité d'un ticket dans GLPI

GLPI ne se contente pas d'empiler les demandes : il aide à décider **dans quel ordre** les
traiter.

| Notion | Qui la définit | Ce qu'elle exprime |
| --- | --- | --- |
| **Urgence** | L'utilisateur | À quel point le problème le gêne dans son travail |
| **Impact** | Le service informatique | Combien de personnes ou de services sont touchés |
| **Priorité** | Calculée par GLPI | Le croisement des deux : l'ordre de traitement |

Un problème signalé comme très urgent par une seule personne ne passe donc pas forcément devant
une panne moins « bruyante » mais qui bloque tout un service.

### La vie d'un ticket

1. **Nouveau** : l'utilisateur vient de créer son ticket.
2. **En cours** : le ticket est pris en charge par le service informatique.
3. **Suivi** : l'administrateur répond ; l'échange reste rattaché au ticket et l'utilisateur le
   voit depuis son compte.
4. **Résolu**, puis **clos** : une solution a été apportée et la demande est terminée.

Tout est conservé : qui a demandé quoi, quand, et ce qui a été répondu.

## Bilan

**Ce que j'en retiens :**

- une application web repose sur une **chaîne de services** (serveur web, PHP, base de données) :
  chacun doit fonctionner pour que l'application démarre ;
- installer un service ne suffit pas : il faut le **tester dans les conditions d'utilisation**,
  depuis d'autres machines et avec d'autres comptes que le sien ;
- tous les tickets ne se valent pas : distinguer l'**urgence** ressentie par l'utilisateur de
  l'**impact** réel sur l'organisation permet de traiter les pannes dans le bon ordre ;
- un outil de tickets garde la **trace** de chaque demande et de chaque réponse, ce qu'un
  échange oral ou un simple e-mail ne permet pas.
