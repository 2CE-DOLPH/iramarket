import Link from 'next/link';
import Image from 'next/image';

const Header = () => {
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
          <Link href="/products" className="text-gray-800 hover:text-iramarket-green">Produit</Link>
          <Link href="/sell" className="text-gray-800 hover:text-iramarket-green">Vendre</Link>
          <Link href="/profile" className="text-gray-800 hover:text-iramarket-green">Profil</Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
