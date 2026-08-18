import './globals.css';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata = {
  title: 'G Sai Kiran | Full-Stack & Cloud Systems Engineer',
  description: 'Integrated M.Tech Software Engineering Student @ VIT Chennai. Specializing in Full-Stack Web Architecture, Cloud Systems, Security, and Applied AI/ML.',
  keywords: [
    'G Sai Kiran',
    'Developer Portfolio',
    'Software Engineer',
    'VIT Chennai',
    'Full Stack Engineer',
    'Next.js',
    'FastAPI',
    'Python',
    'Flutter',
    'Cloud Architecture'
  ],
  authors: [{ name: 'G Sai Kiran' }],
  creator: 'G Sai Kiran',
  openGraph: {
    title: 'G Sai Kiran | Developer Portfolio',
    description: 'Integrated M.Tech Software Engineering Student @ VIT Chennai. Full-Stack Web Architecture, Cloud Systems & Applied AI/ML.',
    url: 'https://saikiran.dev',
    siteName: 'G Sai Kiran Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-indigo-500/30 selection:text-cyan-600 dark:selection:text-cyan-300 min-h-screen relative overflow-x-hidden transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {/* Background Ambient Glow */}
          <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/10 dark:bg-indigo-600/10 rounded-full blur-3xl opacity-70 dark:opacity-100"></div>
            <div className="absolute top-1/3 -right-40 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/10 rounded-full blur-3xl opacity-70 dark:opacity-100"></div>
            <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-sky-600/10 dark:bg-sky-600/10 rounded-full blur-3xl opacity-70 dark:opacity-100"></div>
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:32px_32px] opacity-40 dark:opacity-25"></div>
          </div>

          <div className="relative z-10">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
