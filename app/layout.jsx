import './globals.css';
import { CartProvider } from '@/components/CartProvider';
import VisitTracker from '@/components/VisitTracker';

export const metadata = {
  title: 'LB Services — Fournitures & équipement pour le BTP',
  description: 'LB Services fournit outillage, EPI, fixations, manutention, abrasifs et plomberie aux professionnels du BTP et des travaux publics.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <CartProvider>{children}</CartProvider>
        <VisitTracker />
      </body>
    </html>
  );
}
