'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function HowItWorksPage() {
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
            Comment ça marche ?
          </h1>
          <p className="text-xl text-white/90 mb-8">
            Découvrez comment utiliser Iramarket en quelques étapes simples
          </p>
          <Link
            href="/auth/signup"
            className="bg-white text-iramarket-green-dark px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
          >
            Commencer maintenant
          </Link>
        </div>
      </section>

      {/* Pour Acheter */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              🛍️ Pour acheter sur Iramarket
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Trouvez et achetez les produits qui vous intéressent en toute sécurité
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-iramarket-green-dark">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Créez votre compte
              </h3>
              <p className="text-gray-600 text-sm">
                Inscrivez-vous gratuitement en quelques minutes avec votre email 
                ou vos réseaux sociaux
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-iramarket-green-dark">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Explorez le catalogue
              </h3>
              <p className="text-gray-600 text-sm">
                Utilisez la recherche, les filtres et les catégories pour trouver 
                le produit parfait
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-iramarket-green-dark">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Contactez le vendeur
              </h3>
              <p className="text-gray-600 text-sm">
                Posez vos questions via le chat intégré et convenez des modalités
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-iramarket-green-dark">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Finalisez l'achat
              </h3>
              <p className="text-gray-600 text-sm">
                Procédez au paiement sécurisé et recevez votre produit
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pour Vendre */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              💰 Pour vendre sur Iramarket
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Vendez vos produits rapidement et sans frais
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-iramarket-green-dark">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Connectez-vous
              </h3>
              <p className="text-gray-600 text-sm">
                Accédez à votre compte ou créez-en un nouveau gratuitement
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-iramarket-green-dark">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Déposez votre annonce
              </h3>
              <p className="text-gray-600 text-sm">
                Ajoutez des photos, une description et fixez votre prix
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-iramarket-green-dark">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Gérez les demandes
              </h3>
              <p className="text-gray-600 text-sm">
                Répondez aux questions des acheteurs potentiels via le chat
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-iramarket-green-dark">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Vendez et encaissez
              </h3>
              <p className="text-gray-600 text-sm">
                Finalisez la vente et recevez votre paiement directement
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fonctionnalités Clés */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              🚀 Fonctionnalités principales
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Découvrez tout ce qu'Iramarket peut faire pour vous
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="w-12 h-12 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Recherche avancée
              </h3>
              <p className="text-gray-600 text-sm">
                Filtres par catégorie, prix, localisation et mots-clés pour trouver exactement ce que vous cherchez
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="w-12 h-12 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Chat intégré
              </h3>
              <p className="text-gray-600 text-sm">
                Communiquez directement avec les acheteurs et vendeurs sans quitter la plateforme
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="w-12 h-12 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Paiements sécurisés
              </h3>
              <p className="text-gray-600 text-sm">
                Transactions protégées avec cryptage SSL et vérification des utilisateurs
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="w-12 h-12 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Système d'évaluation
              </h3>
              <p className="text-gray-600 text-sm">
                Notes et avis pour construire la confiance au sein de la communauté
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="w-12 h-12 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Notifications en temps réel
              </h3>
              <p className="text-gray-600 text-sm">
                Soyez alerté des nouveaux messages, des offres et des mises à jour importantes
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="w-12 h-12 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                100% gratuit
              </h3>
              <p className="text-gray-600 text-sm">
                Pas de frais d'inscription, ni de commissions sur vos ventes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              ❓ Questions fréquentes
            </h2>
            <p className="text-lg text-gray-600">
              Tout ce que vous devez savoir sur Iramarket
            </p>
          </div>
          
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Est-ce vraiment gratuit d'utiliser Iramarket ?
              </h3>
              <p className="text-gray-600">
                Oui ! L'inscription et la publication d'annonces sont entièrement gratuites. 
                Nous ne prélevons aucune commission sur vos ventes.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Comment mes paiements sont-ils protégés ?
              </h3>
              <p className="text-gray-600">
                Tous les paiements sont sécurisés avec cryptage SSL. Nous vérifions également 
                l'identité des utilisateurs pour prévenir les fraudes.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Puis-je annuler une transaction ?
              </h3>
              <p className="text-gray-600">
                Oui, vous pouvez annuler une transaction avant l'expédition du produit. 
                Après expédition, les conditions d'annulation dépendent du vendeur.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Comment contacter le support client ?
              </h3>
              <p className="text-gray-600">
                Vous pouvez nous contacter via le formulaire de contact, par email à 
                support@iramarket.com ou via le chat disponible sur la plateforme.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-iramarket-green-dark text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Prêt à commencer ?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Rejoignez des milliers d'utilisateurs et profitez de la meilleure expérience marketplace
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/signup"
              className="bg-white text-iramarket-green-dark px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              S'inscrire gratuitement
            </Link>
            <Link
              href="/products"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-iramarket-green-dark transition"
            >
              Explorer les produits
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
