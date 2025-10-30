import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Accueil", path: "/" },
    { name: "Services", path: "/#services" },
    { name: "Création de site web", path: "/#creation-site-web" },
    { name: "Nos réalisations", path: "/#realisations" },
    
  ];

  const isActive = (path: string) => {
    // Pour les liens avec ancre, vérifier le chemin et le fragment
    if (path.includes("#")) {
      const [basePath, hash] = path.split("#");
      return location.pathname === basePath && location.hash === `#${hash}`;
    }
    // Pour les routes classiques, vérifier uniquement le chemin
    return location.pathname === path;
  };

  return (
    <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="rounded-lg p-2">
              <img src="/elyva-removebg-preview.png" alt="Logo" className="h-16 w-17" />
            </div>
          </Link>

          {/* Navigation Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive(item.path) ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link to="/commander">
              <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                Demander un devis
              </Button>
            </Link>
          </div>

          {/* Bouton menu mobile */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Navigation Mobile */}
        {isOpen && (
          <div className="md:hidden py-4">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isActive(item.path) ? "text-primary" : "text-muted-foreground"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link to="/commander" onClick={() => setIsOpen(false)}>
                <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90 w-fit">
                  Demander un devis
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;