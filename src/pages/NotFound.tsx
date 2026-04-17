import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useFanMode } from '@/context/FanModeContext';

const NotFound = () => {
  const { themeColor } = useFanMode();

  return (
    <div className="min-h-screen pt-24 flex items-center justify-center">
      <div className="text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div 
            className="w-24 h-24 mx-auto mb-8 rounded-3xl flex items-center justify-center"
            style={{ backgroundColor: `${themeColor}20` }}
          >
            <AlertCircle className="w-12 h-12" style={{ color: themeColor }} />
          </div>

          <h1 className="text-6xl md:text-8xl font-display font-bold text-white mb-4">
            404
          </h1>

          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
            Page non trouvée
          </h2>

          <p className="text-white/60 max-w-md mx-auto mb-8">
            La page que tu cherches n'existe pas ou a été déplacée. 
            Retourne à l'accueil pour continuer ton exploration du K-Pop Universe.
          </p>

          <Button
            asChild
            size="lg"
            className="rounded-full px-8"
            style={{ backgroundColor: themeColor, color: '#0B0B10' }}
          >
            <Link to="/">
              <Home className="w-5 h-5 mr-2" />
              Retour à l'accueil
            </Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
