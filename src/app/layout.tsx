import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans-src' });
// La mono del sistema de diseño nunca se cargaba: `--font-mono` apuntaba a una variable inexistente.
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono-src' });

export const metadata: Metadata = {
  title: 'Didier Huerta | Desarrollador Full Stack',
  description:
    'Desarrollador Full Stack especializado en Next.js, React y experiencias web modernas.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/*
          Aplica el tema guardado antes del primer pintado para evitar el destello.
          Tokyo Night es el tema por defecto cuando no hay preferencia válida guardada.
          "system" sigue respetando la preferencia del sistema sin fijar atributo.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'||t==='tokyo-night'){document.documentElement.setAttribute('data-theme',t);}else if(t==='system'){document.documentElement.removeAttribute('data-theme');}else{document.documentElement.setAttribute('data-theme','tokyo-night');}}catch(e){}})();",
          }}
        />
      </head>
      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased flex flex-col',
          inter.variable,
          jetbrainsMono.variable,
        )}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
