/* sweetScroll load, particles.js, navbar & FR/EN i18n */
document.addEventListener("DOMContentLoaded", function () {
  if (typeof SweetScroll === "function") {
    new SweetScroll({
      offset: -64
    });
  }

  if (document.getElementById("particles-js") && typeof particlesJS === "function") {
  particlesJS('particles-js', {
    "particles": {
      "number": {
        "value": 30,
        "density": {
          "enable": true,
          "value_area": 800
        }
      },
      "color": {
        "value": "#ffffff"
      },
      "shape": {
        "type": "polygon",
        "stroke": {
          "width": 0,
          "color": "#000000"
        },
        "polygon": {
          "nb_sides": 5
        },
        "image": {
          "src": "img/github.svg",
          "width": 100,
          "height": 100
        }
      },
      "opacity": {
        "value": 0.5,
        "random": false,
        "anim": {
          "enable": false,
          "speed": 1,
          "opacity_min": 0.1,
          "sync": false
        }
      },
      "size": {
        "value": 3,
        "random": true,
        "anim": {
          "enable": false,
          "speed": 19.18081918081918,
          "size_min": 0.1,
          "sync": false
        }
      },
      "line_linked": {
        "enable": true,
        "distance": 150,
        "color": "#ffffff",
        "opacity": 0.4,
        "width": 1
      },
      "move": {
        "enable": true,
        "speed": 4,
        "direction": "none",
        "random": true,
        "straight": false,
        "out_mode": "out",
        "bounce": false,
        "attract": {
          "enable": false,
          "rotateX": 600,
          "rotateY": 1200
        }
      },
      nb: 80
    },
    "interactivity": {
      "detect_on": "canvas",
      "events": {
        "onhover": {
          "enable": false,
          "mode": "grab"
        },
        "onclick": {
          "enable": true,
          "mode": "push"
        },
        "resize": true
      },
      "modes": {
        "grab": {
          "distance": 400,
          "line_linked": {
            "opacity": 1
          }
        },
        "bubble": {
          "distance": 400,
          "size": 40,
          "duration": 2,
          "opacity": 8,
          "speed": 3
        },
        "repulse": {
          "distance": 200,
          "duration": 0.4
        },
        "push": {
          "particles_nb": 4
        },
        "remove": {
          "particles_nb": 2
        }
      }
    },
    "retina_detect": true
  });
  }

  var translations = {
    fr: {
      "page.title": "Minh-Son CONG | Portfolio",
      "nav.about": "À propos",
      "nav.parcours": "Parcours",
      "nav.skills": "Compétences",
      "nav.projects": "Projets",
      "nav.interests": "Centres d'intérêt",
      "nav.contact": "Contact",
      "hero.subtitle": "Développeur - Étudiant en BUT Informatique - Parcours DACS",
      "hero.cv": "Mon CV",
      "hero.contact": "Me contacter",
      "about.title": "À propos",
      "about.description": "Étudiant en deuxième année de BUT Informatique à l’IUT de Lille, spécialisé dans le déploiement d’applications communicantes et sécurisées. Je possède des compétences en administration de systèmes Linux, gestion de bases de données, utilisation de Git et Docker, ainsi qu’en conception et développement d’applications, notamment en Java. Passionné par le DevOps, l’administration systèmes et les réseaux, je recherche un stage de 8 à 10 semaines à partir du 5 avril 2027.",
      "parcours.title": "Parcours",
      "parcours.subtitle": "Mon parcours scolaire et universitaire jusqu'au BUT Informatique parcours DACS.",
      "parcours.s3.badge": "Actuellement · 2ème année",
      "parcours.s3.title": "IUT de Lille — Parcours DACS",
      "parcours.s3.desc": "Spécialisation en Déploiement d'Applications Communicantes et Sécurisées : administration systèmes Linux, réseaux, conteneurisation Docker, bases de données et développement Java.",
      "parcours.s2.badge": "BUT Informatique · 1ère année",
      "parcours.s2.title": "IUT de Lille — 1ère année",
      "parcours.s2.desc": "Acquisition des fondamentaux de l'informatique : algorithmique, programmation orientée objet en Java, bases de données relationnelles, développement web et systèmes Linux.",
      "parcours.s1.badge": "Lycée · Spécialité Français",
      "parcours.s1.title": "Lycée d'élite Chu Van An — Classe spécialisée de français",
      "parcours.s1.desc": "Formation secondaire exigeante en classe spécialisée de français, développant une solide maîtrise de la langue française, une grande rigueur académique et un esprit analytique.",
      "skills.title": "Compétences",
      "skills.subtitle": "Savoir-faire techniques et qualités relationnelles développés au fil de ma formation et de mes projets.",
      "skills.tech.title": "Compétences techniques",
      "skills.cat.network": "Réseaux",
      "skills.cat.sys": "Systèmes / Virtualisation",
      "skills.cat.front": "Front-end",
      "skills.cat.back": "Back-end",
      "skills.cat.db": "Bases de données",
      "skills.cat.tools": "Outils",
      "skills.cat.ops": "Ops",
      "skills.soft.title": "Compétences relationnelles",
      "skills.soft.s1.title": "Gestion du temps",
      "skills.soft.s1.desc": "Organisation efficace des priorités et respect des délais sur les projets académiques et personnels.",
      "skills.soft.s2.title": "Travail en équipe",
      "skills.soft.s2.desc": "Collaboration efficace sur des projets de groupe (SAÉ), partage des tâches et entraide technique.",
      "skills.soft.s3.title": "Adaptabilité",
      "skills.soft.s3.desc": "Capacité à s'intégrer rapidement à de nouveaux environnements, outils et méthodes de travail.",
      "skills.soft.s4.title": "Responsabilité",
      "skills.soft.s4.desc": "Engagement sérieux dans les missions confiées, fiabilité et souci de la qualité des livrables.",
      "skills.soft.s5.title": "Autonomie",
      "skills.soft.s5.desc": "Prise d'initiative, résolution indépendante des problèmes et apprentissage continu en informatique.",
      "languages.title": "Langues",
      "languages.en.name": "Anglais",
      "languages.en.level": "Intermédiaire - B2",
      "languages.fr.name": "Français",
      "languages.fr.level": "Intermédiaire - B2",
      "languages.vi.name": "Vietnamien",
      "languages.vi.level": "Courant",
      "projects.title": "Projets",
      "projects.p1.title": "Exploration algorithmique",
      "projects.p1.stack": "SceneBuilder · Java · JavaFX · UML · Figma",
      "projects.p1.desc": "Développement d'une application Java utilisant la POO modélisant un graphe multicritère représentant 5 villes, avec prise en compte du coût, du temps de trajet et des émissions de CO₂.",
      "projects.p2.title": "Introduction aux bases de données",
      "projects.p2.stack": "Merise (MLD, MCD) · SQL · PostgreSQL · Excel · PowerAMC · Access",
      "projects.p2.desc": "Conception d'un système de base de données pour un service d'aide à domicile (MCD/MLD, Access) et exploitation en SQL/PostgreSQL des données Parcoursup à partir de fichiers CSV.",
      "projects.p3.title": "Installation d'une machine virtuelle",
      "projects.p3.stack": "Git · Forgejo · Markdown · Linux",
      "projects.p3.desc": "Création et configuration de machines virtuelles, gestion des utilisateurs et paquets, approfondissement de Git et installation d'un serveur Forgejo.",
      "projects.view": "Voir le projet",
      "projects.cta": "Voir sur GitHub",
      "sae22.tag": "Projet académique · BUT Informatique",
      "sae22.title": "SAÉ 2.2 : Exploration algorithmique",
      "sae22.subtitle": "Assistant personnel de voyage multimodal — IHM, POO et modélisation par graphes.",
      "sae22.back": "Retour aux projets",
      "sae22.desc.title": "Description",
      "sae22.desc.body": "Ce projet consiste à créer un assistant personnel de voyage, logiciel de calculer, visualiser et comparer des itinéraires pour un utilisateur donné. Il est divisé en 3 parties : IHM, POO et Graphe. Au début, nous devons modéliser un réseau qui est composé de 5 villes et les arêtes (connexions) entre eux avec les 3 critères correspondant aux préférences de l’utilisateur : CO2, Prix, Temps en créant un graphe. Cela étant, nous avons créé un fichier csv qui comprend les poids du graphe pour implémenter et lancer l’algorithme KPCC. Nous avons développé ce logiciel en mettant les correspondances entre les villes pour créer un modèle multimodalités. Enfin, nous devons concevoir une interface basse fidélité en utilisant le logiciel Figma dans de but de montrer à quoi devrait ressembler l’interface finale. Cette interface finale va être conçue par le logiciel SceneBuilder pour implémenter dans le code à la fin.",
      "sae22.tech.title": "Technologies",
      "sae22.soft.title": "Savoir-être requis",
      "sae22.soft.item1": "Travail en équipe",
      "sae22.soft.item2": "L’esprit critique",
      "sae22.soft.item3": "Diviser les tâches en fonction du point fort de chaque membre dans le groupe",
      "sae22.hard.title": "Savoir-faire complémentaire",
      "sae22.hard.item1": "Concevoir un graphe",
      "sae22.hard.item2": "Concevoir un UML",
      "sae22.gallery.title": "Aperçus du projet",
      "sae22.gallery.c1": "Modélisation du graphe multimodal (5 villes · Train, Bus, Avion)",
      "sae22.gallery.c2": "Exécution Java & résultats de l'algorithme KPCC (JGraphT)",
      "sae22.gallery.c3": "Maquette basse fidélité réalisée sous Figma",
      "sae22.gallery.c4": "Interface JavaFX conçue avec SceneBuilder",
      "saebdd.title": "SAÉ 1.04 et 2.04 : Introduction aux bases de données",
      "saebdd.subtitle": "Modélisation Merise (MCD/MLD), SQL, PostgreSQL et exploitation de données réelles.",
      "saebdd.desc.body": "Au début, mon groupe a fait un système de base de données pour la gestion d’un service d’aide à domicile. L’objectif est de relier les clients, les prestataires et les services afin de faciliter la planification, la facturation et le suivi de la qualité et aider les utilisateurs à accéder plus rapidement à de grandes données. Après, quand j’ai beaucoup avancé dans le langage SQL, j’ai exploité une base de données sur le taux d’application et admission des candidats de Parcoursup. J’ai analysé les fichiers csv, les ai importés dans notre base de données et fait les requêtes et les vues pour mieux accéder aux informations nécessaires. J’ai ventilé aussi ce que j’ai importé pour avoir les tables nécessaires afin de mieux gérer les informations.",
      "saebdd.tech.title": "Techniques",
      "saebdd.soft.item1": "Travail en équipe",
      "saebdd.soft.item2": "Rigueur et sens de l’organisation",
      "saebdd.soft.item3": "Organiser le temps pour respecter le délai",
      "saebdd.hard.title": "Savoir-faire autres qu’informatique",
      "saebdd.hard.item1": "Réaliser un compte-rendu d’analyse",
      "saebdd.hard.item2": "Savoir utiliser l’outil « Notion » comme un dossier partagé",
      "saebdd.hard.item3": "Répartir les tâches selon les points forts de chacun",
      "saebdd.gallery.c1": "Le MCD — Gestion d'un service d'aide à domicile",
      "saebdd.gallery.c2": "Le MLD sous Microsoft Access",
      "saebdd.gallery.c3": "Modélisation PowerAMC — Données Parcoursup",
      "saevm.title": "SAÉ 1.03 + SAÉ 2.03 : Installation d'une machine virtuelle",
      "saevm.subtitle": "Création, configuration et administration de machines virtuelles, Git avancé et serveur Forgejo.",
      "saevm.desc.body": "Au début, j’ai appris comment créer et configurer une machine virtuelle. Après, dans la machine que j’ai déjà créée, j’ai appris à gérer l’ensemble des utilisateurs (créer un nouvel utilisateur, leur donner les droits, les ajouter aux groupes, les supprimer, …), gérer les paquets (installer les logiciels et les extensions via les paquetages) et créer les partitions pour une machine. Par la suite, j’ai approfondi mes compétences et connaissances en Git ainsi que la configuration du protocole réseau pour Git (les ports, les protocoles supportés par Git, …), et j’ai découvert aussi les interfaces graphiques par défaut pour Git. À la fin, j’ai installé un logiciel nommé Forgejo qui me permet de créer, contrôler et configurer un serveur Git pour un usage interne ou externe. De plus, pour travailler de manière interne, il faut contrôler aussi le port vers le site et le rapport entre la machine principale et la machine virtuelle.",
      "saevm.tech.title": "Techniques",
      "saevm.soft.item1": "L’esprit critique",
      "saevm.soft.item2": "Travail en équipe",
      "saevm.soft.item3": "Répartition des tâches selon le point fort de chaque membre",
      "saevm.hard.title": "Savoir-faire autres qu’informatique",
      "saevm.hard.item1": "Savoir comment organiser la structure de rapport d’un projet",
      "saevm.hard.item2": "Présenter un sujet technique en anglais",
      "saevm.gallery.c1": "Configuration de la machine virtuelle sous VirtualBox",
      "saevm.gallery.c2": "Tableau de bord du serveur Forgejo",
      "interests.title": "Centres d'intérêt",
      "interests.subtitle": "Ce qui nourrit ma curiosité et mon énergie au quotidien en dehors des cours et des projets.",
      "interests.football.badge": "Sport collectif",
      "interests.football.title": "Football",
      "interests.football.desc": "Pratique régulière du football en équipe : esprit collectif, communication sur le terrain, endurance et dépassement de soi.",
      "interests.volunteer.badge": "Engagement",
      "interests.volunteer.title": "Activités bénévoles",
      "interests.volunteer.desc": "Participation à des actions solidaires et associatives (comme l'événement caritatif « Tết Sum Vầy » auprès d'élèves) : partage, entraide et sens des responsabilités.",
      "interests.i1.title": "Cybersécurité & Veille",
      "interests.i1.desc": "Suivi de l'actualité sécurité, challenges techniques (CTF) et bonnes pratiques de protection des systèmes.",
      "interests.i2.title": "Open Source & Homelab",
      "interests.i2.desc": "Expérimentation de services auto-hébergés, administration Linux et découverte d'outils open source.",
      "interests.i3.title": "Musique & Tech",
      "interests.i3.desc": "Écoute musicale et exploration continue de nouvelles technologies matérielles et logicielles.",
      "contact.title": "Contact",
      "contact.subtitle": "Vous souhaitez échanger à propos d'un projet, d'une alternance ou d'un stage ? N'hésitez pas à me contacter.",
      "contact.tel.label": "Téléphone",
      "contact.mail.label": "Adresse e-mail",
      "contact.univ_mail.label": "Email universitaire",
      "contact.github.label": "GitHub",
      "contact.git.label": "Git (GitLab Univ. Lille)",
      "contact.linkedin.label": "LinkedIn",
      "contact.address.label": "Localisation",
      "contact.social.title": "Retrouvez-moi également sur",
      "contact.form.name": "Nom complet",
      "contact.form.name_ph": "Votre nom",
      "contact.form.email": "Votre adresse e-mail",
      "contact.form.email_ph": "vous@exemple.com",
      "contact.form.subject": "Objet",
      "contact.form.subject_ph": "Objet de votre message",
      "contact.form.message": "Message",
      "contact.form.message_ph": "Écrivez votre message ici...",
      "contact.form.submit": "Envoyer le message",
      "contact.form.note": "Vos informations seront utilisées uniquement pour répondre à votre message.",
      "contact.form.sent": "Ouverture de votre client de messagerie...",
      "cv.title": "Mon CV",
      "cv.subtitle": "Consultez mon curriculum vitae en ligne ou téléchargez-le directement au format PDF.",
      "cv.view": "Consulter mon CV",
      "cv.download": "Télécharger mon CV",
      "cv.back": "Retour au portfolio",
      "footer.built": "Propulsé par Jekyll · Thème",
      "footer.nav.title": "Navigation",
      "footer.nav.home": "Accueil",
      "footer.contact.title": "Restons en contact",
      "footer.contact.cta": "Envoyer un message",
      "footer.rights": "Tous droits réservés.",
      "footer.back_top": "Retour en haut"
    },
    en: {
      "page.title": "Minh-Son CONG | Portfolio",
      "nav.about": "About",
      "nav.parcours": "Background",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.interests": "Interests",
      "nav.contact": "Contact",
      "hero.subtitle": "Developer - Computer Science Student (BUT Informatique - DACS Track)",
      "hero.cv": "My Resume",
      "hero.contact": "Contact Me",
      "about.title": "About Me",
      "about.description": "Second-year Computer Science student (BUT Informatique) at IUT de Lille, specializing in the deployment of communicating and secure applications (DACS). I have skills in Linux systems administration, database management, Git and Docker, as well as application design and development, particularly in Java. Passionate about DevOps, systems administration, and networking, I am looking for an 8 to 10-week internship starting April 5, 2027.",
      "parcours.title": "Academic Background",
      "parcours.subtitle": "My academic path from high school to the BUT Informatique DACS track.",
      "parcours.s3.badge": "Current · 2nd Year",
      "parcours.s3.title": "IUT de Lille — DACS Track",
      "parcours.s3.desc": "Specializing in Deployment of Communicating and Secure Applications: Linux systems administration, networking, Docker containerization, databases, and Java development.",
      "parcours.s2.badge": "BUT Informatique · 1st Year",
      "parcours.s2.title": "IUT de Lille — 1st Year",
      "parcours.s2.desc": "Core computer science foundations: algorithms, object-oriented programming in Java, relational databases, web development, and Linux systems.",
      "parcours.s1.badge": "High School · French Major",
      "parcours.s1.title": "Chu Van An High School for the Gifted — French Specialized Class",
      "parcours.s1.desc": "Rigorous secondary education in the French specialized class, developing strong French proficiency, academic discipline, and analytical thinking.",
      "skills.title": "Skills",
      "skills.subtitle": "Technical expertise and interpersonal skills developed through coursework and projects.",
      "skills.tech.title": "Technical Skills",
      "skills.cat.network": "Networks",
      "skills.cat.sys": "Systems / Virtualization",
      "skills.cat.front": "Front-end",
      "skills.cat.back": "Back-end",
      "skills.cat.db": "Databases",
      "skills.cat.tools": "Tools",
      "skills.cat.ops": "Ops",
      "skills.soft.title": "Interpersonal Skills",
      "skills.soft.s1.title": "Time Management",
      "skills.soft.s1.desc": "Effective prioritization and meeting deadlines across academic and personal projects.",
      "skills.soft.s2.title": "Teamwork",
      "skills.soft.s2.desc": "Effective collaboration on group projects (SAÉ), task coordination, and peer technical support.",
      "skills.soft.s3.title": "Adaptability",
      "skills.soft.s3.desc": "Ability to quickly adjust to new environments, tools, and working methods.",
      "skills.soft.s4.title": "Responsibility",
      "skills.soft.s4.desc": "Strong commitment to assigned tasks, reliability, and attention to deliverable quality.",
      "skills.soft.s5.title": "Autonomy",
      "skills.soft.s5.desc": "Taking initiative, solving problems independently, and continuously learning new technologies.",
      "languages.title": "Languages",
      "languages.en.name": "English",
      "languages.en.level": "Intermediate - B2",
      "languages.fr.name": "French",
      "languages.fr.level": "Intermediate - B2",
      "languages.vi.name": "Vietnamese",
      "languages.vi.level": "Fluent",
      "projects.title": "Projects",
      "projects.p1.title": "Algorithmic Exploration",
      "projects.p1.stack": "SceneBuilder · Java · JavaFX · UML · Figma",
      "projects.p1.desc": "Development of an object-oriented Java application modeling a multi-criteria graph representing 5 cities, taking into account cost, travel time, and CO₂ emissions.",
      "projects.p2.title": "Introduction to Databases",
      "projects.p2.stack": "Merise (MLD, MCD) · SQL · PostgreSQL · Excel · PowerAMC · Access",
      "projects.p2.desc": "Design of a database system for a home-care service (MCD/MLD, Access) and SQL/PostgreSQL exploitation of Parcoursup admission datasets from CSV files.",
      "projects.p3.title": "Virtual Machine Installation",
      "projects.p3.stack": "Git · Forgejo · Markdown · Linux",
      "projects.p3.desc": "Creation and configuration of virtual machines, user and package management, advanced Git networking, and Forgejo server setup.",
      "projects.view": "View project",
      "projects.cta": "View on GitHub",
      "sae22.tag": "Academic Project · BUT Informatique",
      "sae22.title": "SAÉ 2.2 : Algorithmic Exploration",
      "sae22.subtitle": "Personal multimodal travel assistant — UI, OOP, and graph modeling.",
      "sae22.back": "Back to projects",
      "sae22.desc.title": "Description",
      "sae22.desc.body": "This project consists of building a personal travel assistant software to compute, visualize, and compare routes for a given user. It is split into 3 parts: UI, OOP, and Graph modeling. First, we modeled a network of 5 cities and the edges (connections) between them using 3 user preference criteria—CO2, Price, and Time—by building a graph. We created a CSV file containing the graph weights to implement and run the KPCC algorithm, adding city transfers to build a multimodal model. Finally, we designed a low-fidelity prototype in Figma to establish the target UI layout, then built the final JavaFX interface using SceneBuilder for integration in the application.",
      "sae22.tech.title": "Technologies",
      "sae22.soft.title": "Soft Skills Required",
      "sae22.soft.item1": "Teamwork",
      "sae22.soft.item2": "Critical thinking",
      "sae22.soft.item3": "Splitting tasks according to each team member's strengths",
      "sae22.hard.title": "Additional Hard Skills",
      "sae22.hard.item1": "Designing a graph",
      "sae22.hard.item2": "Designing UML diagrams",
      "sae22.gallery.title": "Project Previews",
      "sae22.gallery.c1": "Multimodal graph modeling (5 cities · Train, Bus, Plane)",
      "sae22.gallery.c2": "Java console execution & KPCC algorithm output (JGraphT)",
      "sae22.gallery.c3": "Low-fidelity wireframe designed in Figma",
      "sae22.gallery.c4": "Final JavaFX interface built with SceneBuilder",
      "saebdd.title": "SAÉ 1.04 & 2.04 : Introduction to Databases",
      "saebdd.subtitle": "Merise modeling (MCD/MLD), SQL, PostgreSQL, and real-world data analysis.",
      "saebdd.desc.body": "Initially, my team designed a database system to manage a home-care service, linking clients, providers, and services to streamline scheduling, billing, quality tracking, and fast access to large datasets. Later, as my SQL skills progressed, I worked on a Parcoursup database covering candidate applications and admission rates: analyzing CSV files, importing and normalizing them into structured tables, and writing SQL queries and views for efficient information retrieval.",
      "saebdd.tech.title": "Technical Skills",
      "saebdd.soft.item1": "Teamwork",
      "saebdd.soft.item2": "Rigor and organizational skills",
      "saebdd.soft.item3": "Time management to meet deadlines",
      "saebdd.hard.title": "Non-Technical Skills",
      "saebdd.hard.item1": "Writing analytical summary reports",
      "saebdd.hard.item2": "Using Notion as a shared project workspace",
      "saebdd.hard.item3": "Assigning tasks based on each member's strengths",
      "saebdd.gallery.c1": "Conceptual Data Model (MCD) — Home-care service",
      "saebdd.gallery.c2": "Logical Data Model (MLD) in Microsoft Access",
      "saebdd.gallery.c3": "PowerAMC modeling — Parcoursup dataset",
      "saevm.title": "SAÉ 1.03 + SAÉ 2.03 : Virtual Machine Installation",
      "saevm.subtitle": "Virtual machine creation and administration, advanced Git networking, and Forgejo server setup.",
      "saevm.desc.body": "Initially, I learned how to create and configure a virtual machine. Then, inside the VM I built, I practiced managing users (creating new accounts, assigning permissions, adding users to groups, deleting accounts, etc.), managing packages (installing software and extensions via package managers), and creating disk partitions. Later on, I deepened my Git skills and network protocol configuration (supported ports and protocols, default Git GUIs). Finally, I installed and configured Forgejo to host and manage an internal or external Git server, including port forwarding and networking between the host machine and the virtual machine for internal access.",
      "saevm.tech.title": "Technical Skills",
      "saevm.soft.item1": "Critical thinking",
      "saevm.soft.item2": "Teamwork",
      "saevm.soft.item3": "Assigning tasks based on each member's strengths",
      "saevm.hard.title": "Non-Technical Skills",
      "saevm.hard.item1": "Structuring a formal project report",
      "saevm.hard.item2": "Presenting a technical topic in English",
      "saevm.gallery.c1": "VirtualBox VM configuration & setup",
      "saevm.gallery.c2": "Forgejo Git server dashboard",
      "interests.title": "Interests",
      "interests.subtitle": "What keeps me curious, active, and motivated outside of classes and coursework.",
      "interests.football.badge": "Team Sport",
      "interests.football.title": "Football",
      "interests.football.desc": "Regular team football player: strong team spirit, on-field communication, endurance, and pushing personal limits.",
      "interests.volunteer.badge": "Community",
      "interests.volunteer.title": "Volunteering",
      "interests.volunteer.desc": "Participating in community and charity initiatives (such as the \"Tết Sum Vầy\" outreach event for students): sharing, solidarity, and a strong sense of responsibility.",
      "interests.i1.title": "Cybersecurity & Tech Watch",
      "interests.i1.desc": "Following security news, solving technical challenges (CTF), and learning system hardening best practices.",
      "interests.i2.title": "Open Source & Homelab",
      "interests.i2.desc": "Experimenting with self-hosted services, Linux administration, and open-source tooling.",
      "interests.i3.title": "Music & Tech",
      "interests.i3.desc": "Listening to music and continuously exploring new hardware and software technologies.",
      "contact.title": "Contact",
      "contact.subtitle": "Interested in discussing a project, work-study opportunity, or internship? Feel free to reach out.",
      "contact.tel.label": "Phone",
      "contact.mail.label": "Email address",
      "contact.univ_mail.label": "University Email",
      "contact.github.label": "GitHub",
      "contact.git.label": "Git (Univ. Lille GitLab)",
      "contact.linkedin.label": "LinkedIn",
      "contact.address.label": "Location",
      "contact.social.title": "Find me also on",
      "contact.form.name": "Full name",
      "contact.form.name_ph": "Your name",
      "contact.form.email": "Your email address",
      "contact.form.email_ph": "you@example.com",
      "contact.form.subject": "Subject",
      "contact.form.subject_ph": "Subject of your message",
      "contact.form.message": "Message",
      "contact.form.message_ph": "Write your message here...",
      "contact.form.submit": "Send message",
      "contact.form.note": "Your information will only be used to reply to your message.",
      "contact.form.sent": "Opening your email client...",
      "cv.title": "My Resume",
      "cv.subtitle": "View my resume online or download it directly as a PDF.",
      "cv.view": "View my Resume",
      "cv.download": "Download my Resume",
      "cv.back": "Back to portfolio",
      "footer.built": "Built with Jekyll · Theme",
      "footer.nav.title": "Navigation",
      "footer.nav.home": "Home",
      "footer.contact.title": "Stay in touch",
      "footer.contact.cta": "Send a message",
      "footer.rights": "All rights reserved.",
      "footer.back_top": "Back to top"
    }
  };

  var langButtons = document.querySelectorAll(".lang-btn");
  var i18nElements = document.querySelectorAll("[data-i18n]");
  var i18nPlaceholders = document.querySelectorAll("[data-i18n-placeholder]");

  function setLanguage(lang) {
    var dict = translations[lang] || translations.fr;
    document.documentElement.setAttribute("lang", lang);
    if (dict["page.title"]) {
      document.title = dict["page.title"];
    }

    for (var i = 0; i < i18nElements.length; i++) {
      var el = i18nElements[i];
      var key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    }

    for (var p = 0; p < i18nPlaceholders.length; p++) {
      var phEl = i18nPlaceholders[p];
      var phKey = phEl.getAttribute("data-i18n-placeholder");
      if (dict[phKey]) {
        phEl.setAttribute("placeholder", dict[phKey]);
      }
    }

    for (var j = 0; j < langButtons.length; j++) {
      var btn = langButtons[j];
      var isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    }

    try {
      localStorage.setItem("portfolio_lang", lang);
    } catch (e) {}
  }

  for (var k = 0; k < langButtons.length; k++) {
    langButtons[k].addEventListener("click", function () {
      setLanguage(this.getAttribute("data-lang"));
    });
  }

  var savedLang = "fr";
  try {
    var stored = localStorage.getItem("portfolio_lang");
    if (stored === "en" || stored === "fr") {
      savedLang = stored;
    }
  } catch (e) {}
  setLanguage(savedLang);

  // Mobile navbar toggle
  var navToggle = document.getElementById("navbar-toggle");
  var navMenu = document.getElementById("navbar-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      var icon = navToggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars", !isOpen);
        icon.classList.toggle("fa-times", isOpen);
      }
    });

    var navLinks = navMenu.querySelectorAll(".nav-link");
    for (var m = 0; m < navLinks.length; m++) {
      navLinks[m].addEventListener("click", function () {
        if (navMenu.classList.contains("is-open")) {
          navMenu.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
          var icon = navToggle.querySelector("i");
          if (icon) {
            icon.classList.add("fa-bars");
            icon.classList.remove("fa-times");
          }
        }
      });
    }
  }

  // Navbar scroll shadow
  var navbar = document.querySelector(".navbar");
  if (navbar) {
    window.addEventListener("scroll", function () {
      navbar.classList.toggle("scrolled", window.scrollY > 20);
    }, { passive: true });
  }

  // Contact form character counter & mailto submit
  var contactMsg = document.getElementById("contact-message");
  var contactCharCurrent = document.getElementById("contact-char-current");
  if (contactMsg && contactCharCurrent) {
    contactMsg.addEventListener("input", function () {
      contactCharCurrent.textContent = String(contactMsg.value.length);
    });
  }

  var contactForm = document.getElementById("contact-form");
  var contactStatus = document.getElementById("contact-form-status");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var targetEmail = contactForm.getAttribute("data-email") || "duson3614@gmail.com";
      var nameVal = (document.getElementById("contact-name").value || "").trim();
      var emailVal = (document.getElementById("contact-email").value || "").trim();
      var subjectVal = (document.getElementById("contact-subject").value || "").trim();
      var messageVal = (document.getElementById("contact-message").value || "").trim();

      var bodyText = "Nom: " + nameVal + "\nEmail: " + emailVal + "\n\n" + messageVal;
      var mailtoUrl = "mailto:" + encodeURIComponent(targetEmail) +
        "?subject=" + encodeURIComponent(subjectVal) +
        "&body=" + encodeURIComponent(bodyText);

      if (contactStatus) {
        var lang = document.documentElement.getAttribute("lang") || "fr";
        var dict = translations[lang] || translations.fr;
        contactStatus.textContent = dict["contact.form.sent"] || "";
      }
      window.location.href = mailtoUrl;
    });
  }

  // Smooth scroll back to top
  var backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    backToTop.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Subtle scroll reveal for sections
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var sections = document.querySelectorAll(".site-section");
    if (sections.length) {
      document.documentElement.classList.add("js-reveal");
      var observer = new IntersectionObserver(function (entries) {
        for (var idx = 0; idx < entries.length; idx++) {
          if (entries[idx].isIntersecting) {
            entries[idx].target.classList.add("is-visible");
            observer.unobserve(entries[idx].target);
          }
        }
      }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });

      for (var s = 0; s < sections.length; s++) {
        observer.observe(sections[s]);
      }
    }
  }
}, false);
