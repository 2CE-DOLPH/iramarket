'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/context/AuthContext';

const withSellerProtection = (WrappedComponent) => {
  const SellerProtectedComponent = (props) => {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
      if (!loading) {
        // Si l'utilisateur n'est pas connecté OU si le statut is_seller est explicitement false, rediriger.
        if (!user || user.is_seller === false) {
          router.replace('/become-seller');
        }
      }
    }, [user, loading, router]);

    // Pendant le chargement des données utilisateur, afficher un message.
    if (loading) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-16">
          <p>Vérification de l'accès...</p>
        </div>
      );
    }

    // Si l'utilisateur est bien un vendeur, on affiche la page demandée.
    if (user && user.is_seller) {
      return <WrappedComponent {...props} />;
    }
    
    // Sinon, afficher un message de redirection en attendant que le useEffect fasse son travail.
    // Cela évite d'afficher brièvement la page protégée.
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-16">
          <p>Redirection en cours...</p>
        </div>
      );
  };

  SellerProtectedComponent.displayName = `WithSellerProtection(${(WrappedComponent.displayName || WrappedComponent.name || 'Component')})`;

  return SellerProtectedComponent;
};

export default withSellerProtection;
