'use client';
import ProtectedRoute from '@/app/components/ProtectedRoute';
import { useAuth } from '@/app/context/AuthContext';

const ProfilePage = () => {
  // On peut utiliser useAuth ici en toute sécurité, car ProtectedRoute
  // garantit que le user n'est pas null à ce stade.
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-4">Mon Profil</h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-lg">
            <span className="font-semibold">Email :</span> {user?.email}
          </p>
          <p className="text-lg mt-2">
            <span className="font-semibold">ID Utilisateur :</span> <span className="text-sm text-gray-700">{user?.id}</span>
          </p>
          <p className="mt-4 text-gray-600">
            Ceci est une page privée. Vous ne pouvez la voir que parce que vous êtes connecté.
          </p>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default ProfilePage;
