import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { 
  Globe, 
  ShoppingCart, 
  User, 
  Settings,
  CheckCircle,
  Clock,
  Shield,
  Headphones
} from "lucide-react";

const CreationSiteWeb = () => {
  

  const process = [
    {
      step: 1,
      title: "Consultation",
      description: "Analyse de vos besoins et définition du cahier des charges"
    },
    {
      step: 2,
      title: "Conception",
      description: "Création des maquettes et validation du design"
    },
    {
      step: 3,
      title: "Développement",
      description: "Réalisation technique et intégration des fonctionnalités"
    },
    {
      step: 4,
      title: "Tests & Livraison",
      description: "Vérifications complètes et mise en ligne"
    }
  ];



  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
              Création de 
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> sites web</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Nous concevons des sites web sur mesure, alliant design moderne et performances techniques, 
              pour vous offrir une présence digitale qui vous ressemble et qui convertit.
            </p>
            <Link to="/commander">
              <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 h-11 px-8 py-2">
                Demander un devis
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      

      {/* Process Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Notre Processus
            </h2>
            <p className="text-xl text-muted-foreground">
              Une méthode éprouvée pour garantir le succès de votre projet
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

     
     

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-12 text-center text-primary-foreground">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Transformons votre vision en réalité digitale
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Discutons de votre projet et recevez une proposition personnalisée sous 24h
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/commander">
                <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-11 px-8 py-2">
                  Obtenir un devis
                </button>
              </Link>
              <Link to="/realisations">
                <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary h-11 px-8 py-2">
                  Voir nos réalisations
                </button>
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

export default CreationSiteWeb;