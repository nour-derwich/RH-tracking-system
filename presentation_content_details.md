# Script de Présentation Détaillé : Système ATS (RH Tracking System)

**Équipe de 4 personnes :**
- **P1 : Chef de Projet / Analyste** (Vision, Contexte, Méthodologie)
- **P2 : Ingénieur Full-Stack** (Stack PERN, Backend, Base de données, Sécurité)
- **P3 : Expert IA & Automatisation** (Moteur de Matching, n8n, Extraction de données)
- **P4 : Lead Frontend & Qualité** (Interfaces, UX, Tests, Perspectives)

---

## 📽️ Diapositive 1 : Titre et Introduction
**Intervenant :** P1
**Contenu Visuel :**
- Logo du projet (RH Tracking System)
- Titre : "ATS Nouvelle Génération : L'Intelligence Artificielle au Service du Recrutement"
- Noms des membres de l'équipe
- Date et nom du cours/entreprise
**Script de P1 :**
> "Bonjour à tous. Aujourd'hui, nous allons vous présenter notre projet final : un Système de Suivi des Candidatures (ATS) moderne. Dans un monde où le recrutement devient un goulot d'étranglement pour la croissance, nous avons conçu une solution qui ne se contente pas de stocker des CV, mais qui les analyse intelligemment. Nous sommes une équipe de 4, couvrant l'analyse, le développement full-stack, l'IA et l'expérience utilisateur."

---

## 📽️ Diapositive 2 : Agenda de la Présentation
**Intervenant :** P1
**Contenu Visuel :**
- Liste numérotée :
    1. Contexte et Problématique
    2. Architecture Technique (Pile PERN)
    3. Cœur de l'Innovation : IA & n8n
    4. Rôles et Workflow Utilisateur
    5. Résultats, Tests et Perspectives
**Script de P1 :**
> "Notre présentation suivra ce fil conducteur. Nous commencerons par les raisons qui nous ont poussés vers ce projet, suivis d'une plongée technique dans notre architecture. Nous accorderons une attention particulière à nos innovations en IA et automatisation avant de conclure sur le cycle de vie du produit et ses évolutions futures."

---

## 📽️ Diapositive 3 : Contexte et Enjeux du Recrutement
**Intervenant :** P1
**Contenu Visuel :**
- Illustration d'une montagne de CV.
- Icônes : Horloge (Perte de temps), Euro (Coût élevé), Point d'exclamation (Erreur humaine).
- Chiffre clé : "75% des CV sont rejetés avant d'être lus par un humain."
**Script de P1 :**
> "Le recrutement aujourd'hui, c'est une surcharge de données. Les recruteurs reçoivent des centaines de candidatures pour un seul poste. Le tri manuel est non seulement chronophage, mais il est aussi source d'erreurs et de biais. Les entreprises attendent une centralisation, une automatisation des tâches ingrates et surtout, une aide à la décision plus objective."

---

## 📽️ Diapositive 4 : Objectifs du Projet
**Intervenant :** P1
**Contenu Visuel :**
- Liste à puces avec icônes "Check" :
    - Développer une plateforme Full-Stack résiliente.
    - Implémenter un moteur de matching (Score 0-100%).
    - Automatiser les communications via n8n.
    - Garantir une traçabilité totale du recrutement.
**Script de P1 :**
> "Nos objectifs sont clairs : Transformer cette montagne de données en une liste de candidats qualifiés. Pour cela, nous avons visé le développement d'une architecture PERN robuste, capable de supporter des scores de matching précis et des workflows automatisés qui libèrent du temps pour l'humain."

---

## 📽️ Diapositive 5 : Architecture Technique : La Pile PERN
**Intervenant :** P2
**Contenu Visuel :**
- Schéma d'architecture : React <-> Express/Node <-> PostgreSQL/Sequelize.
- Logos : PostgreSQL, Sequelize, Express, React, Node.js.
**Script de P2 :**
> "Côté technique, nous avons choisi la pile PERN. Contrairement à MongoDB (MERN), PostgreSQL nous offre une structure relationnelle stricte via l'ORM Sequelize, ce qui est crucial pour maintenir les liens entre offres, candidats et recruteurs. Cette architecture nous garantit une intégrité des données sans faille et une performance optimale pour nos requêtes complexes."

---

## 📽️ Diapositive 6 : Modélisation et Base de Données
**Intervenant :** P2
**Contenu Visuel :**
- Capture d'écran partielle du diagramme de classes/ERD.
- Liste des entités : Users, Jobs, Applications, Reports.
- Mention de Sequelize : "Migrations et Associations".
**Script de P2 :**
> "Le cœur de notre backend repose sur une modélisation précise. Chaque utilisateur appartient à un rôle spécifique. Une offre d'emploi est liée à un employeur, mais peut avoir plusieurs recruteurs assignés. Grâce à Sequelize, nous gérons ces relations complexes nativement, permettant une traçabilité totale : qui a évalué qui, quand, et avec quel formulaire."

---

## 📽️ Diapositive 7 : Sécurité et RBAC (Contrôle d'accès)
**Intervenant :** P2
**Contenu Visuel :**
- Icônes : Cadenas (Encryption), Badge (Rôles).
- Texte : "Authentification JWT + Hashage BCrypt".
- Schéma de middleware : Request -> Verify Token -> Role Check -> Controller.
**Script de P2 :**
> "La sécurité n'est pas une option. Nous utilisons JWT pour l'authentification et BCrypt pour le hashage des mots de passe. Mais le plus important est notre système RBAC. Un candidat ne peut pas voir les formulaires d'évaluation internes, et un recruteur ne peut consulter que les dossiers qui lui sont assignés. Tout est contrôlé par des couches de middlewares robustes."

---

## 📽️ Diapositive 8 : Innovation IA : Analyse & Matching
**Intervenant :** P3
**Contenu Visuel :**
- Illustration d'un cerveau numérique analysant un CV.
- Texte : "Extraction de Compétences + Scoring TF-IDF/Sémantique".
- Barre de progression : "Match Score: 85%".
**Script de P3 :**
> "Passons à l'innovation IA. Dès qu'un CV est uploadé, notre moteur l'analyse. Il extrait les mots-clés, les expériences et les outils maîtrisés. Puis, il confronte ces données avec les exigences de l'offre. Le résultat ? Un score de matching de 0 à 100% qui permet d'identifier instantanément les profils à fort potentiel."

---

## 📽️ Diapositive 9 : Automatisation : L'Orchestration n8n
**Intervenant :** P3
**Contenu Visuel :**
- Capture d'écran du workflow n8n (nœuds reliés).
- Liste des automatisations :
    - Email de confirmation d'application.
    - Notification Slack pour l'équipe RH.
    - Export automatique vers Google Sheets.
**Script de P3 :**
> "Pour l'automatisation, nous avons intégré n8n. C'est le chef d'orchestre de nos processus métier. Un seul événement dans notre application peut déclencher une cascade d'actions : envoyer un accusé de réception personnalisé au candidat, notifier le recruteur sur Slack et mettre à jour un rapport Excel pour la direction. Pas une minute n'est perdue."

---

## 📽️ Diapositive 10 : Interfaces Spécifiques et UX
**Intervenant :** P4
**Contenu Visuel :**
- Collage de screenshots : Dashboard Candidat vs Dashboard Recruteur.
- Thème couleur : Moderne, professionnel (style médical/épuré).
- Texte : "React / TailwindCSS / Lucide-React".
**Script de P4 :**
> "Côté utilisateur, nous avons misé sur la clarté. Chaque rôle a son propre univers. Le candidat voit sa progression en temps réel, tandis que le recruteur dispose d'outils d'évaluation puissants. Nous avons utilisé TailwindCSS pour garantir une interface responsive, rapide et élégante, tout en respectant une hiérarchie visuelle intuitive."

---

## 📽️ Diapositive 11 : Cycle de Vie et Tests
**Intervenant :** P4
**Contenu Visuel :**
- Schéma : Job Creation -> Approval -> Application -> Review -> Selection.
- Indicateurs de performance : Reponse API < 500ms / Analyse IA < 5s.
- Texte : "Tests unitaires et d'intégration".
**Script de P4 :**
> "Une application moderne doit être fiable. Nous avons testé chaque flux critique, de la création du poste à la prise de décision. Nos tests nous ont permis d'atteindre des temps de réponse extrêmement bas, garantissant que même avec des centaines de CV, l'expérience reste fluide pour tous les intervenants."

---

## 📽️ Diapositive 12 : Planification Agile (Scrum)
**Intervenant :** P1
**Contenu Visuel :**
- Chronologie des 6 Sprints (S1 à S6).
- Slogan : "12 semaines de développement intensif".
- Livrables clés à chaque étape.
**Script de P1 :**
> "Pour mener à bien ce projet de 3 mois, nous avons adopté la méthode Scrum. 6 Sprints de 2 semaines, chacun avec ses objectifs propres. Cela nous a permis d'être agiles, de corriger le tir rapidement et de livrer un produit fini et testé dans les temps."

---

## 📽️ Diapositive 13 : Perspectives d'Évolutions
**Intervenant :** P4
**Contenu Visuel :**
- Bullet points Futuristes :
    - Intégration LinkedIn API.
    - Modèles LLM (GPT-4/BERT) pour l'analyse.
    - Tableaux de bord analytiques avancés.
    - Architecture Microservices.
**Script de P4 :**
> "L'ATS que nous présentons aujourd'hui est une base solide, mais demain nous irons plus loin. L'intégration directe avec LinkedIn et l'utilisation de modèles de langage plus avancés comme GPT-4 permettront de comprendre encore mieux le parcours des candidats. Notre vision est d'évoluer vers une architecture microservices pour supporter une charge illimitée."

---

## 📽️ Diapositive 14 : Conclusion et Questions
**Intervenant :** Tous
**Contenu Visuel :**
- "Merci de votre attention !"
- Logo RH Tracking System.
- Liens GitHub / Portfolio.
- Espace pour Questions/Réponses.
**Script de P1 :**
> "En conclusion, ce projet représente une solution complète, de la base de données relationnelle à l'IA avancée. Il répond concrètement aux défis actuels du recrutement. Nous vous remercions pour votre attention et nous sommes maintenant prêts à répondre à vos questions."
