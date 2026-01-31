'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        setUser(user);
      } catch (error) {
        console.error('Erreur lors de la vérification de l\'utilisateur:', error);
      } finally {
        setLoading(false);
      }
    };

    checkUser();

    // Écouter les changements d'authentification
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-yellow-200 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <span className="text-emerald-500 font-bold text-xl">iramarket</span>
            </Link>
          </div>

          {/* Navigation Desktop */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-emerald-500 transition-colors text-main font-normal">
              Accueil
            </Link>
            <Link href="/products" className="text-gray-700 hover:text-emerald-500 transition-colors text-main font-normal">
              Produits
            </Link>
            <Link href="/suggestions" className="text-gray-700 hover:text-emerald-500 transition-colors text-main font-normal">
              Suggestions
            </Link>
            <Link href="/sell/new" className="text-gray-700 hover:text-emerald-500 transition-colors text-main font-normal">
              Vendre
            </Link>
          </div>

          {/* Boutons d'action */}
          <div className="hidden md:flex items-center space-x-4">
            {loading ? (
              // Loader pendant la vérification
              <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse"></div>
            ) : user ? (
              // Utilisateur connecté : nom et icône de profil
              <div className="flex items-center space-x-3">
                <span className="text-gray-700 font-medium">
                  {user.user_metadata?.full_name || user.email?.split('@')[0] || 'Utilisateur'}
                </span>
                <div className="relative group">
                  <Link href="/profile" className="flex items-center justify-center w-10 h-10 bg-emerald-500 rounded-full hover:bg-emerald-600 transition-colors">
                    {user.user_metadata?.avatar_url ? (
                      <img 
                        src={user.user_metadata.avatar_url} 
                        alt="Avatar" 
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    )}
                  </Link>
                  {/* Tooltip au survol */}
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="py-2">
                      <Link href="/profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors">
                        Mon profil
                      </Link>
                      <Link href="/dashboard" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors">
                        Tableau de bord
                      </Link>
                      <Link href="/favorites" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors">
                        Mes favoris
                      </Link>
                      <button 
                        onClick={async () => {
                          await supabase.auth.signOut();
                        }}
                        className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                      >
                        Se déconnecter
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              // Utilisateur non connecté : se connecter et s'inscrire
              <>
                <Link 
                  href="/auth/login" 
                  className="text-gray-700 hover:text-emerald-500 transition-colors text-main font-normal"
                >
                  Se connecter
                </Link>
                <Link 
                  href="/auth/signup" 
                  className="bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-600 transition-colors font-medium text-main"
                >
                  S'inscrire
                </Link>
              </>
            )}
          </div>

          {/* Menu Mobile Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Menu Mobile */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <Link 
                href="/" 
                className="text-gray-700 hover:text-emerald-500 transition-colors text-main font-normal"
                onClick={() => setIsMenuOpen(false)}
              >
                Accueil
              </Link>
              <Link 
                href="/products" 
                className="text-gray-700 hover:text-emerald-500 transition-colors text-main font-normal"
                onClick={() => setIsMenuOpen(false)}
              >
                Produits
              </Link>
              <Link 
                href="/suggestions" 
                className="text-gray-700 hover:text-emerald-500 transition-colors text-main font-normal"
                onClick={() => setIsMenuOpen(false)}
              >
                Suggestions
              </Link>
              <Link 
                href="/sell/new" 
                className="text-gray-700 hover:text-emerald-500 transition-colors text-main font-normal"
                onClick={() => setIsMenuOpen(false)}
              >
                Vendre
              </Link>
              <div className="pt-4 border-t border-gray-200 flex flex-col space-y-2">
                {loading ? (
                  <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse"></div>
                ) : user ? (
                  // Utilisateur connecté dans le menu mobile
                  <>
                    <div className="flex items-center space-x-3 px-2 py-2">
                      <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
                        {user.user_metadata?.avatar_url ? (
                          <img 
                            src={user.user_metadata.avatar_url} 
                            alt="Avatar" 
                            className="w-full h-full rounded-full object-cover"
                          />
                        ) : (
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <p className="text-gray-900 font-medium">
                          {user.user_metadata?.full_name || user.email?.split('@')[0] || 'Utilisateur'}
                        </p>
                        <p className="text-gray-500 text-sm">{user.email}</p>
                      </div>
                    </div>
                    <Link 
                      href="/profile" 
                      className="text-gray-700 hover:text-emerald-500 transition-colors text-main font-normal"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Mon profil
                    </Link>
                    <Link 
                      href="/dashboard" 
                      className="text-gray-700 hover:text-emerald-500 transition-colors text-main font-normal"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Tableau de bord
                    </Link>
                    <Link 
                      href="/favorites" 
                      className="text-gray-700 hover:text-emerald-500 transition-colors text-main font-normal"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Mes favoris
                    </Link>
                    <button 
                      onClick={async () => {
                        await supabase.auth.signOut();
                        setIsMenuOpen(false);
                      }}
                      className="text-gray-700 hover:text-emerald-500 transition-colors text-main font-normal text-left"
                    >
                      Se déconnecter
                    </button>
                  </>
                ) : (
                  // Utilisateur non connecté dans le menu mobile
                  <>
                    <Link 
                      href="/auth/login" 
                      className="text-gray-700 hover:text-emerald-500 transition-colors text-main font-normal"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Se connecter
                    </Link>
                    <Link 
                      href="/auth/signup" 
                      className="bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-600 transition-colors font-medium text-main text-center"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      S'inscrire
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

