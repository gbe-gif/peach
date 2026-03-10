import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Cloud, Users, Star, Info } from 'lucide-react';

export default function Layout() {
  const location = useLocation();

  const navLinks = [
    { name: '천유경', path: '/', icon: Home },
    { name: '신화의 시대', path: '/ancestors', icon: Cloud },
    { name: '역사의 시대', path: '/descendants', icon: Users },
    { name: '외전', path: '/extras', icon: Star },
    { name: '가이드', path: '/guide', icon: Info },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-ink text-gray-200 pb-16 md:pb-0">
      {/* Top Navigation (Desktop & Mobile Header) */}
      <nav className="fixed top-0 w-full z-50 bg-ink/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center md:justify-start h-20 items-center md:space-x-12">
            <Link to="/" className="font-serif text-2xl tracking-widest text-gold hover:text-gold-muted transition-colors">
              천유경
            </Link>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm uppercase tracking-widest transition-colors ${
                    location.pathname === link.path
                      ? 'text-gold border-b-2 border-gold pb-1'
                      : 'text-gray-400 hover:text-gray-200'
                  }`}
                >
                  {link.name === '가이드' ? '이용 가이드' : link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 bg-ink/95 backdrop-blur-md border-t border-white/10 pb-safe">
        <div className="flex justify-around items-center h-16 px-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                  isActive ? 'text-gold' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <Icon size={20} className={isActive ? 'drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]' : ''} />
                <span className="text-[10px] tracking-wider">{link.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="h-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5 text-center text-sm text-gray-600 font-mono mb-16 md:mb-0">
        <p>© {new Date().getFullYear()} 천유경과 화령대륙. All rights reserved.</p>
        <p className="mt-2 text-xs opacity-50">사신과 도화의 기록</p>
      </footer>
    </div>
  );
}
