'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import Link from 'next/link';
import OAuthButton from '@/components/OAuthButton';

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect');
  
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (signInError) throw signInError;

      if (data.user) {
        // Redirection vers la page demandée ou le dashboard
        router.push(redirect || '/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Une erreur est survenue lors de la connexion');
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Connectez-vous à votre compte
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Ou{' '}
            <Link href="/auth/signup" className="font-medium text-emerald-600 hover:text-emerald-500">
              créez un nouveau compte
            </Link>
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="votre@email.com"
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Mot de passe
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="Votre mot de passe"
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
              {error}
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Connexion en cours...' : 'Se connecter'}
            </button>
          </div>

        <div className="mt-6 flex flex-col gap-4">
          <div className="relative flex items-center justify-center text-xs">
            <span className="absolute bg-white px-2 text-gray-400">Ou</span>
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <OAuthButton provider="google">
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.24 10.285V14.49H19.352C19.167 15.65 18.773 17.584 12.24 17.584C7.942 17.584 4.417 14.077 4.417 9.873C4.417 5.669 7.942 2.162 12.24 2.162C14.735 2.162 16.516 3.197 17.653 4.295L20.672 1.258C18.572 -.838 15.636 0 12.24 0C5.466 0 0 5.093 0 9.873C0 14.653 5.466 19.746 12.24 19.746C18.913 19.746 23.333 14.805 23.333 9.77C23.333 9.07 23.277 8.528 23.187 7.986H12.24Z" fill="#EA4335"/>
              <path d="M0 9.873V12.19H4.417V9.873H0Z" fill="#FBBC04"/>
              <path d="M0 7.986L0 9.873H4.417V7.986H0Z" fill="#34A853"/>
              <path d="M12.24 0L12.24 2.162H23.187C23.097 1.62 22.95 1.156 22.748 0.692L20.672 1.258C20.08 0.444 19.352 0 12.24 0Z" fill="#4285F4"/>
            </svg>
            Continuer avec Google
          </OAuthButton>
        </div>

          <div className="text-center">
            <Link
              href="/auth/forgot-password"
              className="text-sm text-emerald-600 hover:text-emerald-500"
            >
              Mot de passe oublié ?
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
