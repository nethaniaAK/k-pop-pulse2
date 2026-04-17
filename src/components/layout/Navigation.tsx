import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Music, Heart, Sparkles } from 'lucide-react';
import { useFanMode } from '@/context/FanModeContext';
import { Button } from '@/components/ui/button';

const navItems = [
  { label: 'Accueil', href: '/' },
  { label: 'Groupes', href: '/groups' },
  { label: 'Culture', href: '/culture' },
  { label: 'Quiz', href: '/quiz' },
  { label: 'Merch', href: '/merch' },
  { label: 'Vidéos', href: '/videos' },
];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { biasId, badges, themeColor } = useFanMode();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-dark-bg/90 backdrop-blur-xl border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <Sparkles 
                  className="w-6 h-6 transition-colors duration-300"
                  style={{ color: themeColor }}
                />
                <div 
                  className="absolute inset-0 blur-lg opacity-50"
                  style={{ backgroundColor: themeColor }}
                />
              </motion.div>
              <span className="font-accent font-bold text-lg tracking-wider text-white">
                K-POP <span style={{ color: themeColor }}>UNIVERSE</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full ${
                    isActive(item.href)
                      ? 'text-white'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {isActive(item.href) && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: `${themeColor}20` }}
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              ))}
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-3">
              {/* Fan Mode Indicator */}
              {biasId && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10"
                >
                  <Heart className="w-4 h-4 text-neon-pink fill-neon-pink" />
                  <span className="text-xs text-white/80">Mode Fan Actif</span>
                </motion.div>
              )}

              {/* Badges Count */}
              {badges.length > 1 && (
                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                  <Sparkles className="w-4 h-4 text-neon-gold" />
                  <span className="text-xs text-white/80">{badges.length}</span>
                </div>
              )}

              {/* CTA Button */}
              <Button
                asChild
                className="hidden sm:flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 hover:scale-105"
                style={{ 
                  backgroundColor: themeColor,
                  color: '#0B0B10'
                }}
              >
                <Link to="/quiz">
                  <Music className="w-4 h-4" />
                  Découvrir
                </Link>
              </Button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-16 z-40 lg:hidden"
          >
            <div className="mx-4 mt-2 p-4 rounded-2xl bg-dark-panel/95 backdrop-blur-xl border border-white/10 shadow-2xl">
              <nav className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                      isActive(item.href)
                        ? 'text-white'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                    style={isActive(item.href) ? { backgroundColor: `${themeColor}20` } : {}}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              
              {/* Mobile Fan Mode Info */}
              {biasId && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2 text-sm text-white/60">
                    <Heart className="w-4 h-4 text-neon-pink fill-neon-pink" />
                    <span>Mode Fan activé</span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
