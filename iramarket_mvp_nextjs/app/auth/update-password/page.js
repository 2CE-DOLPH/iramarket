'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import { getFrenchErrorMessage } from '@/lib/auth-errors';

export default function UpdatePasswordPage() {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  // Supabase automatically handles the session when the user clicks the password reset link.
  // We just need to provide a form for the user to enter their new password.

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    const { error } = await supabase.auth.updateUser({ password });

    setLoading(false);
    if (error) {
      setError(getFrenchErrorMessage(error));
    } else {
      setMessage('Votre mot de passe a été mis à jour avec succès ! Vous allez être redirigé vers la page de connexion.');
      setTimeout(() => {
        router.push('/auth/login');
      }, 3000);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Réinitialiser le mot de passe</h1>
          <p className="mt-2 text-sm text-gray-600">
            Entrez votre nouveau mot de passe
          </p>
        </div>
        <form className="space-y-6" onSubmit={handleUpdatePassword}>
          {!message ? (
            <>
              <div>
                <label htmlFor="password" className="sr-only">Nouveau mot de passe</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-iramarket-green focus:border-iramarket-green sm:text-sm"
                  placeholder="Nouveau mot de passe"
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
                  {loading ? 'Mise à jour...' : 'Mettre à jour le mot de passe'}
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
