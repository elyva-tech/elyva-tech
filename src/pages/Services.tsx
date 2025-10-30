import React from 'react';
import {
    Globe,
    Smartphone,
    Search,
    Shield
} from "lucide-react";
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const services = [
    {
        icon: Globe,
        title: "Sites Vitrine",
        description: "Présentez votre activité avec élégance et professionnalisme"
    },
    {
        icon: Smartphone,
        title: "E-commerce",
        description: "Vendez en ligne avec une boutique performante et sécurisée"
    },
    {
        icon: Search,
        title: "Référencement SEO",
        description: "Optimisez votre visibilité sur les moteurs de recherche"
    },
    {
        icon: Shield,
        title: "Maintenance",
        description: "Gardez votre site sécurisé et à jour en permanence"
    }
];

const Services = () => {
    return (
        <div>
            <Navbar />
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                            Nos Services
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Des solutions web complètes adaptées à vos besoins spécifiques
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {services.map((service, index) => {
                            const IconComponent = service.icon;
                            return (
                                <div
                                    key={index}
                                    className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow text-center p-6"
                                >
                                    <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <IconComponent className="h-8 w-8 text-blue-600" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-600">
                                        {service.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default Services;
