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

        // Gère l'erreur où aucune ligne n'est retournée, ce qui est attendu si le profil est nouveau.
        if (error && error.code !== 'PGRST116') {
          console.error("Erreur inattendue lors de la récupération du profil:", error);
          setUser(authUser); // Fallback de sécurité
          return;
        }
        
        if (profile) {
          // Le profil existe, on fusionne les données et on met à jour l'état.
          setUser({ ...authUser, ...profile });
        } else {
          // Le profil n'existe pas, nous allons le créer.
          console.log("Profil non trouvé, tentative de création...");

          const newProfileData = {
            id: authUser.id,
            first_name: authUser.user_metadata?.first_name || null,
            last_name: authUser.user_metadata?.last_name || null,
          };

          // Si le prénom/nom ne sont pas là, mais qu'un nom complet l'est (cas OAuth)
          if (!newProfileData.first_name && authUser.user_metadata?.full_name) {
              const nameParts = authUser.user_metadata.full_name.split(' ');
              newProfileData.first_name = nameParts[0];
              newProfileData.last_name = nameParts.slice(1).join(' ') || null;
          }

          const { data: newProfile, error: insertError } = await supabase
            .from('profiles')
            .insert(newProfileData)
            .select()
            .single();

          if (insertError) {
            console.error("Erreur lors de la création du profil:", insertError);
            setUser(authUser); // En cas d'échec de l'insertion, on retombe sur l'utilisateur de base.
          } else {
            console.log("Profil créé avec succès:", newProfile);
            setUser({ ...authUser, ...newProfile }); // On met à jour avec le profil fraîchement créé.
          }
        }
      } catch (e) {
          console.error("Erreur globale catchée lors de la récupération/création du profil:", e);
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
