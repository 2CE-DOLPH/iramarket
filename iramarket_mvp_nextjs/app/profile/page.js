'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import Header from '@/components/Header';
import Link from 'next/link';

export default function ProfilePage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    checkUser();
  }, []);

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);

  const checkUser = async () => {
    try {
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (!authUser) {
        router.push('/auth/login?redirect=/profile');
        return;
      }

      // Fetch profile data
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single();
      
      if (profileError) {
        console.error("Erreur lors de la récupération du profil:", profileError);
      }
      
      // Merge auth user and profile data
      setUser({ ...authUser, ...profileData });

    } catch (error) {
      console.error('Erreur lors de la vérification de l\'utilisateur:', error);
      router.push('/auth/login?redirect=/profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
      setSigningOut(true);
      try {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
        
        router.push('/');
      } catch (error) {
        console.error('Erreur lors de la déconnexion:', error);
        alert('Une erreur est survenue lors de la déconnexion');
      } finally {
        setSigningOut(false);
      }
    }
  };

  const getUserDisplayName = () => {
    const fullName = (`${user?.first_name || ''} ${user?.last_name || ''}`).trim();
    if (fullName) {
      return fullName;
    }
    const metadataName = user?.user_metadata?.full_name;
    if (metadataName) {
      return metadataName;
    }
    if (user?.email) {
      return user.email.split('@')[0];
    }
    return 'Utilisateur';
  };

  const getUserInitials = () => {
    const displayName = getUserDisplayName();
    if (!displayName) return '?';
    return displayName
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const formatJoinDate = () => {
    if (user?.created_at) {
      return new Date(user.created_at).toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
    return 'Date inconnue';
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-16">
        <p className="text-gray-600">Chargement...</p>
      </div>
    );
  }

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-gray-50 pt-16">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-20 h-20 bg-gray-200 rounded-full"></div>
                <div className="flex-1">
                  <div className="h-6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mon profil</h1>
          <p className="text-gray-600">Gérez vos informations personnelles</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="flex items-center space-x-6 mb-8">
                <div className="w-24 h-24 bg-iramarket-green rounded-full flex items-center justify-center text-white text-3xl font-bold">
                  {user.avatar_url ? (
                    <img src={user.avatar_url} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <span>{getUserInitials()}</span>
                  )}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">
                    {getUserDisplayName()}
                  </h2>
                  <p className="text-gray-600">{user.email}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Informations personnelles</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-1">Email</label>
                      <p className="text-gray-900">{user.email}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-1">Nom complet</label>
                      <p className="text-gray-900">
                        {(`${user.first_name || ''} ${user.last_name || ''}`).trim() || 'Non renseigné'}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-1">Nom d'utilisateur</label>
                      <p className="text-gray-900">
                        {user.username || 'Non renseigné'}
                      </p>
                    </div>
                     <div>
                      <label className="block text-sm font-medium text-gray-500 mb-1">Membre depuis</label>
                      <p className="text-gray-900">{formatJoinDate()}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions</h3>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={handleSignOut}
                      disabled={signingOut}
                      className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition disabled:opacity-50"
                    >
                      {signingOut ? 'Déconnexion...' : 'Se déconnecter'}
                    </button>
                    <Link
                      href="/dashboard"
                      className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold text-center hover:bg-gray-50 transition"
                    >
                      Tableau de bord
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Accès rapide</h3>
              <ul className="space-y-3">
                 <li><Link href="/dashboard" className="flex items-center space-x-3 text-gray-700 hover:text-iramarket-green transition">Tableau de bord</Link></li>
                 <li><Link href="/sell/new" className="flex items-center space-x-3 text-gray-700 hover:text-iramarket-green transition">Vendre un produit</Link></li>
                 <li><Link href="/products" className="flex items-center space-x-3 text-gray-700 hover:text-iramarket-green transition">Catalogue</Link></li>
                 <li><Link href="/favorites" className="flex items-center space-x-3 text-gray-700 hover:text-iramarket-green transition">Mes favoris</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
