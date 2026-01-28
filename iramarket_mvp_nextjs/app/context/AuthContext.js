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
    // Cette fonction récupère les données de profil et les fusionne avec les données d'authentification
    const fetchFullUserData = async (authUser) => {
      if (!authUser) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authUser.id)
          .single();

        if (error) {
          console.error("Erreur lors de la récupération du profil:", error);
          setUser(authUser); // Retombe sur l'utilisateur de base si le profil n'est pas trouvé
        } else {
          // Fusionne l'utilisateur de l'authentification et les données du profil
          setUser({ ...authUser, ...profile });
        }
      } catch (e) {
          console.error("Erreur catchée lors de la récupération du profil:", e);
          setUser(authUser);
      } finally {
        setLoading(false);
      }
    };

    // 1. Récupérer la session initiale
    supabase.auth.getSession().then(({ data: { session } }) => {
      fetchFullUserData(session?.user ?? null);
    });

    // 2. Écouter les changements d'état d'authentification
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setLoading(true);
        fetchFullUserData(session?.user ?? null);
      }
    );

    // Nettoyer l'écouteur
    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const value = {
    user,
    loading,
  };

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
