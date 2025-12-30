'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/app/context/AuthContext';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';

const Header = () => {
  const { user } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/'); // Redirect to homepage after logout
  };

  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <Link href="/" className="flex items-center">
            <Image src="/logo.jpg" alt="Iramarket Logo" width={40} height={40} className="mr-3" />
            <span className="text-2xl font-bold text-gray-800">IRAMARKET</span>
          </Link>
        </div>
        <div className="flex items-center space-x-6">
          <Link href="/" className="text-gray-800 hover:text-iramarket-green">Accueil</Link>
          
          {user ? (
            <>
              <Link href="/products" className="text-gray-800 hover:text-iramarket-green">Produits</Link>
              <Link href="/sell" className="text-gray-800 hover:text-iramarket-green">Vendre</Link>
              <span className="text-sm text-gray-600">Bonjour, {user.email}</span>
              <button 
                onClick={handleLogout}
                className="bg-iramarket-green text-white font-bold py-2 px-4 rounded-md hover:bg-iramarket-green-dark"
              >
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/login" className="bg-iramarket-green text-white font-bold py-2 px-4 rounded-md hover:bg-iramarket-green-dark">
                Connexion
              </Link>
              <Link href="/auth/signup" className="text-iramarket-green-dark font-bold py-2 px-4">
                S'inscrire
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
