import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AudioProvider } from '@/context/AudioContext';
import { FanModeProvider } from '@/context/FanModeContext';
import Layout from '@/components/layout/Layout';
import Home from '@/pages/Home';
import Groups from '@/pages/Groups';
import GroupDetail from '@/pages/GroupDetail';
import IdolDetail from '@/pages/IdolDetail';
import Culture from '@/pages/Culture';
import Quiz from '@/pages/Quiz';
import Merch from '@/pages/Merch';
import Videos from '@/pages/Videos';
import NotFound from '@/pages/NotFound';
import './App.css';

function App() {
  return (
    <AudioProvider>
      <FanModeProvider>
        <Router>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="groups" element={<Groups />} />
                <Route path="groups/:groupId" element={<GroupDetail />} />
                <Route path="idols/:idolId" element={<IdolDetail />} />
                <Route path="culture" element={<Culture />} />
                <Route path="quiz" element={<Quiz />} />
                <Route path="merch" element={<Merch />} />
                <Route path="videos" element={<Videos />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </AnimatePresence>
        </Router>
      </FanModeProvider>
    </AudioProvider>
  );
}

export default App;
