// import { Link } from "react-router-dom";
// import { Badge } from "@/components/ui/badge";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import WhatsAppFloat from "@/components/WhatsAppFloat";
// import {
//   Calendar,
//   User,
//   Clock,
//   TrendingUp,
//   Smartphone,
//   Search,
//   Shield,
//   Code,
//   ArrowRight
// } from "lucide-react";

// const Blog = () => {
//   const articles = [
//     {
//       id: 1,
//       title: "Les tendances du web design en 2024",
//       excerpt: "Découvrez les dernières tendances qui façonnent le design web moderne : minimalisme, animations subtiles et expérience utilisateur optimisée.",
//       content: "Le web design évolue constamment, et 2024 apporte son lot de nouveautés...",
//       author: "Sophie Martin",
//       date: "15 Janvier 2024",
//       readTime: "5 min",
//       category: "Design",
//       image: "/api/placeholder/400/250",
//       tags: ["Design", "Tendances", "UX/UI"],
//       featured: true
//     },
//     {
//       id: 2,
//       title: "Optimiser le référencement naturel de votre site",
//       excerpt: "Guide complet pour améliorer votre positionnement sur Google : techniques SEO, contenu optimisé et bonnes pratiques.",
//       content: "Le référencement naturel est crucial pour la visibilité de votre site...",
//       author: "Pierre Dubois",
//       date: "12 Janvier 2024",
//       readTime: "8 min",
//       category: "SEO",
//       image: "/api/placeholder/400/250",
//       tags: ["SEO", "Google", "Référencement"]
//     },
//     {
//       id: 3,
//       title: "Pourquoi votre site doit être mobile-first ?",
//       excerpt: "L'importance du design mobile-first dans un monde où plus de 60% du trafic web provient des appareils mobiles.",
//       content: "Avec l'explosion du trafic mobile, adapter votre site devient essentiel...",
//       author: "Marie Laurent",
//       date: "10 Janvier 2024",
//       readTime: "6 min",
//       category: "Mobile",
//       image: "/api/placeholder/400/250",
//       tags: ["Mobile", "Responsive", "UX"]
//     },
//     {
//       id: 4,
//       title: "Sécuriser son site web : les essentiels",
//       excerpt: "Protégez votre site contre les cybermenaces avec ces mesures de sécurité indispensables pour tout propriétaire de site web.",
//       content: "La sécurité web n'est plus une option mais une nécessité...",
//       author: "Thomas Moreau",
//       date: "8 Janvier 2024",
//       readTime: "7 min",
//       category: "Sécurité",
//       image: "/api/placeholder/400/250",
//       tags: ["Sécurité", "HTTPS", "Protection"]
//     },
//     {
//       id: 5,
//       title: "E-commerce : convertir plus de visiteurs en clients",
//       excerpt: "Stratégies éprouvées pour optimiser votre tunnel de conversion et augmenter vos ventes en ligne.",
//       content: "Transformer les visiteurs en clients nécessite une approche méthodique...",
//       author: "Sophie Martin",
//       date: "5 Janvier 2024",
//       readTime: "9 min",
//       category: "E-commerce",
//       image: "/api/placeholder/400/250",
//       tags: ["E-commerce", "Conversion", "Ventes"]
//     },
//     {
//       id: 6,
//       title: "Choisir la bonne solution technique pour son projet",
//       excerpt: "WordPress, React, ou solution sur mesure ? Guide pour choisir la technologie adaptée à vos besoins et budget.",
//       content: "Le choix de la technologie impacte directement le succès de votre projet...",
//       author: "Pierre Dubois",
//       date: "3 Janvier 2024",
//       readTime: "10 min",
//       category: "Développement",
//       image: "/api/placeholder/400/250",
//       tags: ["Technologies", "WordPress", "React"]
//     }
//   ];

//   const categories = [
//     { name: "Design", count: 12, icon: TrendingUp },
//     { name: "SEO", count: 8, icon: Search },
//     { name: "Mobile", count: 6, icon: Smartphone },
//     { name: "Sécurité", count: 5, icon: Shield },
//     { name: "E-commerce", count: 9, icon: TrendingUp },
//     { name: "Développement", count: 15, icon: Code }
//   ];

//   const featuredArticle = articles.find(article => article.featured);
//   const regularArticles = articles.filter(article => !article.featured);

//   return (
//     <div className="min-h-screen bg-background">
//       <Navbar />

//       {/* Hero Section */}
//       <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
//         <div className="container mx-auto px-4">
//           <div className="text-center max-w-4xl mx-auto">
//             <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
//               Notre
//               <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Blog</span>
//             </h1>
//             <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
//               Conseils professionnels, tendances du digital et guides pratiques pour optimiser
//               votre présence en ligne et développer votre activité.
//             </p>
//           </div>
//         </div>
//       </section>

//       <section className="py-20">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
//             {/* Main Content */}
//             <div className="lg:col-span-3">
//               {/* Featured Article */}
//               {featuredArticle && (
//                 <div className="mb-12">
//                   <Badge className="mb-4 bg-primary">Article vedette</Badge>
//                   <div className="rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
//                       <div className="bg-gradient-to-br from-primary/10 to-accent/5 p-8 flex items-center justify-center">
//                         <TrendingUp className="h-32 w-32 text-primary/20" />
//                       </div>
//                       <div className="p-8">
//                         <div className="flex items-center space-x-4 mb-4">
//                           <Badge variant="secondary">{featuredArticle.category}</Badge>
//                           <div className="flex items-center text-sm text-muted-foreground">
//                             <Calendar className="h-4 w-4 mr-1" />
//                             {featuredArticle.date}
//                           </div>
//                           <div className="flex items-center text-sm text-muted-foreground">
//                             <Clock className="h-4 w-4 mr-1" />
//                             {featuredArticle.readTime}
//                           </div>
//                         </div>
//                         <h2 className="text-2xl font-bold text-foreground mb-4">
//                           {featuredArticle.title}
//                         </h2>
//                         <p className="text-muted-foreground mb-6 leading-relaxed">
//                           {featuredArticle.excerpt}
//                         </p>
//                         <div className="flex items-center justify-between">
//                           <div className="flex items-center space-x-2">
//                             <User className="h-4 w-4 text-muted-foreground" />
//                             <span className="text-sm text-muted-foreground">{featuredArticle.author}</span>
//                           </div>
//                           <Link to="https://graphiste.com/blog/tendances-webdesign-2024/">
//                             <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2">
//                               Lire l'article
//                               <ArrowRight className="h-4 w-4 ml-2" />
//                             </button>
//                           </Link>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* Regular Articles Grid */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//                 {regularArticles.map((article) => (
//                   <div key={article.id} className="rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden hover:shadow-lg transition-shadow group">
//                     <div className="bg-gradient-to-br from-primary/10 to-accent/5 h-48 flex items-center justify-center">
//                       {article.category === "Design" && <TrendingUp className="h-16 w-16 text-primary/30" />}
//                       {article.category === "SEO" && <Search className="h-16 w-16 text-primary/30" />}
//                       {article.category === "Mobile" && <Smartphone className="h-16 w-16 text-primary/30" />}
//                       {article.category === "Sécurité" && <Shield className="h-16 w-16 text-primary/30" />}
//                       {article.category === "E-commerce" && <TrendingUp className="h-16 w-16 text-primary/30" />}
//                       {article.category === "Développement" && <Code className="h-16 w-16 text-primary/30" />}
//                     </div>
//                     <div className="p-6">
//                       <div className="flex items-center space-x-4 mb-3">
//                         <Badge variant="secondary">{article.category}</Badge>
//                         <div className="flex items-center text-xs text-muted-foreground">
//                           <Clock className="h-3 w-3 mr-1" />
//                           {article.readTime}
//                         </div>
//                       </div>
//                       <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
//                         {article.title}
//                       </h3>
//                       <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
//                         {article.excerpt}
//                       </p>
//                       <div className="flex items-center justify-between">
//                         <div className="flex items-center space-x-2">
//                           <User className="h-3 w-3 text-muted-foreground" />
//                           <span className="text-xs text-muted-foreground">{article.author}</span>
//                         </div>
//                         <div className="flex items-center text-xs text-muted-foreground">
//                           <Calendar className="h-3 w-3 mr-1" />
//                           {article.date}
//                         </div>
//                       </div>
//                       <div className="flex flex-wrap gap-2 mt-4">
//                         {article.tags.map((tag, index) => (
//                           <Badge key={index} variant="outline" className="text-xs">
//                             {tag}
//                           </Badge>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Sidebar */}
//             <div className="space-y-8">
//               {/* Categories */}
//               <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
//                 <div className="p-6">
//                   <h3 className="text-lg font-semibold text-foreground mb-4">Catégories</h3>
//                   <div className="space-y-3">
//                     {categories.map((category, index) => (
//                       <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/50 cursor-pointer transition-colors">
//                         <div className="flex items-center space-x-3">
//                           <category.icon className="h-5 w-5 text-primary" />
//                           <span className="text-foreground">{category.name}</span>
//                         </div>
//                         <Badge variant="secondary" className="text-xs">
//                           {category.count}
//                         </Badge>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Newsletter */}
//               <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
//                 <div className="p-6">
//                   <h3 className="text-lg font-semibold text-foreground mb-4">Newsletter</h3>
//                   <p className="text-muted-foreground text-sm mb-4">
//                     Recevez nos derniers conseils et actualités directement dans votre boîte mail.
//                   </p>
//                   <div className="space-y-3">
//                     <input
//                       type="email"
//                       placeholder="Votre adresse email"
//                       className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
//                     />
//                     <button className="w-full inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 h-10 px-4 py-2">
//                       S'abonner
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Recent Articles */}
//               <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
//                 <div className="p-6">
//                   <h3 className="text-lg font-semibold text-foreground mb-4">Articles récents</h3>
//                   <div className="space-y-4">
//                     {articles.slice(0, 3).map((article) => (
//                       <div key={article.id} className="border-b border-border pb-4 last:border-b-0">
//                         <h4 className="text-sm font-medium text-foreground mb-2 hover:text-primary cursor-pointer transition-colors">
//                           {article.title}
//                         </h4>
//                         <div className="flex items-center text-xs text-muted-foreground">
//                           <Calendar className="h-3 w-3 mr-1" />
//                           {article.date}
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Contact CTA */}
//               <div className="rounded-lg border bg-card text-card-foreground shadow-sm bg-gradient-to-br from-primary/5 to-accent/5">
//                 <div className="p-6 text-center">
//                   <h3 className="text-lg font-semibold text-foreground mb-2">Une question ?</h3>
//                   <p className="text-muted-foreground text-sm mb-4">
//                     Notre équipe est là pour vous accompagner dans vos projets web.
//                   </p>
//                   <Link to="/commander">
//                     <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90 h-10 px-4 py-2">
//                       Nous contacter
//                     </button>
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <Footer />
//       <WhatsAppFloat />
//     </div>
//   );
// };

// export default Blog;