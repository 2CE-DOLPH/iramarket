'use client';

import { useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { getFrenchErrorMessage } from '@/lib/auth-errors';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/update-password`,
    });

    setLoading(false);
    if (error) {
      setError(getFrenchErrorMessage(error));
    } else {
      setMessage('Si un compte existe pour cette adresse, un email avec les instructions pour réinitialiser votre mot de passe a été envoyé.');
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-sm p-8 space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Mot de passe oublié</h1>
          <p className="mt-2 text-sm text-gray-600">
            Entrez votre email pour recevoir les instructions
          </p>
        </div>
        <form className="space-y-6" onSubmit={handlePasswordReset}>
          {!message ? (
            <>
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
                  className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-iramarket-green focus:border-iramarket-green sm:text-sm"
                  placeholder="Adresse email"
                />
              </div>

              {error && (
                <p className="text-sm text-red-600">{error}</p>
              )}

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-bold rounded-md text-white bg-iramarket-green hover:bg-iramarket-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-iramarket-green-light disabled:opacity-50"
                >
                  {loading ? 'Envoi...' : 'Envoyer les instructions'}
                </button>
              </div>
            </>
          ) : (
            <p className="text-sm text-center text-green-600">{message}</p>
          )}
        </form>
        <div className="text-sm text-center">
          <Link href="/auth/login" 
            className="font-medium text-iramarket-green-dark hover:text-iramarket-green">
            Retour à la page de connexion
          </Link>
        </div>
      </div>
    </div>
  );
}
