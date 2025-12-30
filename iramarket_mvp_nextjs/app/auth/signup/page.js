'use client';

import { useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { getFrenchErrorMessage } from '@/lib/auth-errors';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    setLoading(false);
    if (error) {
      setError(getFrenchErrorMessage(error));
    } else {
      setMessage('Inscription réussie ! Veuillez vérifier votre boîte de réception pour confirmer votre adresse e-mail.');
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-sm p-8 space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Créer un compte</h1>
          <p className="mt-2 text-sm text-gray-600">
            Ou{' '}
            <Link href="/auth/login" className="font-medium text-iramarket-green-dark hover:text-iramarket-green">
              connectez-vous à votre compte
            </Link>
          </p>
        </div>
        <form className="space-y-6" onSubmit={handleSignup}>
          {!message ? (
            <>
              <div className="rounded-md shadow-sm -space-y-px">
                <div>
                  <label htmlFor="email" className="sr-only">Adresse email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-iramarket-green focus:border-iramarket-green sm:text-sm"
                    placeholder="Adresse email"
                  />
                </div>
                <div>
                  <label htmlFor="password" className="sr-only">Mot de passe</label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-iramarket-green focus:border-iramarket-green sm:text-sm"
                    placeholder="Mot de passe"
                  />
                </div>
              </div>

              {error && (
                <p className="mt-2 text-sm text-center text-red-600">{error}</p>
              )}

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-bold rounded-md text-white bg-iramarket-green hover:bg-iramarket-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-iramarket-green-light disabled:opacity-50"
                >
                  {loading ? 'Création...' : "S'inscrire"}
                </button>
              </div>
            </>
          ) : (
            <p className="text-sm text-center text-green-600">{message}</p>
          )}
        </form>
      </div>
    </div>
  );
}
