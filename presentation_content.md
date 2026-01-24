# Présentation de Groupe : Système de Suivi des Candidatures (ATS)

**Format :** Présentation pour 4 personnes
**Répartition des Rôles :**
1.  **Intervenant 1 : Chef de Projet & Analyste** (Context, Problématique, Besoins, Méthodologie)
2.  **Intervenant 2 : Architecte Full-Stack** (Architecture PERN, Modélisation, Sécurité)
3.  **Intervenant 3 : Expert IA & Automatisation** (Moteur de Matching, n8n, Extraction de données)
4.  **Intervenant 4 : Responsable Qualité & Vision** (Tests, Performance, Déploiement, Perspectives)

---

## 🟥 PARTIE 1 : CONTEXTE ET ANALYSE (Intervenant 1)

### Diapositive 1 : Titre et Introduction
**Contenu :**
- **Titre :** ATS Nouvelle Génération : L'Intelligence Artificielle au Service du Recrutement.
- **Sous-titre :** Une approche Full-Stack PERN pour transformer la gestion des RH.
- **Équipe :** [Noms des 4 membres].

### Diapositive 2 : Le Défi du Recrutement Moderne
**Contenu :**
- **Surcharge de données :** Réception massive de CV (souvent 250+ par offre).
- **Inefficacité :** 75% du temps des recruteurs est perdu à trier des profil inadaptés.
- **Besoins critiques :** Centralisation, Automatisation et Aide à la décision.

### Diapositive 3 : Problématique et Vision
**Contenu :**
- **Les 5 failles identifiées :** Gestion manuelle, score subjectif, notifications manquées, manque de traçabilité, silos de données.
- **Nos Objectifs :** Scoring 0-100%, workflows n8n, interfaces sur-mesure par rôle.

### Diapositive 4 : Méthodologie Agile et Planning
**Contenu :**
- **Approche :** 6 Sprints de 2 semaines (3 mois au total).
- **Phases clés :** Cadrage (S1-2), Développement Core (S3-4), Frontend & IA (S5), Finalisation & N8N (S6).

---

## 🟦 PARTIE 2 : ARCHITECTURE TECHNIQUE (Intervenant 2)

### Diapositive 5 : Architecture Système (Pile PERN)
**Contenu :**
- **Backend :** Node.js & Express (API RESTful résiliente).
- **Frontend :** React & Redux (Gestion d'état complexe et UI fluide).
- **Base de données :** PostgreSQL (Intégrité des données) avec Sequelize ORM.
- **Avantage :** Architecture modulaire facilitant l'évolution vers les microservices.

### Diapositive 6 : Modélisation et Sécurité
**Contenu :**
- **Modèles de données :** Relationnel pur pour lier Candidats, Offres, Entreprises et Feedbacks.
- **RBAC (Role-Based Access Control) :** Sécurisation des endpoints par rôle (JWT).
- **Sécurité :** Hashage BCrypt, validation des payloads, protection contre injections SQL.

---

## 🟩 PARTIE 3 : L'IA ET L'AUTOMATISATION (Intervenant 3)

### Diapositive 7 : Au Cœur de l'Innovation : Le Moteur IA
**Contenu :**
- **Extraction :** Parsing automatique des PDF pour identifier Compétences, Expérience et Éducation.
- **Matching Intelligent :** Algorithme calculant la compatibilité entre profil et fiche de poste.
- **Valeur Ajoutée :** Gain de temps de 60% sur le pré-filtrage initial.

### Diapositive 8 : Orchestration avec n8n
**Contenu :**
- **Workflow n8n :** Intégration low-code pour les processus métier.
- **Exemples concrets :**
    - Notification Slack/Email lors d'une nouvelle candidature.
    - Synchronisation automatique avec Google Sheets pour le reporting.
    - Workflow de validation des offres par le Coordinateur.

---

## 🟨 PARTIE 4 : QUALITÉ, RÉSULTATS ET FUTUR (Intervenant 4)

### Diapositive 9 : Cycle de Vie de la Candidature
**Contenu :**
- **Processus :** Soumission -> Analyse IA -> Feedback R1 -> Évaluation Recruteur R2 -> Décision finale.
- **Dashboard :** Visualisation en temps réel des statistiques de recrutement.

### Diapositive 10 : Exigences Non-Fonctionnelles & Performance
**Contenu :**
- **Réactivité :** API optimisées pour des temps de réponse < 500ms.
- **Précision IA :** Validation de l'algorithme de matching sur des jeux de données réels.
- **Expérience Utilisateur :** Design "Medical Theme" (si applicable) ou moderne, intuitif et responsive.

### Diapositive 11 : Perspectives d'Évolution
**Contenu :**
- **Multi-canal :** Intégration API LinkedIn.
- **Sémantique :** Passage aux modèles LLM (Large Language Models) pour l'IA.
- **Analytique Avancée :** Tableaux de bord prédictifs pour le turnover.

### Diapositive 12 : Conclusion
**Contenu :**
- **Réussite :** Un ATS complet, innovant et prêt à l'emploi.
- **Impact :** Modernisation radicale du processus RH.
- **Ouverture :** Remerciements et session de questions/réponses.
