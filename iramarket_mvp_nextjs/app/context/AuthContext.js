'use client';

import { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '@/lib/supabaseClient';

// 1. Création du Contexte
// Il s'agit du "panneau d'affichage" qui sera accessible dans toute l'application.
const AuthContext = createContext({
  user: null,
  loading: true,
});

// 2. Création du Fournisseur (Provider)
// C'est le composant "concierge" qui met à jour le panneau d'affichage.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Demander à Supabase de nous donner l'utilisateur actuel
    const getInitialUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      setLoading(false);
    };

    getInitialUser();

    // Mettre en place l'écouteur en temps réel
    // Supabase nous préviendra à chaque fois que l'état de connexion change (connexion, déconnexion)
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    // Nettoyer l'écouteur quand le composant est "démonté" pour éviter les fuites de mémoire
    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const value = {
    user,
    loading,
  };

  // Le Provider rend le "value" (l'information sur l'utilisateur) accessible à tous ses enfants.
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 3. Création d'un "hook" personnalisé pour une utilisation facile
// Au lieu d'importer `useContext` et `AuthContext` dans chaque composant,
// on importera simplement ce hook `useAuth()`.
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
