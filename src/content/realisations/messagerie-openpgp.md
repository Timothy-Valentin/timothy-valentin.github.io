---
title: "Chiffrer et signer un courriel avec Thunderbird"
court: "OpenPGP"
description: "Sur deux machines Debian, j’ai échangé les clés publiques des correspondants puis vérifié le chiffrement et la signature à la réception."
contexte: "formation"
cadre: "BTS SIO SISR · Sécurité des échanges"
periode: "Avril 2026"
competences: ["usages", "dic"]
outils: ["Thunderbird", "Debian", "OpenPGP"]
ordre: 10
---

## Le besoin

Comment protéger un courriel entre deux utilisateurs, au-delà de la connexion au serveur de messagerie ?

## Ma démarche

J’ai configuré deux comptes Thunderbird sur des machines virtuelles Debian. Pour chaque identité, j’ai généré une paire de clés OpenPGP RSA de 3 072 bits. Les correspondants ont échangé leurs clés publiques et les ont importées dans Thunderbird.

## Résultat

J’ai activé l’option « Exiger le chiffrement ». À la réception, Thunderbird indiquait que le message était chiffré et que la signature numérique était valide.

## Ce que je retiens

Le chiffrement protège le contenu. La signature permet de vérifier son intégrité et son lien avec une clé. Pour rattacher cette clé à la bonne personne, je vérifierais aussi son empreinte par un canal indépendant.
