'use client';

import Link from 'next/link';
import Header from '@/components/Header';

export default function BecomeSellerPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Header />
      <div className="max-w-xl w-full mx-auto text-center py-16 px-4">
        <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Accès vendeur requis
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            La page que vous essayez de consulter est réservée à nos vendeurs partenaires.
            <br />
            Si vous souhaitez vendre vos produits sur Iramarket, nous serions ravis d'en discuter !
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:contact@iramarket.com?subject=Demande pour devenir vendeur"
              className="bg-iramarket-green text-white px-8 py-3 rounded-lg font-semibold hover:bg-iramarket-green-dark transition text-lg"
            >
              Contactez-nous
            </a>
            <Link
              href="/"
              className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition text-lg"
            >
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
