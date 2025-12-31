import { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import DiagonalGlowLines from '../backgrounds/DiagonalGlowLines';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      <DiagonalGlowLines />
      <Navbar />
      <main className="relative z-10">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
