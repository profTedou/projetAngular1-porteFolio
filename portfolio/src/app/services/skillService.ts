import {Injectable} from '@angular/core';
import {Experience} from './experience';
import {Interest} from './interest';
import {Project} from './project';
import {Reference} from './reference';
import {Testimonial} from './testimonial';
import {Diplome} from './diplome';
import {Certification} from './certification';

@Injectable({
  providedIn: 'root',
  }
)

export class SkillService{
  private skills:string[] = [
    "JavaScript", "TypeScript", "React", "Node.js", "Python", "PHP",
    "Laravel", "Vue.js", "Angular", "MongoDB", "MySQL", "PostgreSQL",
    "Docker", "AWS", "Git", "Figma", "Adobe XD"
  ];

  private experiences:Experience[] = [
    new Experience(
      "2022 - Présent",
      "Developpeur Full Stack Freelance",
      "Indépendant",
      "Développement d'applications web et mobiles pour divers clients. Spécialisé dans les technologies modernes comme React, Node.js et les solutions cloud."
    ),
    new Experience(
      "2021 - 2022",
      "Développeur Frontend",
  "TechStartup Yaoundé",
      "Développement d'interfaces utilisateur modernes et responsives. Collaboration avec l'équipe design pour l'implémentation de maquettes complexes."
    ),
    new Experience(
      "2020 - 2021",
      "Stagiaire Développeur",
      "Digital Solutions CM",
      "Apprentissage des meilleures pratiques de développement web. Participation au développement de plusieurs projets clients sous supervision."
    )
  ];

  private interests:Interest[] = [
    new Interest( `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                   viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
             <polyline points="16 18 22 12 16 6"></polyline>
             <polyline points="8 6 2 12 8 18"></polyline>
           </svg>`, "Technologies Émergentes", "Veille technologique constante" ),
    new Interest( `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                 viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
             <path d="M12 19a7 7 0 0 0 7-7 7 7 0 1 0-7 7z"></path>
             <circle cx="9" cy="10" r="1"></circle>
             <circle cx="15" cy="10" r="1"></circle>
             <circle cx="12" cy="13" r="1"></circle>
           </svg>`, "Design & UX", "Passion pour l'esthétique" ),
    new Interest( `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                 viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
             <path d="M8 21h8a4 4 0 0 0 0-8H8z"></path>
             <line x1="8" y1="3" x2="8" y2="6"></line>
             <line x1="12" y1="3" x2="12" y2="6"></line>
             <line x1="16" y1="3" x2="16" y2="6"></line>
           </svg>`, "Café & Code", "Productivité maximale" ),
    new Interest( `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                 viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
             <circle cx="12" cy="8" r="7"></circle>
             <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
           </svg>`, "Certification", "Apprentissage continu" )
  ];

  private projects: Project[] = [
    new Project(
      1,
      "E-Commerce Platform",
      "Développement Web",
      "Plateforme e-commerce complète avec panier, paiement en ligne et gestion des commandes. Interface moderne et responsive avec tableau de bord administrateur.",
      ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
      "Mars 2024 - Mai 2024",
      "Créer une solution e-commerce scalable et sécurisée pour les PME locales.",
      [
        "Augmentation des ventes de 40% pour le client",
        "Interface ultra-responsive sur tous appareils",
        "Intégration sécurisée des paiements mobiles"
      ],
      "https://github.com/fotedou-bill/ecommerce-platform",
      "https://ecommerce-demo.fotedou-bill.com",
      "/api/placeholder/600/400"
),
    new Project(
      2,
      "Application de Gestion Scolaire",
      "Application Web",
      "Solution complète pour la gestion des établissements scolaires : notes, emploi du temps, communication parents-école, et suivi des étudiants.",
      ["Vue.js", "Laravel", "MySQL", "Docker", "Bootstrap"],
      "Septembre 2023 - Février 2024",
      "Digitaliser la gestion administrative des écoles et améliorer la communication.",
      [
        "Réduction de 60% du temps de traitement administratif",
        "Interface multilingue (Français/Anglais)",
        "Module de notification temps réel"
      ],
      "https://github.com/fotedou-bill/school-management",
      "https://school-demo.fotedou-bill.com",
      "/api/placeholder/600/400"
),
    new Project(
      3,
      "Portfolio Designer Créatif",
      "Design Web",
      "Site portfolio avec animations avancées pour un designer graphique. Focus sur l'expérience utilisateur et la présentation des œuvres.",
      ["React", "Framer Motion", "GSAP", "Sanity CMS", "Vercel"],
      "Juin 2023 - Août 2023",
      "Créer une vitrine digitale unique mettant en valeur la créativité du designer.",
      [
        "Animations fluides et performances optimales",
        "Système de galerie interactive",
        "Optimisation SEO avancée"
      ],
      "https://github.com/fotedou-bill/creative-portfolio",
      "https://creative-portfolio.fotedou-bill.com",
      "/api/placeholder/600/400"
),
    new Project(
      4,
      "API de Gestion Financière",
      "Backend Development",
      "API REST robuste pour application de gestion financière personnelle avec authentification, budgets, et analyses de dépenses.",
      ["Node.js", "Express", "PostgreSQL", "JWT", "Docker"],
      "Janvier 2023 - Mars 2023",
      "Développer une API sécurisée et performante pour la gestion financière.",
      [
        "Architecture microservices scalable",
        "Sécurité renforcée avec JWT et encryption",
        "Documentation complète avec Swagger"
      ],
      "https://github.com/fotedou-bill/finance-api",
      '',
      "/api/placeholder/600/400"
),
    new Project(
      5,
      "Application Mobile de Fitness",
      "Développement Mobile",
      "Application mobile cross-platform pour suivi d'entraînements avec plans personnalisés, suivi de progression et communauté.",
      ["React Native", "Firebase", "Redux", "Expo", "Node.js"],
      "Octobre 2022 - Janvier 2023",
      "Créer une app motivante pour accompagner les utilisateurs dans leur parcours fitness.",
      [
        "Plus de 1000 téléchargements en 3 mois",
        "Système de gamification engageant",
        "Synchronisation multi-appareils"
      ],
      "https://github.com/fotedou-bill/fitness-app",
      "https://play.google.com/store/fitness-app",
      "/api/placeholder/600/400"
),
    new Project(
      6,
      "Stage - Système de Réservation",
      "Stage Professionnel",
      "Développement d'un système de réservation en ligne pour un hôtel pendant mon stage de fin d'études. Interface client et tableau de bord de gestion.",
      ["PHP", "MySQL", "JavaScript", "Bootstrap", "jQuery"],
      "Mai 2022 - Août 2022",
      "Automatiser le processus de réservation et optimiser la gestion hôtelière.",
      [
        "Réduction de 50% des erreurs de réservation",
        "Interface intuitive pour le personnel",
        "Intégration système de paiement local"
      ],
      "https://github.com/fotedou-bill/hotel-booking",
      '',
      "/api/placeholder/600/400"
)
  ];

  references:Reference[] = [
    new Reference(
      1,
      "Dr. Marie Kouam",
      "Directrice Technique",
      "TechInnovation Cameroun",
      "E-Commerce Platform",
      "Mars 2024 - Mai 2024",
      "Douala, Cameroun",
      "marie.kouam@techinnovation.cm",
      "+237 6XX XXX XXX",
      "https://techinnovation.cm",
      "Dr. Kouam a supervisé le développement de notre plateforme e-commerce. Sa rigueur technique et son expertise ont été déterminantes pour le succès du projet.",
      "Développement d'une plateforme e-commerce complète pour PME locales avec intégration de paiements mobiles.",
      ["React", "Node.js", "MongoDB", "Payment Integration"],
      "Bill a démontré une expertise technique remarquable et une capacité d'adaptation exceptionnelle. Son approche méthodique et sa créativité ont permis de livrer un produit dépassant nos attentes."
    ),
    new Reference(
      2,
      "Jean-Claude Mbarga",
      "Chef de Projet IT",
      "EduTech Solutions",
      "School Management System",
      "Septembre 2023 - Février 2024",
      "Yaoundé, Cameroun",
      "jc.mbarga@edutech.cm",
      "+237 6XX XXX XXX",
      "https://edutech-solutions.cm",
      "M. Mbarga a coordonné le projet de système de gestion scolaire. Sa vision stratégique et son leadership ont facilité la collaboration.",
      "Développement d'une solution complète de gestion scolaire avec modules étudiants, enseignants et administration.",
      ["Vue.js", "Laravel", "MySQL", "Multi-tenancy"],
      "La collaboration avec Bill a été exceptionnelle. Il a su comprendre nos besoins complexes et proposer des solutions innovantes. Son professionnalisme est remarquable."
    ),
    new Reference(
      3,
      "Sarah Nkomo",
      "Creative Director",
      "Design Studio Afrique",
      "Creative Portfolio Website",
      "Juin 2023 - Août 2023",
      "Yaoundé, Cameroun",
      "sarah@designstudio-afrique.com",
      "+237 6XX XXX XXX",
      "https://designstudio-afrique.com",
      "Sarah a dirigé la conception créative du portfolio. Sa vision artistique combinée aux compétences techniques de Bill ont créé une synergie parfaite.",
      "Création d'un portfolio interactif avec animations avancées pour mettre en valeur les œuvres créatives.",
      ["React", "Framer Motion", "GSAP", "Creative Development"],
      "Bill possède cette rare capacité à traduire une vision créative en code. Son attention aux détails et sa compréhension du design font de lui un développeur d'exception."
    ),
    new Reference(
      4,
      "Prof. Emmanuel Talla",
      "Professeur & Encadreur Académique",
      "Université de Yaoundé I",
      "Projet de Fin d'Études",
      "Janvier 2023 - Juillet 2023",
      "Yaoundé, Cameroun",
      "e.talla@univ-yde1.cm",
      "+237 6XX XXX XXX",
      "https://univ-yde1.cm",
      "Prof. Talla a encadré le projet de Master de Bill. Son expertise académique et son accompagnement ont été précieux.",
      "Recherche et développement d'une architecture microservices pour applications financières.",
      ["Microservices", "API Design", "Database Architecture", "Research"],
      "Bill a montré une capacité de recherche exceptionnelle et une rigueur scientifique remarquable. Ses compétences techniques et sa méthodologie en font un excellent professionnel."
    ),
    new Reference(
      5,
      "Amadou Diallo",
      "Startup Founder & CEO",
      "FitLife Cameroun",
      "Mobile Fitness Application",
      "Octobre 2022 - Janvier 2023",
      "Douala, Cameroun",
      "amadou@fitlife.cm",
      "+237 6XX XXX XXX",
      "https://fitlife.cm",
      "Amadou a fondé FitLife et fait confiance à Bill pour développer l'application mobile. Leur collaboration a abouti à un produit à succès.",
      "Développement d'une application mobile cross-platform pour suivi fitness avec gamification.",
      ["React Native", "Firebase", "Mobile UX", "Gamification"],
      "Travailler avec Bill a été une expérience formidable. Il comprend les enjeux business et sait proposer des solutions techniques adaptées. Je le recommande vivement."
    ),
    new Reference(
      6,
      "Mme. Florence Ateba",
      "Directrice Générale",
      "Hôtel Palm Beach",
      "Système de Réservation (Stage)",
      "Mai 2022 - Août 2022",
      "Kribi, Cameroun",
      "f.ateba@palmbeach-hotel.cm",
      "+237 6XX XXX XXX",
      "https://palmbeach-hotel.cm",
      "Mme Ateba a accueilli Bill pour son stage de fin d'études. Elle a supervisé le développement du système de réservation de l'hôtel.",
      "Stage de développement d'un système de réservation hôtelière avec interface client et gestion administrative.",
      ["PHP", "MySQL", "Hotel Management", "Customer Service"],
      "Bill a apporté une vraie valeur ajoutée à notre établissement. Son système de réservation a considérablement amélioré notre efficacité opérationnelle."
    )
  ];

  testimonials:Testimonial[] = [
    new Testimonial(
      1,
      "Marie Kouam",
      "Directrice Technique",
      "TechInnovation Cameroun",
      "E-Commerce Platform",
      "Mai 2024",
      5,
      "/api/placeholder/80/80",
      "Travailler avec Bill a été une expérience exceptionnelle. Son expertise technique et sa capacité à comprendre nos besoins complexes nous ont permis de livrer un produit qui dépasse toutes nos attentes. Sa rigueur et son professionnalisme sont remarquables.",
      ["Expertise technique", "Professionnalisme", "Qualité du livrable"]
    ),
    new Testimonial(
      2,
      "Jean-Claude Mbarga",
      "Chef de Projet IT",
      "EduTech Solutions",
      "School Management System",
      "Février 2024",
      5,
      "/api/placeholder/80/80",
      "Bill a transformé notre vision en une réalité fonctionnelle. Son approche méthodique et sa créativité dans la résolution de problèmes ont fait la différence. Je recommande vivement ses services pour tout projet de développement.",
      ["Approche méthodique", "Créativité", "Transformation de vision"]
    ),
    new Testimonial(
      3,
      "Sarah Nkomo",
      "Creative Director",
      "Design Studio Afrique",
      "Creative Portfolio Website",
      "Août 2023",
      5,
      "/api/placeholder/80/80",
      "Rare sont les développeurs qui comprennent aussi bien l'aspect créatif du design. Bill a su donner vie à nos maquettes les plus complexes avec une attention aux détails impressionnante. Un vrai plaisir de collaborer avec lui.",
      ["Compréhension créative", "Attention aux détails", "Collaboration fluide"]
    ),
    new Testimonial(
      4,
      "Amadou Diallo",
      "Startup Founder & CEO",
      "FitLife Cameroun",
      "Mobile Fitness App",
      "Janvier 2023",
      5,
      "/api/placeholder/80/80",
      "En tant que startup, nous avions besoin d'un développeur qui comprenne nos contraintes et nos ambitions. Bill a su nous accompagner avec bienveillance et nous livrer une application qui a dépassé nos objectifs de téléchargement.",
      ["Compréhension startup", "Accompagnement", "Dépassement d'objectifs"]
    ),
    new Testimonial(
      5,
      "Florence Ateba",
      "Directrice Générale",
      "Hôtel Palm Beach",
      "Booking System",
      "Août 2022",
      5,
      "/api/placeholder/80/80",
      "Le système de réservation développé par Bill a révolutionné notre gestion quotidienne. Plus d'erreurs, un gain de temps considérable et une interface intuitive. Nos équipes ont adopté l'outil immédiatement.",
      ["Révolution opérationnelle", "Gain de temps", "Interface intuitive"]
    ),
    new Testimonial(
      6,
      "Prof. Emmanuel Talla",
      "Professeur Encadreur",
      "Université de Yaoundé I",
      "Projet de Recherche",
      "Juillet 2023",
      5,
      "/api/placeholder/80/80",
      "Bill a démontré une capacité de recherche et d'innovation remarquable durant son cursus. Ses compétences techniques alliées à sa rigueur scientifique en font un professionnel d'exception. Je recommande sans hésitation.",
      ["Capacité de recherche", "Innovation", "Rigueur scientifique"]
    ),
    new Testimonial(
      7,
      "Patricia Essono",
      "Business Owner",
      "Boutique Mode Afrique",
      "E-commerce Website",
      "Mars 2024",
      5,
      "/api/placeholder/80/80",
      "Grâce à Bill, ma boutique est maintenant présente en ligne avec un site magnifique et fonctionnel. Mes ventes ont augmenté de 300% depuis le lancement. Son accompagnement post-livraison est également excellent.",
      ["Site magnifique", "Augmentation ventes 300%", "Accompagnement post-livraison"]
    ),
    new Testimonial(
      8,
      "David Nkeng",
      "Chef d'Entreprise",
      "Logistics Pro Cameroun",
      "Fleet Management System",
      "Décembre 2023",
      5,
      "/api/placeholder/80/80",
      "Le système de gestion de flotte que Bill a développé nous fait économiser des milliers d'euros par mois. La solution est robuste, évolutive et parfaitement adaptée à nos besoins spécifiques.",
      ["Économies substantielles", "Solution robuste", "Adaptation spécifique"]
    ),
    new Testimonial(
      9,
      "Dr. Claudine Mba",
      "Directrice Médicale",
      "Clinique Moderne Yaoundé",
      "Patient Management System",
      "Octobre 2023",
      5,
      "/api/placeholder/80/80",
      "La digitalisation de notre clinique par Bill a amélioré l'efficacité de nos équipes et la satisfaction de nos patients. Son approche sécurisée des données médicales nous rassure complètement.",
      ["Amélioration efficacité", "Satisfaction patients", "Sécurité données"]
    )
  ];

  private averageRating = this.testimonials.reduce((acc, testimonial) => acc + testimonial.rating, 0) / this.testimonials.length;
  private totalTestimonials = this.testimonials.length;


  private categories = ["Tous", "Développement Web", "Application Web", "Design Web", "Backend Development", "Développement Mobile", "Stage Professionnel"];

  diplomes = [
    new Diplome(
      1,
      "Master en Informatique",
      "Université de Yaoundé I",
      "Diplôme",
      "Juillet 2023",
      "Yaoundé, Cameroun",
      "Génie Logiciel et Systèmes d'Information",
      "Très Bien",
      "Formation approfondie en développement logiciel, architecture des systèmes, bases de données avancées et gestion de projets informatiques.",
      ["Conception logicielle", "Architecture système", "Gestion de projet", "Bases de données avancées"],
      "/api/placeholder/400/300"
    ),
    new Diplome(
      2,
      "Licence en Informatique",
      "Université de Yaoundé I",
      "Diplôme",
      "Juin 2021",
      "Yaoundé, Cameroun",
      "Informatique Générale",
      "Bien",
      "Formation fondamentale en informatique couvrant la programmation, les algorithmes, les structures de données et les systèmes d'exploitation.",
      ["Programmation", "Algorithmes", "Structures de données", "Systèmes d'exploitation"],
      "/api/placeholder/400/300"
    )
  ];

  private certifications = [
    new Certification(
      1,
      "AWS Certified Developer Associate",
      "Amazon Web Services",
      "Certification",
      "Mars 2024",
      "Mars 2027",
      "AWS-DEV-2024-001",
      "Certification validant les compétences en développement d'applications sur la plateforme AWS.",
      ["AWS Lambda", "DynamoDB", "S3", "API Gateway", "CloudFormation"],
      "https://aws.amazon.com/verification/AWS-DEV-2024-001",
      "/api/placeholder/400/300"
    ),
    new Certification(
      2,
      "React Developer Professional",
      "Meta (Facebook)",
      "Certification",
      "Janvier 2024",
      "Janvier 2026",
      "META-REACT-2024-002",
      "Certification avancée en développement React couvrant les hooks, le state management et les meilleures pratiques.",
      ["React Hooks", "Redux", "Context API", "Testing", "Performance"],
      "https://meta.com/certificates/META-REACT-2024-002",
      "/api/placeholder/400/300"
    ),
    new Certification(
      3,
      "Google UX Design Certificate",
      "Google",
      "Certification",
      "Octobre 2023",
      "Permanent",
      "GOOGLE-UX-2023-003",
      "Programme complet de design UX couvrant la recherche utilisateur, le prototypage et les tests d'utilisabilité.",
      ["User Research", "Wireframing", "Prototyping", "Figma", "Usability Testing"],
      "https://coursera.org/verify/GOOGLE-UX-2023-003",
      "/api/placeholder/400/300"
    ),
    new Certification(
      4,
      "MongoDB Certified Developer",
      "MongoDB University",
      "Certification",
      "Août 2023",
      "Août 2025",
      "MONGO-DEV-2023-004",
      "Certification validant l'expertise en développement avec MongoDB et les meilleures pratiques NoSQL.",
      ["MongoDB", "Aggregation Pipeline", "Indexing", "Sharding", "Replica Sets"],
      "https://university.mongodb.com/verify/MONGO-DEV-2023-004",
      "/api/placeholder/400/300"
    ),
    new Certification(
      5,
      "Docker Certified Associate",
      "Docker Inc.",
      "Certification",
      "Mai 2023",
      "Mai 2025",
      "DOCKER-DCA-2023-005",
      "Certification couvrant la containerisation, l'orchestration avec Docker Swarm et les meilleures pratiques DevOps.",
      ["Docker", "Docker Compose", "Docker Swarm", "Kubernetes", "CI/CD"],
      "https://docker.com/certificates/DOCKER-DCA-2023-005",
      "/api/placeholder/400/300"
    ),
    new Certification(
      6,
      "Scrum Master Certified",
      "Scrum Alliance",
      "Certification",
      "Février 2023",
      "Février 2025",
      "SCRUM-CSM-2023-006",
      "Certification en méthodologie Agile Scrum pour la gestion efficace des équipes de développement.",
      ["Scrum Framework", "Agile Methodologies", "Team Leadership", "Sprint Planning", "Retrospectives"],
      "https://scrumalliance.org/verify/SCRUM-CSM-2023-006",
      "/api/placeholder/400/300"
    )
  ];



  getExperiences(){
    return this.experiences;
  }

  getSkills(){
    return this.skills;
  }

  getInterests(){
    return this.interests;
  }

  getProjects(){
    return this.projects;
  }

  getCategories(){
    return this.categories;
  }
  getReferences(){
    return this.references;
  }

  getTestimonials(){
    return this.testimonials;
  }

  getAverageRating(){
    return this.averageRating;
  }

  getTotalTestimonials(){
    return this.totalTestimonials;
  }

  getDiplomes(){
    return this.diplomes;
  }

  getCertifications(){
    return this.certifications;
  }
}
