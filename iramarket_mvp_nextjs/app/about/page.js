'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function AboutPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-16">
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-iramarket-green-dark to-iramarket-green text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            À propos d'Iramarket
          </h1>
          <p className="text-xl text-white/90 mb-8">
            La marketplace de confiance qui connecte les acheteurs et vendeurs 
            depuis 2024
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="bg-white text-iramarket-green-dark px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Explorer le catalogue
            </Link>
            <Link
              href="/sell/new"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-iramarket-green-dark transition"
            >
              Vendre un produit
            </Link>
          </div>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Notre histoire
              </h2>
              <p className="text-gray-600 mb-4">
                Iramarket est née d'une observation simple : les marketplaces existantes 
                sont souvent complexes, coûteuses et manquent de transparence. 
                Notre mission était de créer une plateforme qui remettrait l'utilisateur 
                au centre de l'expérience.
              </p>
              <p className="text-gray-600 mb-4">
                Fondée en 2024 par une équipe passionnée par l'e-commerce et les 
                nouvelles technologies, Iramarket s'est rapidement imposée comme 
                la solution de référence pour les transactions sécurisées entre particuliers.
              </p>
              <p className="text-gray-600">
                Aujourd'hui, nous sommes fiers de compter des milliers d'utilisateurs 
                actifs et de faciliter des centaines de transactions chaque jour.
              </p>
            </div>
            <div className="bg-iramarket-green-light/10 rounded-lg p-8">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-iramarket-green-dark mb-2">
                    50K+
                  </div>
                  <div className="text-gray-600">Utilisateurs actifs</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-iramarket-green-dark mb-2">
                    100K+
                  </div>
                  <div className="text-gray-600">Produits vendus</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-iramarket-green-dark mb-2">
                    4.8★
                  </div>
                  <div className="text-gray-600">Note moyenne</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-iramarket-green-dark mb-2">
                    0€
                  </div>
                  <div className="text-gray-600">Frais de vente</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notre Mission */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Notre mission et nos valeurs
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Nous nous engageons à offrir la meilleure expérience possible 
              pour vos transactions en ligne
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="w-12 h-12 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Sécurité avant tout
              </h3>
              <p className="text-gray-600">
                La protection de nos utilisateurs est notre priorité absolue. 
                Chaque transaction est vérifiée et sécurisée.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="w-12 h-12 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Simplicité
              </h3>
              <p className="text-gray-600">
                Des processus intuitifs et une interface épurée pour rendre 
                vos expériences d'achat et de vente fluides.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="w-12 h-12 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Communauté
              </h3>
              <p className="text-gray-600">
                Nous construisons une marketplace basée sur la confiance 
                et les échanges entre membres de notre communauté.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Notre Équipe */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Notre équipe
            </h2>
            <p className="text-lg text-gray-600">
              Des experts passionnés à votre service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Sébastien Guillavogui
              </h3>
              <p className="text-gray-600 text-sm mb-2">CEO & Fondateur</p>
              <p className="text-gray-500 text-xs">
                10+ ans en e-commerce
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Delphin Kourouma
              </h3>
              <p className="text-gray-600 text-sm mb-2">CTO & Fondateur</p>
              <p className="text-gray-500 text-xs">
                Expert en sécurité web
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Amadou Alpha Bah
              </h3>
              <p className="text-gray-600 text-sm mb-2">CMO & Fondateur</p>
              <p className="text-gray-500 text-xs">
                Spécialiste marketing digital
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-iramarket-green-dark text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Rejoignez l'aventure Iramarket
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Des milliers d'utilisateurs nous font déjà confiance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/signup"
              className="bg-white text-iramarket-green-dark px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              S'inscrire gratuitement
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-iramarket-green-dark transition"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
