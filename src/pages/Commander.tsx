import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { useToast } from "@/hooks/use-toast";
import { Globe, ShoppingCart, User, Settings, CheckCircle, Clock, FileText, Lightbulb, AppWindow } from "lucide-react";

const Commander = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    entreprise: "",
    typeProjet: "",
    delai: "",
    description: "",
    fonctionnalites: [] as string[],
    servicesComplementaires: [] as string[]
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const typesProjet = [
    { value: "vitrine", label: "Site vitrine", icon: Globe },
    { value: "ecommerce", label: "Boutique en ligne", icon: ShoppingCart },
    { value: "portfolio", label: "Portfolio", icon: User },
    { value: "surmesure", label: "Solution sur mesure", icon: Settings },
    { value: "application web", label: "Application Web", icon: AppWindow }
  ];



  const fonctionnalitesOptions = [
    "Formulaire de contact",
    "Galerie photos/vidéos",
    "Blog/Actualités",
    "Système de réservation",
    "Paiement en ligne",
    "Espace membre",
    "Multilingue",
  ];

  const servicesComplementaires = [
    { label: "Maintenance mensuelle", price: "25 000 FCFA/mois" },
    { label: "Optimisation SEO avancée", price: "150 000 FCFA" },
    { label: "Formation personnalisée", price: "100 000 FCFA" },
    { label: "Refonte graphique", price: "200 000 FCFA" },
    { label: "Rédaction de contenu", price: "150 000 FCFA" },
    { label: "Hébergement", price: "55 000 FCFA/an" }
  ];

  // Fonction utilitaire pour formater les données
  const formatFormDataForSubmission = () => {

    const { nom, prenom, ...rest } = formData;

    const fullName = `${nom} ${prenom}`.trim();
    
    return {
      ...rest,
      name: fullName || nom, // Priorité au nom complet
      subject: `Demande de devis - ${formData.typeProjet || 'Projet web'}`,
      message: [
        `Type de projet: ${formData.typeProjet}`,
        `Description: ${formData.description}`,
        `Fonctionnalités souhaitées: ${formData.fonctionnalites.join(', ') || 'Aucune spécifiée'}`,
        `Services complémentaires: ${formData.servicesComplementaires.join(', ') || 'Aucun'}`,
        ...(formData.entreprise ? [`Entreprise: ${formData.entreprise}`] : []),
        ...(formData.telephone ? [`Téléphone: ${formData.telephone}`] : [])
      ].filter(Boolean).join('\n\n')
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nom || !formData.email || !formData.typeProjet) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const submissionData = formatFormDataForSubmission();

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          access_key: "3d101602-737a-4f8a-8717-011ab1d7b17d", // Remplacez par votre vraie clé
          ...submissionData
        }),
      });

      const result = await response.json();

      if (result.success) {
        toast({
          title: "✅ Demande envoyée avec succès !",
          description: "Nous vous répondrons dans les 24h avec une proposition personnalisée."
        });

        // Reset du formulaire
        setFormData({
          nom: "",
          prenom: "",
          email: "",
          telephone: "",
          entreprise: "",
          typeProjet: "",
          delai: "",
          description: "",
          fonctionnalites: [],
          servicesComplementaires: []
        });
      } else {
        toast({
          title: "❌ Erreur d'envoi",
          description: result.message || "Échec de l'envoi du message. Veuillez réessayer."
        });
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi:", error);
      toast({
        title: "❌ Erreur",
        description: "Une erreur est survenue. Veuillez réessayer ou nous contacter directement."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFonctionnaliteChange = (fonctionnalite: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      fonctionnalites: checked
        ? [...prev.fonctionnalites, fonctionnalite]
        : prev.fonctionnalites.filter(f => f !== fonctionnalite)
    }));
  };

  const handleServiceComplementaireChange = (service: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      servicesComplementaires: checked
        ? [...prev.servicesComplementaires, service]
        : prev.servicesComplementaires.filter(s => s !== service)
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
              Commander
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> votre site web</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Obtenez un devis personnalisé en quelques minutes. Notre équipe analysera votre projet
              et vous proposera la solution parfaite.
            </p>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-3">1</div>
              <h3 className="font-semibold text-foreground mb-2">Consultation</h3>
              <p className="text-sm text-muted-foreground">Analyse de vos besoins</p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-3">2</div>
              <h3 className="font-semibold text-foreground mb-2">Proposition</h3>
              <p className="text-sm text-muted-foreground">Devis détaillé sous 24h</p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-3">3</div>
              <h3 className="font-semibold text-foreground mb-2">Validation</h3>
              <p className="text-sm text-muted-foreground">Signature et lancement</p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-3">4</div>
              <h3 className="font-semibold text-foreground mb-2">Réalisation</h3>
              <p className="text-sm text-muted-foreground">Création de votre site</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Form */}
              <div className="lg:col-span-2">
                <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                  <div className="flex flex-col space-y-1.5 p-6">
                    <h3 className="text-2xl font-semibold leading-none tracking-tight flex items-center">
                      <FileText className="h-6 w-6 text-primary mr-2" />
                      Formulaire de demande de devis
                    </h3>
                  </div>
                  <div className="p-6 pt-0">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Informations personnelles */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="nom" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            Nom *
                          </label>
                          <input
                            id="nom"
                            value={formData.nom}
                            onChange={(e) => handleInputChange("nom", e.target.value)}
                            required
                            disabled={isSubmitting}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-2"
                          />
                        </div>
                        <div>
                          <label htmlFor="prenom" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            Prénom
                          </label>
                          <input
                            id="prenom"
                            value={formData.prenom}
                            onChange={(e) => handleInputChange("prenom", e.target.value)}
                            disabled={isSubmitting}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-2"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            Email *
                          </label>
                          <input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            required
                            disabled={isSubmitting}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-2"
                          />
                        </div>
                        <div>
                          <label htmlFor="telephone" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            Téléphone
                          </label>
                          <input
                            id="telephone"
                            value={formData.telephone}
                            onChange={(e) => handleInputChange("telephone", e.target.value)}
                            disabled={isSubmitting}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-2"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="entreprise" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                          Entreprise/Organisation
                        </label>
                        <input
                          id="entreprise"
                          value={formData.entreprise}
                          onChange={(e) => handleInputChange("entreprise", e.target.value)}
                          disabled={isSubmitting}
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-2"
                        />
                      </div>

                      {/* Type de projet */}
                      <div>
                        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                          Type de projet *
                        </label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                          {typesProjet.map((type) => {
                            const isSelected = formData.typeProjet === type.value;
                            return (
                              <div
                                key={type.value}
                                className={`rounded-lg border bg-card text-card-foreground shadow-sm cursor-pointer transition-colors ${isSelected
                                  ? 'border-primary bg-primary/5'
                                  : 'hover:border-primary/50'
                                  } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                                onClick={() => !isSubmitting && setFormData({ ...formData, typeProjet: type.value })}
                              >
                                <div className="p-4">
                                  <div className="flex items-center space-x-3">
                                    <type.icon className={`h-6 w-6 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                                    <div>
                                      <div className={`font-semibold ${isSelected ? 'text-foreground' : 'text-muted-foreground'}`}>
                                        {type.label}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Description */}
                      <div>
                        <label htmlFor="description" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                          Description de votre projet
                        </label>
                        <textarea
                          id="description"
                          placeholder="Décrivez votre projet, vos objectifs, votre public cible..."
                          value={formData.description}
                          onChange={(e) => handleInputChange("description", e.target.value)}
                          disabled={isSubmitting}
                          rows={5}
                          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 mt-2"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-11 px-8 w-full bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            Envoi en cours...
                          </>
                        ) : (
                          "Envoyer ma demande de devis"
                        )}
                      </button>
                    </form>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Avantages */}
                <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
                  <div className="flex flex-col space-y-1.5 p-6">
                    <h3 className="text-2xl font-semibold leading-none tracking-tight flex items-center">
                      <Lightbulb className="h-5 w-5 text-primary mr-2" />
                      Pourquoi nous choisir ?
                    </h3>
                  </div>
                  <div className="p-6 pt-0 space-y-3">
                    {[
                      "Devis gratuit et sans engagement",
                      "Réponse sous 24h garantie",
                      "Accompagnement personnalisé",
                      "Support technique inclus"
                    ].map((item, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Commander;