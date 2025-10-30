import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppFloat from "../components/WhatsAppFloat";
import {
  ExternalLink,
  Calendar,
  Globe,
  ShoppingCart,
  User,
  Star,
  Quote
} from "lucide-react";

const Realisations = () => {
  const projects = [
    {
      id: 1,
      title: "Boutique Mode Élégance",
      category: "E-commerce",
      image: "image/portfolio-1.jpg",
      description: "Site e-commerce complet avec système de paiement intégré et gestion des stocks en temps réel.",
      technologies: ["React", "Node.js", "MongoDB"],
      date: "2024",
      icon: ShoppingCart,
      results: "Augmentation des ventes de 250% en 6 mois"
    },
    {
      id: 2,
      title: "Restaurant Le Gourmet",
      category: "Site Vitrine",
      image: "image/portfolio-2.jpg",
      description: "Site vitrine avec système de réservation en ligne et menu interactif pour un restaurant gastronomique.",
      technologies: ["CSS3", "JavaScript", "nextjs"],
      date: "2024",
      icon: Globe,
      results: "150% d'augmentation des réservations"
    },
    {
      id: 3,
      title: "Cabinet Avocat & Associés",
      category: "Corporate",
      image: "image/portfolio-3.jpg",
      description: "Site professionnel pour cabinet d'avocats avec prise de rendez-vous et présentation des services juridiques.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
      date: "2023",
      icon: User,
      results: "300% d'augmentation des demandes de consultation"
    }
  ];

  const testimonials = [
    {
      name: "Kobenan essan",
      company: "Restaurant Le Gourmet",
      text: "Webwizards a complètement transformé notre présence en ligne. Le site est magnifique et nos réservations ont explosé ! travail professionnel et à l'écoute.",
      rating: 5,
      project: "Site vitrine avec réservation"
    },
    {
      name: "Tra-bi marc",
      company: "Boutique Mode Élégance",
      text: "Grâce au site e-commerce créé par Webwizards, nos ventes en ligne représentent maintenant 60% de notre chiffre d'affaires. Interface intuitive et support excellent.",
      rating: 5,
      project: "Boutique en ligne"
    },
    {
      name: "Yao amani",
      company: "Cabinet Avocat & Associés",
      text: "Un travail remarquable ! Le site reflète parfaitement notre sérieux et notre expertise. Les délais ont été respectés et l'accompagnement était exceptionnel.",
      rating: 5,
      project: "Site corporate"
    }
  ];

  const stats = [
    { number: "500+", label: "Sites créés" },
    { number: "200+", label: "Clients satisfaits" },
    { number: "95%", label: "Taux de satisfaction" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="py-20 lg:py-32 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Nos
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> réalisations</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Découvrez une sélection de nos projets les plus réussis.
              Chaque site web illustre notre savoir-faire et notre capacité à transformer vos idées en réalité digitale.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Sélectionné
            </h2>
            <p className="text-xl text-gray-600">
              Quelques sites web que nous avons créés avec passion
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-white/90 text-gray-900">
                      <project.icon className="h-4 w-4 mr-1" />
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-white/90 border border-gray-300 text-gray-900">
                      <Calendar className="h-4 w-4 mr-1" />
                      {project.date}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>

                  <div className="mb-4">
                    <div className="text-sm font-medium text-gray-900 mb-2">Technologies utilisées :</div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border border-gray-300 text-gray-700">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg mb-4">
                    <div className="text-sm font-medium text-gray-900 mb-1">Résultats obtenus :</div>
                    <div className="text-sm text-blue-600 font-medium">{project.results}</div>
                  </div>

                  <button className="w-full px-4 py-2 border border-gray-300 rounded-md text-gray-900 hover:bg-gray-50 transition-colors flex items-center justify-center group">
                    Voir les détails
                    <ExternalLink className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Témoignages Clients
            </h2>
            <p className="text-xl text-gray-600">
              Ce que nos clients pensent de notre travail
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="flex mb-4">
                    <Quote className="h-8 w-8 text-blue-200 mr-2" />
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6 italic leading-relaxed">
                    "{testimonial.text}"
                  </p>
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

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Notre savoir-faire et diversité
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 flex items-center">
                    <Globe className="h-6 w-6 text-blue-600 mr-2" />
                    Sites vitrine professionnels
                  </h3>
                  <p className="text-gray-600">
                    Création de sites élégants pour présenter votre entreprise, vos services et
                    renforcer votre crédibilité en ligne.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 flex items-center">
                    <ShoppingCart className="h-6 w-6 text-blue-600 mr-2" />
                    Boutiques e-commerce performantes
                  </h3>
                  <p className="text-gray-600">
                    Développement de plateformes de vente en ligne complètes avec gestion des stocks,
                    paiements sécurisés et tableau de bord administrateur.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 flex items-center">
                    <User className="h-6 w-6 text-blue-600 mr-2" />
                    Solutions sur mesure
                  </h3>
                  <p className="text-gray-600">
                    Création d'applications web personnalisées répondant à des besoins spécifiques
                    avec fonctionnalités avancées et intégrations tierces.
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
                  "Associations"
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
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-12 text-center text-primary-foreground">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Votre projet sera-t-il notre prochaine réussite ?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Rejoignez nos clients satisfaits et donnez vie à votre projet web
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/commander" className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-md bg-white text-blue-600 hover:bg-gray-100 transition-colors">
                Demander un devis
              </a>
              <a href="/commander" className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-md border-2 border-white text-white hover:bg-white hover:text-blue-600 transition-colors">
                Discuter de mon projet
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Realisations;
