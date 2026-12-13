import './globals.css';
import { ASSISTANT_NAME, GAME_NAME, PROMO_CODE, PROFILE_IMAGE } from '@/lib/config';

export const metadata = {
  title: `${ASSISTANT_NAME} — ${GAME_NAME}`,
  description: `Assistant ${GAME_NAME} de ${ASSISTANT_NAME} — Code promo ${PROMO_CODE}`,
  icons: {
    icon: PROFILE_IMAGE,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
