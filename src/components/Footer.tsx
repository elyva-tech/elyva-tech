import { Link } from "react-router-dom";
import { Code, Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary/50 border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2 flex flex-col items-center md:items-start">
            <div className="flex items-center space-x-2 mb-4">
              <div className="rounded-lg p-2">
                <img src="/elyva-removebg-preview.png" alt="Logo" className="h-16 w-17" />
              </div>
            </div>
            <p className="text-muted-foreground mb-4 max-w-md text-center md:text-left">
              Votre partenaire pour une présence digitale réussie. Nous créons des sites web performants
              et sur mesure pour développer votre activité en ligne.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Liens rapides */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-semibold text-foreground mb-4 text-center md:text-left">Liens rapides</h3>
            <ul className="space-y-2 text-center md:text-left">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="#creation-site-web" className="text-muted-foreground hover:text-primary transition-colors">
                  Création de site web
                </Link>
              </li>
              <li>
                <Link to="#realisations" className="text-muted-foreground hover:text-primary transition-colors">
                  Nos réalisations
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-semibold text-foreground mb-4 text-center md:text-left">Contact</h3>
            <ul className="space-y-3 text-muted-foreground w-full max-w-md">
              {/* Adresse */}
              <li className="flex items-center space-x-2 justify-center md:justify-start">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Abidjan, Côte d'Ivoire</span>
              </li>

              {/* Téléphones */}
              <li className="flex flex-col space-y-2">
                <div className="flex items-center justify-center md:justify-start">
                  <Phone className="h-4 w-4 text-primary mr-2" />
                  <span>+225 05 02 18 97 82</span>
                </div>
                <div className="flex items-center justify-center md:justify-start">
                  <Phone className="h-4 w-4 text-primary mr-2" />
                  <span>+225 05 56 51 25 99</span>
                </div>
                <div className="flex items-center justify-center md:justify-start">
                  <Phone className="h-4 w-4 text-primary mr-2" />
                  <span>+225 05 75 15 49 75</span>
                </div>
              </li>

              {/* Email */}
              <li className="flex items-center space-x-2 justify-center md:justify-start">
                <Mail className="h-4 w-4 text-primary" />
                <span>elyvatech@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm text-center md:text-left">
            © 2024 Elyva-Tech. Tous droits réservés.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0 justify-center">
            <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">
              Mentions légales
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">
              Politique de confidentialité
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">
              CGV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;