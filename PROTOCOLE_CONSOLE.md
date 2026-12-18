# Protocole console de WillxTracker (Wii → PC)

Ce document décrit ce que le **module qui tourne sur la Wii** doit faire pour que WillxTracker puisse suivre
une partie de **Twilight Princess** sur console (câble USB Gecko ou Wi-Fi). Côté PC, tout est dans `tp_wii.py`
(module de Menou, Nintendont modifié).

**Skyward Sword** n'utilise pas ce protocole : son iso, randomisé avec l'option « Use Wii UDP Socket » du randomizer
Archipelago, contient déjà un petit serveur UDP. WillxTracker lui parle directement (voir `ss_wiiudp.py`, port 43673 ;
il suffit de donner l'adresse IP de la Wii affichée par le jeu). Aucun module à ajouter dans WiiFlow.

Le module est en **lecture seule** : il ne sert qu'à envoyer au PC le contenu de la mémoire du jeu.

## 1. Les deux liaisons

### Câble (USB Gecko, puce FTDI)
- Port COM du PC, **115200 bauds, 8 bits, pas de parité, 1 bit d'arrêt**, aucun contrôle de flux, DTR et RTS allumés.
- Le PC trouve le port tout seul (adaptateurs FTDI, identifiant USB `VID_0403`).
- Le PC envoie une requête, le module répond ; jamais l'inverse.

### Wi-Fi (UDP puis TCP)
1. **Recherche.** Le PC envoie les 4 octets `TPRQ` en UDP, port **41928**, à `255.255.255.255`, à l'adresse de diffusion
   du réseau local (`x.y.z.255`) et à la dernière Wii connue. Il attend 1,2 s.
2. **Réponse du module** (UDP, vers l'adresse et le port d'où vient la requête) : au moins **14 octets** :

   | Octets | Contenu |
   |---|---|
   | 0–3 | `TPRW` |
   | 4 | version du module |
   | 5 | libre |
   | 6–11 | identifiant du jeu en ASCII (ex. `SOUE01`, `GZ2E01`), complété par des 0 |
   | 12–13 | **port TCP** du module, grand-boutiste (big-endian) |

3. **Connexion TCP** au port annoncé (délai de 3 s), puis les mêmes trames que sur le câble.

## 2. Les trames (identiques sur câble et sur TCP)

Tous les nombres sont **grand-boutistes** (big-endian), comme la mémoire de la console.

**Requête (PC → Wii)**

```
A5 | cmd | n | n octets de données | somme
```
`somme` = total des octets de `cmd`, `n` et des données, modulo 256 (le `A5` n'y compte pas).

**Réponse (Wii → PC)**

```
5A | cmd|0x80 | longueur (2 octets) | données | somme
```
`somme` = total des octets de `cmd|0x80`, des 2 octets de longueur et des données, modulo 256 (le `5A` n'y compte pas).
Le PC ignore tout octet reçu avant le `5A` et abandonne au bout de **1,5 s** sans réponse complète.
La longueur de la réponse doit être exactement celle attendue, sinon le PC referme et recommence.

## 3. Les commandes

### Commande 1 : bonjour
- Requête : `A5 01 00 01` (aucune donnée).
- Réponse : commande `0x81`, **12 octets** de données :

  | Octets | Contenu |
  |---|---|
  | 0–3 | `TPRW` |
  | 4 | version du module |
  | 5 | libre |
  | 6–11 | identifiant du jeu en ASCII (ex. `SOUE01`) |

### Commande 2 : lire la mémoire
- Requête : 6 octets de données = **adresse** (4 octets, ex. `80 95 54 64`) puis **taille** (2 octets, 1 à 4096).
  Exemple pour lire 6 octets en `0x80000000` : `A5 02 06 80 00 00 00 00 06 xx` (xx = somme).
- Réponse : commande `0x82`, exactement **`taille` octets** : le contenu de la mémoire à partir de l'adresse.
- Les adresses sont celles du jeu, en `0x80000000`–`0x817FFFFF` (MEM1). Aucune conversion.
- Si l'adresse ne peut pas être lue, le plus simple est de ne pas répondre (le PC referme et réessaie).

## 4. Ce que le PC lit

Le PC lit environ 20 à 30 petites zones par seconde, toutes en lecture :

- **Identifiant du jeu** : 6 octets en `0x80000000` (`SOUE01` pour Skyward Sword US).
- (Skyward Sword, pour mémoire : lu par UDP, pas par ce protocole) nom de zone `0x805B388C` (8), écran titre `0x80575780` (1), table des objets
  `0x805116F4` (1022), drapeaux d'objets `0x805A9BD8` (128), drapeaux d'histoire `0x805A9AD8` (256), donjon en cours
  `0x805A9C58`, sauvegarde `0x80955464` (+`0x0A64` pour les donjons, +`0x1A64` pour les scènes), gestionnaire de scène
  `0x805753E0` (pointeur) et `0x805A78D0`, `0x805753E8`. La liste exacte est dans `ss_dolphin.py`.
- **Twilight Princess** (`GZ2E01` / `GZ2P01`) : voir `tp_dolphin.py`.

Les lectures de moins de 4096 octets suffisent ; le PC découpe tout seul les plus grosses.

## 5. Essai sans console

`tp_wii.py` se teste sans console avec un faux module qui parle ce protocole (c'est ce que j'ai utilisé) :
serveur UDP sur le port 41928 qui répond `TPRW` + version + identifiant + port TCP, et serveur TCP qui répond aux
commandes 1 et 2 avec une copie de la mémoire du jeu. Pour la liaison câble, `tp_wii.SerialLink` ouvre le port COM
avec l'API Windows ; les trames sont les mêmes que sur TCP.

## 6. Pour la Wii

Dans Nintendont (Twilight Princess), le module doit donc :

1. répondre à la recherche UDP (`TPRQ` → `TPRW…`) et écouter en TCP, **et/ou** écouter le port série USB Gecko ;
2. répondre à la commande 1 (bonjour) et à la commande 2 (lecture), avec les sommes de contrôle ci-dessus ;
3. ne jamais écrire dans la mémoire du jeu.
