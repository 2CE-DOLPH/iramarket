'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import Link from 'next/link';

export default function Footer() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        setUser(user);
      } catch (error) {
        console.error('Erreur lors de la récupération de l\'utilisateur:', error);
      }
    };

    getUser();

    // Écouter les changements d'authentification
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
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
                  <li><Link href="/dashboard" className="text-gray-400 hover:text-white transition">Mes annonces</Link></li>
                </>
              )}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">À propos</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-400 hover:text-white transition">Qui sommes-nous</Link></li>
              <li><Link href="/how-it-works" className="text-gray-400 hover:text-white transition">Comment ça marche</Link></li>
              <li><Link href="/security" className="text-gray-400 hover:text-white transition">Sécurité</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition">Contact</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Iramarket. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
