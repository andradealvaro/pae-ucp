import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SOS Petrópolis — Mapeamento de Risco e Alertas",
  description:
    "Plataforma comunitária de mapeamento de risco e alertas de emergência para Petrópolis.",
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="relative min-h-full flex flex-col bg-background text-foreground">
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full bg-accent/35 blur-[110px] dark:bg-accent/20" />
          <div className="absolute top-[-10%] right-[-5%] h-[480px] w-[480px] rounded-full bg-info/30 blur-[110px] dark:bg-info/15" />
          <div className="absolute top-[35%] left-[45%] h-[420px] w-[420px] rounded-full bg-warning/20 blur-[130px] dark:bg-warning/10" />
          <div className="absolute bottom-[-10%] left-[10%] h-[440px] w-[440px] rounded-full bg-danger/15 blur-[130px] dark:bg-danger/10" />
        </div>
        {children}
      </body>
    </html>
  );
}
