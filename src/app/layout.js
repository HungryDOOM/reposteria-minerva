import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export const metadata = {
  title: 'Repostería Minerva | Postres artesanales con amor',
  description:
    'Descubre nuestra selección de pasteles, cupcakes, tartas y postres artesanales. Elaborados con ingredientes selectos para cada ocasión especial.',
  keywords: 'repostería, pasteles, cupcakes, tartas, postres, artesanal, Minerva',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton phoneNumber="521234567890" />
      </body>
    </html>
  );
}
