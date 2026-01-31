'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function SecurityPage() {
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
            🔐 Votre sécurité est notre priorité
          </h1>
          <p className="text-xl text-white/90 mb-8">
            Découvrez toutes les mesures que nous mettons en place pour protéger 
            vos transactions et vos données personnelles
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="bg-white text-iramarket-green-dark px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Acheter en toute sécurité
            </Link>
            <Link
              href="/sell/new"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-iramarket-green-dark transition"
            >
              Vendre en confiance
            </Link>
          </div>
        </div>
      </section>

      {/* Mesures de Sécurité */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              🛡️ Nos mesures de sécurité
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Une protection complète à chaque étape de votre expérience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="w-12 h-12 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Vérification d'identité
              </h3>
              <p className="text-gray-600 text-sm">
                Tous les utilisateurs passent par un processus de vérification 
                pour garantir leur authenticité et prévenir les fraudes
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="w-12 h-12 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Cryptage SSL/TLS
              </h3>
              <p className="text-gray-600 text-sm">
                Toutes les communications sont cryptées avec les standards 
                industriels les plus récents pour protéger vos données
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="w-12 h-12 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Modération 24/7
              </h3>
              <p className="text-gray-600 text-sm">
                Notre équipe modère activement les annonces et les interactions 
                pour maintenir un environnement sécurisé
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="w-12 h-12 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Paiements sécurisés
              </h3>
              <p className="text-gray-600 text-sm">
                Intégration avec les prestataires de paiement les plus fiables 
                et conformes aux normes PCI DSS
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="w-12 h-12 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Système d'évaluation
              </h3>
              <p className="text-gray-600 text-sm">
                Notes et vérifiés pour construire la confiance 
                et identifier les utilisateurs fiables
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="w-12 h-12 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Signalements
              </h3>
              <p className="text-gray-600 text-sm">
                Système de signalement simple et efficace pour signaler 
                tout comportement suspect ou contenu inapproprié
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Protection des Données */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              🔒 Protection de vos données
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Votre vie privée est protégée conformément au RGPD
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Collecte minimale des données
              </h3>
              <p className="text-gray-600 mb-4">
                Nous ne collectons que les informations strictement nécessaires 
                au bon fonctionnement de la plateforme :
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-iramarket-green-dark mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Informations de base (email, nom)
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-iramarket-green-dark mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Données de transaction (uniquement si nécessaire)
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-iramarket-green-dark mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Préférences et paramètres du compte
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Vos droits RGPD
              </h3>
              <p className="text-gray-600 mb-4">
                Conformément au RGPD, vous disposez des droits suivants :
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-iramarket-green-dark mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Droit d'accès à vos données
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-iramarket-green-dark mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Droit de rectification
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-iramarket-green-dark mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Droit à l'oubli (suppression)
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-iramarket-green-dark mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Droit à la portabilité des données
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Conseils de Sécurité */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              💡 Conseils de sécurité
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Nos recommandations pour des transactions en toute sécurité
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="flex items-center mb-3">
                <svg className="w-6 h-6 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-lg font-semibold text-green-800">
                  ✅ À faire
                </h3>
              </div>
              <ul className="space-y-2 text-green-700">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  Vérifier toujours le profil du vendeur/acheteur
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  Communiquer exclusivement via notre chat intégré
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  Demander des photos supplémentaires si nécessaire
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  Rencontrer dans des lieux publics pour les échanges
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  Conserver une trace de toutes les communications
                </li>
              </ul>
            </div>
            
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <div className="flex items-center mb-3">
                <svg className="w-6 h-6 text-red-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <h3 className="text-lg font-semibold text-red-800">
                  ❌ À éviter
                </h3>
              </div>
              <ul className="space-y-2 text-red-700">
                <li className="flex items-start">
                  <span className="text-red-600 mr-2">•</span>
                  Ne jamais communiquer en dehors de la plateforme
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2">•</span>
                  Ne jamais partager d'informations bancaires directes
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2">•</span>
                  Méfier des offres trop belles pour être vraies
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2">•</span>
                  Ne jamais payer avant d'avoir vu le produit
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2">•</span>
                  Ne pas partager de mots de passe ou codes personnels
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Signaler un problème */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              🚨 Signaler un problème
            </h2>
            <p className="text-lg text-gray-600">
              Si vous rencontrez un problème de sécurité, agissez rapidement
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Email de sécurité
                </h3>
                <p className="text-gray-600 text-sm mb-2">
                  Pour les urgences et signalements
                </p>
                <a href="mailto:security@iramarket.com" className="text-iramarket-green hover:text-iramarket-green-dark font-medium">
                  security@iramarket.com
                </a>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Signalement en ligne
                </h3>
                <p className="text-gray-600 text-sm mb-2">
                  Via le formulaire de contact
                </p>
                <Link href="/contact" className="text-iramarket-green hover:text-iramarket-green-dark font-medium">
                  Formulaire de signalement
                </Link>
              </div>
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-yellow-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <div>
                  <h4 className="font-semibold text-yellow-800">Temps de réponse</h4>
                  <p className="text-yellow-700 text-sm">
                    Nous traitons tous les signalements de sécurité dans un délai de 24 heures
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              🏆 Certifications et conformités
            </h2>
            <p className="text-lg text-gray-600">
              Nous respectons les standards les plus élevés en matière de sécurité
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                RGPD Conforme
              </h3>
              <p className="text-gray-600 text-sm">
                Respect total de la réglementation européenne sur la protection des données
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2V5a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                PCI DSS
              </h3>
              <p className="text-gray-600 text-sm">
                Normes de sécurité des données de l'industrie des cartes de paiement
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                ISO 27001
              </h3>
              <p className="text-gray-600 text-sm">
                Système de management de la sécurité de l'information certifié
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-iramarket-green-dark text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Votre sécurité, notre engagement
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Faites confiance à Iramarket pour des transactions sécurisées
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/signup"
              className="bg-white text-iramarket-green-dark px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              S'inscrire en toute sécurité
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-iramarket-green-dark transition"
            >
              Contacter le support sécurité
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
