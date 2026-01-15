import { Roboto } from 'next/font/google';
import './globals.css';
import Header from './components/Header';
import { AuthProvider } from '@/app/context/AuthContext';

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto',
});

export const metadata = {
  title: "Iramarket",
  description: "Rejoignez Iramarket et commencez à vendre",
};

export default function RootLayout({ children }) {
  return (

    <html lang="fr">
      <body className={`${roboto.variable} font-sans antialiased bg-white`}>
        <AuthProvider>
          <Header />
          <main className="container mx-auto px-6 py-8">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
