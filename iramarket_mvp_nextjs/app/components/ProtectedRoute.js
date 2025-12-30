'use client';

import { useAuth } from '@/app/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

/**
 * A component that acts as a gatekeeper for private pages.
 * It checks for an authenticated user and redirects to the login page if the user is not authenticated.
 * @param {object} props
 * @param {React.ReactNode} props.children - The content to render if the user is authenticated.
 */
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Si le chargement est terminé et qu'il n'y a pas d'utilisateur,
    // on redirige vers la page de connexion.
    if (!loading && !user) {
      router.push('/auth/login');
    }
  }, [user, loading, router]);

  // Pendant que l'on vérifie l'état de l'authentification, on affiche un message de chargement.
  // Cela évite le "flicker" vers la page de connexion pour les utilisateurs déjà connectés.
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p>Chargement...</p>
      </div>
    );
  }

  // Si l'utilisateur est bien connecté, on affiche le contenu de la page protégée.
  if (user) {
    return <>{children}</>;
  }

  // Si l'utilisateur n'est pas connecté, la redirection est en cours.
  // On ne rend rien pour éviter d'afficher la page protégée un court instant.
  return null;
};

export default ProtectedRoute;
