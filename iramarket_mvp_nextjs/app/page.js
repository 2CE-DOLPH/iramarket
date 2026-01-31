'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function HomePage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState(null);
  const [recentProducts, setRecentProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    checkUser();
    fetchRecentProducts();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'utilisateur:', error);
    }
  };

  const fetchRecentProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*, profiles(first_name, last_name, avatar_url)')
        .order('created_at', { ascending: false })
        .limit(6);

      if (error) {
        throw error;
      }
      
      setRecentProducts(data || []);
    } catch (error) {
      console.error('Erreur lors de la récupération des produits:', error);
    } finally {
      setLoading(false);
    }
  };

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
      <section className="bg-gradient-to-r from-iramarket-green to-iramarket-green-dark text-white">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Bienvenue sur Iramarket
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              La marketplace où vous pouvez acheter et vendre en toute confiance
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-white text-iramarket-green-dark px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition text-lg"
              >
                Découvrir le catalogue
              </Link>
              {!user ? (
                <Link
                  href="/auth/signup"
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-iramarket-green-dark transition text-lg"
                >
                  S'inscrire gratuitement
                </Link>
              ) : (
                <Link
                  href="/sell/new"
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-iramarket-green-dark transition text-lg"
                >
                  Vendre un produit
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Produits récents
              </h2>
              <p className="text-lg text-gray-600">
                Découvrez les dernières annonces publiées sur Iramarket
              </p>
            </div>
            <Link
              href="/products"
              className="text-iramarket-green hover:text-iramarket-green-dark font-medium flex items-center"
            >
              Voir tout
              <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm p-4 animate-pulse">
                  <div className="bg-gray-200 h-48 rounded-lg mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentProducts.map(product => (
                <div key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  {/* Image du produit */}
                  <div className="relative">
                    <div className="h-48 bg-gray-200 rounded-t-lg flex items-center justify-center">
                      {product.image_urls && product.image_urls.length > 0 ? (
                        <img src={product.image_urls[0]} alt={product.title} className="h-full w-full object-cover rounded-t-lg" />
                      ) : (
                        <span className="text-gray-400">Pas d'image</span>
                      )}
                    </div>
                    {product.category && (
                      <span className="absolute top-2 left-2 bg-iramarket-green text-white px-2 py-1 rounded text-xs">
                        {product.category}
                      </span>
                    )}
                  </div>
                  
                  {/* Informations du produit */}
                  <div className="p-4">
                    <h3 className="font-semibold text-lg text-gray-900 mb-2 truncate">
                      {product.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {product.description}
                    </p>
                    
                    {/* Prix */}
                    <div className="text-2xl font-bold text-iramarket-green mb-3">
                      {product.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                    </div>
                    
                    {/* Vendeur */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <div className="w-6 h-6 bg-gray-300 rounded-full mr-2">
                          {/* Placeholder for avatar */}
                        </div>
                                              <span className="text-sm text-gray-600">
                                                  {product.profiles ? (`${product.profiles.first_name || ''} ${product.profiles.last_name || ''}`).trim() || 'Vendeur inconnu' : 'Vendeur inconnu'}
                                              </span>                      </div>
                    </div>
                    
                    {/* Actions */}
                    <Link
                      href={`/products/${product.id}`}
                      className="w-full bg-iramarket-green text-white py-2 rounded-lg text-center hover:bg-iramarket-green-dark transition block"
                    >
                      Voir les détails
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Pourquoi choisir Iramarket ?
            </h2>
            <p className="text-lg text-gray-600">
              Une plateforme simple, sécurisée et efficace pour vos transactions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Sécurisé
              </h3>
              <p className="text-gray-600">
                Transactions protégées et vérification des utilisateurs pour une expérience en toute sécurité
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Rapide
              </h3>
              <p className="text-gray-600">
                Interface intuitive et processus simplifié pour acheter et vendre en quelques clics
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-iramarket-green-light/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-iramarket-green-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Gratuit
              </h3>
              <p className="text-gray-600">
                Pas de frais d'inscription ni de commissions cachées sur vos ventes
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
              href="/products"
              className="bg-white text-iramarket-green-dark px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition text-lg"
            >
              Explorer le catalogue
            </Link>
            {!user ? (
              <Link
                href="/auth/signup"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-iramarket-green-dark transition text-lg"
              >
                S'inscrire maintenant
              </Link>
            ) : (
              <Link
                href="/profile"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-iramarket-green-dark transition text-lg"
              >
                Mon profil
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-iramarket-green-light">Iramarket</h3>
              <p className="text-gray-400">
                La marketplace de confiance pour vos achats et ventes en toute sécurité.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2">
                <li><Link href="/products" className="text-gray-400 hover:text-white transition">Catalogue</Link></li>
                <li><Link href="/suggestions" className="text-gray-400 hover:text-white transition">Suggestions</Link></li>
                <li><Link href="/sell/new" className="text-gray-400 hover:text-white transition">Vendre</Link></li>
                <li><Link href="/dashboard" className="text-gray-400 hover:text-white transition">Tableau de bord</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Compte</h4>
              <ul className="space-y-2">
                {!user ? (
                  <>
                    <li><Link href="/auth/login" className="text-gray-400 hover:text-white transition">Connexion</Link></li>
                    <li><Link href="/auth/signup" className="text-gray-400 hover:text-white transition">Inscription</Link></li>
                  </>
                ) : (
                  <>
                    <li><Link href="/profile" className="text-gray-400 hover:text-white transition">Mon profil</Link></li>
                    <li><Link href="/favorites" className="text-gray-400 hover:text-white transition">Mes favoris</Link></li>
                    <li><Link href="/dashboard" className="text-gray-400 hover:text-white transition">Mes annonces</Link></li>
                  </>
                )}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">À propos</h4>
              <ul className="space-y-2">
                <li><Link href="/how-it-works" className="text-gray-400 hover:text-white transition">Comment ça marche</Link></li>
                <li><Link href="/security" className="text-gray-400 hover:text-white transition">Sécurité</Link></li>
                <li><Link href="/contact" className="text-gray-400 hover:text-white transition">Contact</Link></li>
                <li><Link href="/about" className="text-gray-400 hover:text-white transition">À propos</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Iramarket. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
