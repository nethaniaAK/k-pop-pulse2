import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navigation from './Navigation';
import AudioPlayer from './AudioPlayer';

const Layout = () => {
  return (
    <div className="min-h-screen bg-dark-bg text-white overflow-x-hidden">
      {/* Noise Overlay */}
      <div className="noise-overlay" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative z-10"
      >
        <Outlet />
      </motion.main>
      
      {/* Audio Player */}
      <AudioPlayer />
    </div>
  );
};

export default Layout;
