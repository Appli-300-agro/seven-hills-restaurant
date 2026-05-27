import React from 'react';
import { Target, Lightbulb, ShieldCheck, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="bg-slate-50 py-20 border-b">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-secondary-dark mb-6">À Propos de Seven Hills Restaurant</h1>
          <p className="text-lg text-secondary max-w-3xl mx-auto leading-relaxed">
            Une destination gastronomique de prestige au Cameroun, alliant saveurs raffinées et design contemporain 
            pour une expérience sensorielle inégalée à Yaoundé et Douala.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-heading font-bold text-primary">Notre Vision</h2>
            <p className="text-secondary leading-relaxed">
              Le Seven Hills Restaurant est né de la volonté de créer un espace où l'excellence culinaire rencontre 
              l'esthétique moderne. Présents à Yaoundé (Elig-Essono) et à Douala (Bonabéri), nous nous engageons à 
              offrir à nos convives un cadre chic et sophistiqué, idéal pour des repas d'affaires comme pour des 
              moments de détente privilégiés.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="space-y-2">
                <Target className="text-primary h-8 w-8" />
                <h4 className="font-bold">Excellence</h4>
                <p className="text-xs text-secondary">Une rigueur absolue dans le choix des produits et la présentation des plats.</p>
              </div>
              <div className="space-y-2">
                <ShieldCheck className="text-primary h-8 w-8" />
                <h4 className="font-bold">Modernité</h4>
                <p className="text-xs text-secondary">Un design avant-gardiste pour une atmosphère contemporaine et élégante.</p>
              </div>
            </div>
          </div>
          <div className="bg-primary/5 rounded-3xl p-8 border-2 border-primary/10 border-dashed relative overflow-hidden">
            <img src="/images/about-img.jpg" alt="Seven Hills Interior" className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none" />
            <h3 className="text-xl font-bold mb-6 text-secondary-dark relative z-10">Nos Services</h3>
            <ul className="grid grid-cols-1 gap-3 relative z-10">
              {[
                "Gastronomie Signature & Menus de Saison",
                "Cave à Vins & Champagnes d'Exception",
                "Cocktails Création & Mixologie",
                "Espaces VIP & Salons Privés",
                "Organisation de Banquets & Réceptions",
                "Service Traiteur Haut de Gamme",
                "Ambiance Lounge & Musique Sélectionnée",
                "Terrasses Chic & Design"
              ].map(item => (
                <li key={item} className="flex items-center text-sm text-secondary font-medium">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 mb-10 text-center bg-primary p-16 rounded-[2rem] text-white">
        <h2 className="text-3xl font-bold mb-6">Prêt pour une escale gourmande ?</h2>
        <p className="text-primary-light mb-8 max-w-2xl mx-auto">
          Que vous soyez à Yaoundé ou à Douala, laissez-vous séduire par l'univers Seven Hills. 
          Réservez votre table dès maintenant pour une expérience inoubliable.
        </p>
        <button className="bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-slate-100 transition-colors">
          Réserver une table
        </button>
      </section>
    </div>
  );
};

export default About;
