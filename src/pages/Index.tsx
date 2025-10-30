import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import heroImage from "@/assets/hero-image.jpg";
import {
  Users,
  User,
  Settings,
  AppWindow,
  ShoppingCart,
  TrendingUp,
  CheckCircle,
  Star,
  Globe,
  Headphones,
  Shield,
  Clock,
  ExternalLink,
  Calendar,
  Quote,
  Wallet,
  Pill,
  FileText
} from "lucide-react";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);

  const process = [
    {
      step: 1,
      title: "Consultation",
      description: "Analyse de vos besoins et définition du cahier des charges",
    },
    {
      step: 2,
      title: "Conception",
      description: "Création des maquettes et validation du design",
    },
    {
      step: 3,
      title: "Développement",
      description: "Réalisation technique et intégration des fonctionnalités",
    },
    {
      step: 4,
      title: "Tests & Livraison",
      description: "Vérifications complètes et mise en ligne",
    },
  ];

  const advantages = [
    {
      icon: CheckCircle,
      title: "Qualité garantie",
      description: "Design soigné et code optimisé pour une performance maximale",
    },
    {
      icon: Clock,
      title: "Délais respectés",
      description: "Livraison dans les temps grâce à notre méthode de travail éprouvée",
    },
    {
      icon: Shield,
      title: "Sécurité renforcée",
      description: "Protection contre les menaces et sauvegarde automatique",
    },
    {
      icon: Headphones,
      title: "Support continu",
      description: "Accompagnement personnalisé avant, pendant et après le projet",
    },
  ];

  const testimonials2 = [
    {
      name: "Kobenan essan",
      company: "Restaurant Le Gourmet",
      text: "Elyva-Tech a complètement transformé notre présence en ligne. Le site est magnifique et nos réservations ont explosé ! Travail professionnel et à l'écoute.",
      rating: 5,
      project: "Site vitrine avec réservation",
    },
    {
      name: "Tra-bi marc",
      company: "Boutique Mode Élégance",
      text: "Grâce au site e-commerce créé par Elyva-Tech, nos ventes en ligne représentent maintenant 60% de notre chiffre d'affaires. Interface intuitive et support excellent.",
      rating: 5,
      project: "Boutique en ligne",
    },
    {
      name: "Yao amani",
      company: "Cabinet Avocat & Associés",
      text: "Un travail remarquable ! Le site reflète parfaitement notre sérieux et notre expertise. Les délais ont été respectés et l'accompagnement était exceptionnel.",
      rating: 5,
      project: "Site corporate",
    },
  ];

  const services = [
    {
      icon: Globe,
      title: "Site Vitrine",
      description: "Présentez votre entreprise avec élégance",
      features: ["Design moderne", "Responsive", "SEO optimisé", "Contact intégré"],

    },
    {
      icon: ShoppingCart,
      title: "Boutique en ligne",
      description: "Vendez vos produits sur internet",
      features: ["Paiement sécurisé", "Gestion stocks", "Interface admin", "Support client"],

    },
    // {
    //   icon: User,
    //   title: "Portfolio",
    //   description: "Mettez en valeur vos créations",
    //   features: ["Galerie photos", "Présentation projets", "CV en ligne", "Contact professionnel"],
    //   price: "À partir de 50 000 FCFA",
    // },
    {
      icon: AppWindow,
      title: "Application",
      description: "Solution personnalisée selon vos besoins",
      features: [
        "Fonctionnalités spécifiques adaptées à votre activité",
        "Base de données performante et sécurisée",
        "Espace membre avec authentification",
        "Intégration d’API externes",
        "Interface moderne et responsive"],
    },
    {
      icon: Settings,
      title: "Plateforme sur mesure",
      description: "Solution personnalisée selon vos besoins",
      features: ["Fonctionnalités spécifiques", "Base de données", "Espace membre", "API intégrées"],

    },
  ];

  const projects = [
  {
    id: 1,
    title: "E.Budget",
    category: "Application de gestion budgétaire",
    image: "/image/ebudget.png",
    description:
      "Une application intuitive de gestion des budgets utilisant l'IA pour suivre vos revenus et dépenses en temps réel, fixer des objectifs d’épargne, et optimiser vos finances.",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript", "Firebase"],
    date: "2025",
    icon: Wallet,
    results: "Amélioration de 80% de la gestion financière des utilisateurs",
    link: "https://ebudget-beta.vercel.app/#a",
  },
  {
    id: 2,
    title: "Pharma Santé",
    category: "Gestion de pharmacie",
    image: "/image/pharmacie.jpg",
    description:
      "Un site de gestion de pharmacie avec suivi des stocks, gestion des ordonnances, et interface utilisateur intuitive pour les pharmaciens et clients.",
    technologies: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    date: "2025",
    icon: Pill,
    results: "Réduction de 60% du temps de gestion des stocks",
    link: "https://pharmacie2-0.vercel.app/",
  },
  {
    id: 3,
    title: "DigiActe",
    category: "Gestion administrative",
    image: "/image/digiActe.png",
    description:
      "Une plateforme pour la gestion des documents civils et administratifs, offrant numérisation, organisation, et accès sécurisé aux dossiers.",
    technologies: ["React", "Tailwind CSS", "TypeScript", "MongoDB"],
    date: "2025",
    icon: FileText,
    results: "Augmentation de 70% de l'efficacité administrative",
    link: "https://projet-pct-76a7.vercel.app/",
  },
];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Section Héros */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5"></div>
        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 mx-4 sm:mx-10 gap-12 items-center">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-foreground mb-6">
                Votre partenaire pour une
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {" "}
                  présence digitale réussie
                </span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-8 leading-relaxed">
                Nous créons des sites web et applications web/mobile sur mesure qui reflètent votre identité et propulsent votre
                activité vers de nouveaux sommets.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                  <Link to="/commander">Contactez-nous</Link>
                </Button>
                <Button variant="outline" size="lg">
                  <Link to="/#realisations">Voir nos réalisations</Link>
                </Button>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <img src={heroImage} alt="Agence création site web" className="rounded-2xl shadow-2xl" />
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
                <div className="text-2xl font-bold">500+</div>
                <div className="text-sm opacity-90">Sites créés</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section À propos */}
      <section className="relative py-16 lg:py-24 overflow-hidden bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-semibold mb-6">
                À propos de nous
              </div>
              <div className="space-y-4 text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
                <p>
                  <span className="font-bold">Elyva-Tech, </span> est une startup tech passionnée par l’innovation numérique.
                  Nous concevons des sites web modernes et des applications mobiles performantes qui aident les entreprises à grandir, à se démarquer et à se digitaliser efficacement.
                </p>
                <p>
                  Nous croyons que chaque projet est unique et mérite une approche personnalisée.
                  C’est pourquoi notre équipe prend le temps de comprendre vos objectifs, votre vision et vos défis afin de créer une solution sur mesure, à votre image.
                </p>
              </div>
              <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
                {[
                  { title: "Innovation", desc: "Technologies de pointe", color: "border-primary" },
                  { title: "Qualité", desc: "Excellence garantie", color: "border-accent" },
                  { title: "Écoute", desc: "À votre service 24/7", color: "border-primary" },
                  { title: "Résultats", desc: "Impact mesurable", color: "border-accent" },
                ].map((item, i) => (
                  <div key={i} className={`border-l-4 ${item.color} pl-4 flex flex-col items-center sm:items-start`}>
                    <h3 className="text-lg sm:text-xl lg:text-xl font-bold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-xs sm:text-sm lg:text-sm text-gray-500">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:flex flex-col items-center justify-center space-y-6 relative">
              <div className="bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/20 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-inner relative">
                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                  <img
                    src="/about-image.jpg"
                    alt="Équipe Elyva-Tech - Agence de création de sites web"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
                </div>
                <img
                  src="/about-image2.jpg"
                  alt="Équipe travaillant sur un site web"
                  className="absolute top-1/2 right-[-4rem] w-40 sm:w-52 lg:w-64 rounded-2xl shadow-xl border-4 border-white transform -translate-y-1/2 hover:scale-105 transition-transform duration-300"
                />
                <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-md mt-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.946a1 1 0 00.95.69h4.155c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.287 3.947c.3.921-.755 1.688-1.54 1.118l-3.36-2.44a1 1 0 00-1.175 0l-3.36 2.44c-.784.57-1.838-.197-1.54-1.118l1.288-3.947a1 1 0 00-.364-1.118l-3.36-2.44c-.783-.57-.38-1.81.588-1.81h4.155a1 1 0 00.95-.69l1.286-3.946z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-base sm:text-lg lg:text-lg text-gray-900 mb-2">Notre mission</h3>
                      <p className="text-xs sm:text-sm lg:text-sm text-gray-600 leading-relaxed">
                        Rendre le web accessible à tous en créant des sites et applications performants, esthétiques et
                        optimisés qui propulsent votre activité vers de nouveaux horizons.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-2xl opacity-20 blur-3xl"></div>
              <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-gradient-to-tr from-accent to-primary rounded-2xl opacity-20 blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Pourquoi nous choisir */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Pourquoi choisir Elyva-Tech ?
            </h2>
            <div className="space-y-3">
              {[
                "Design personnalisé et moderne",
                "Optimisation SEO incluse",
                "Site responsive sur tous supports",
                "Accompagnement personnalisé",
                "Maintenance et support technique",
                "Délais de livraison respectés",
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm sm:text-base text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden sm:grid grid-cols-2 gap-4 sm:gap-6">
            <div className="text-center p-4 sm:p-6 bg-card rounded-xl shadow-sm">
              <Users className="h-10 w-10 text-primary mx-auto mb-2" />
              <div className="text-2xl sm:text-3xl font-bold text-foreground">200+</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Clients satisfaits</div>
            </div>
            <div className="text-center p-4 sm:p-6 bg-card rounded-xl shadow-sm">
              <TrendingUp className="h-10 w-10 text-primary mx-auto mb-2" />
              <div className="text-2xl sm:text-3xl font-bold text-foreground">95%</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Taux de satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>

      {/* Section Création de site web */}
      {/* <section id="creation-site-web" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Création de site web
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Nous concevons des sites web professionnels adaptés à vos besoins pour booster votre
              présence en ligne.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Nos solutions sur mesure</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2 flex items-center">
                    <Globe className="h-6 w-6 text-blue-600 mr-2" />
                    Sites vitrine professionnels
                  </h4>
                  <p className="text-gray-600">
                    Création de sites élégants pour présenter votre entreprise, vos services et
                    renforcer votre crédibilité en ligne.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2 flex items-center">
                    <ShoppingCart className="h-6 w-6 text-blue-600 mr-2" />
                    Boutiques e-commerce performantes
                  </h4>
                  <p className="text-gray-600">
                    Développement de plateformes de vente en ligne complètes avec gestion des stocks,
                    paiements sécurisés et tableau de bord administrateur.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2 flex items-center">
                    <User className="h-6 w-6 text-blue-600 mr-2" />
                    Solutions sur mesure
                  </h4>
                  <p className="text-gray-600">
                    Création d'applications web personnalisées répondant à des besoins spécifiques avec
                    fonctionnalités avancées et intégrations tierces.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Secteurs d'activité</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Restauration",
                  "Mode & Beauté",
                  "Services professionnels",
                  "Santé & Bien-être",
                  "Immobilier",
                  "Artisanat",
                  "Technologies",
                  "Associations",
                ].map((sector, index) => (
                  <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    <span className="text-gray-900 font-medium">{sector}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Section Services */}
      <section id="services" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Nos Solutions Web</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Chaque projet est unique. Nous adaptons nos services à vos besoins spécifiques.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="rounded-lg border bg-card text-card-foreground shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="p-6 flex flex-col justify-between h-full">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Projets réalisés */}
      <section id="realisations" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Nos Réalisations
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600">
            Découvrez les projets que nous avons réalisés avec passion
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white flex h-full flex-col justify-between rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group max-w-md mx-auto sm:max-w-none"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs sm:text-sm font-medium bg-white/90 text-gray-900">
                    <project.icon className="h-4 w-4 mr-1" />
                    {project.category}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs sm:text-sm font-medium bg-white/90 border border-gray-300 text-gray-900">
                    <Calendar className="h-4 w-4 mr-1" />
                    {project.date}
                  </span>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-sm sm:text-base text-gray-600 mb-4">{project.description}</p>
                <div className="mb-4">
                  <div className="text-xs sm:text-sm font-medium text-gray-900 mb-2">Technologies utilisées :</div>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border border-gray-300 text-gray-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg mb-4">
                  <div className="text-xs sm:text-sm font-medium text-gray-900 mb-1">Résultats obtenus :</div>
                  <div className="text-xs sm:text-sm text-blue-600 font-medium">{project.results}</div>
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md text-gray-900 hover:bg-gray-50 transition-colors flex items-center justify-center group"
                >
                  Voir le projet
                  <ExternalLink className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>


      {/* Section Approche */}
       <section className="py-12 sm:py-16 lg:py-20 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Une approche personnalisée centrée sur vos besoins
            </h2>
            <div className="space-y-4 sm:space-y-6">
              <div>
                <h3 className="text-lg sm:text-xl lg:text-xl font-semibold text-foreground mb-2">
                  Design sur mesure
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Chaque site est conçu spécifiquement pour refléter votre identité de marque et
                  répondre aux attentes de votre audience cible.
                </p>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl lg:text-xl font-semibold text-foreground mb-2">
                  Ergonomie optimale
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Navigation intuitive et expérience utilisateur fluide pour maximiser l'engagement
                  et les conversions.
                </p>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl lg:text-xl font-semibold text-foreground mb-2">
                  Suivi personnalisé
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Accompagnement dédié tout au long du projet avec un interlocuteur unique pour
                  garantir la réussite de votre site.
                </p>
              </div>
            </div>
          </div>
          <div className="flex justify-center lg:justify-start">
            <div className="bg-card p-6 sm:p-8 rounded-2xl shadow-sm w-full max-w-md">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground mb-4 sm:mb-6 text-center lg:text-left">
                Inclus dans tous nos sites
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {[
                  "Design responsive (mobile, tablette, desktop)",
                  "Optimisation SEO de base",
                  "Formulaire de contact",
                  "Google Analytics intégré",
                  "Formation à l'administration",
                  "1 mois de support gratuit",
                ].map((item, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>


      {/* Section Témoignages */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Témoignages Clients
            </h2>
            <p className="text-xl text-gray-600">Ce que nos clients pensent de notre travail</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials2.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  <div className="flex mb-4">
                    <Quote className="h-8 w-8 text-blue-200 mr-2" />
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6 italic leading-relaxed">"{testimonial.text}"</p>
                  <div className="border-t pt-4">
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600 mb-1">{testimonial.company}</div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {testimonial.project}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Appel à l'action */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-12 text-center text-primary-foreground">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Prêt à donner vie à votre projet ?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Contactez-nous dès aujourd'hui pour la personnalisation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/commander"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-blue-600 bg-white rounded-lg hover:bg-gray-100 transition-colors"
              >
                Demander un devis
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Index;