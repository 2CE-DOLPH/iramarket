'use client';

import { supabase } from '@/lib/supabaseClient';
import { useState } from 'react';

// A generic OAuth button component
export default function OAuthButton({ provider, children }) {
  const [loading, setLoading] = useState(false);

  const handleOAuthLogin = async () => {
    setLoading(true);
    // Supposons que la page de redirection par défaut est la page d'accueil ou une page qui gère la session
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}`, // Redirige vers la page d'accueil après la connexion
      },
    });

    if (error) {
      console.error(`Error with ${provider} login:`, error.message);
      setLoading(false);
      // Ici, vous pourriez afficher une notification d'erreur à l'utilisateur
    }
    // Note: setLoading(false) ne sera pas atteint en cas de succès car la page sera redirigée.
  };

  return (
    <button
      onClick={handleOAuthLogin}
      disabled={loading}
      className="w-full flex items-center justify-center py-2.5 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {loading ? `Connexion avec ${provider}...` : children}
    </button>
  );
}
