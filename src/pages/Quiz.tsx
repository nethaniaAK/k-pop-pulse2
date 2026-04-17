import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ChevronRight, RotateCcw, Heart, Share2, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { biasQuiz, getQuizResult } from '@/data';
import { getIdolById } from '@/data';
import { useFanMode } from '@/context/FanModeContext';

const Quiz = () => {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const { addQuizResult, addBadge, themeColor } = useFanMode();

  const quiz = biasQuiz;
  const currentQ = quiz.questions[currentQuestion];

  const handleAnswer = (resultId: string) => {
    setAnswers([...answers, resultId]);
    
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
      // Calculate most frequent result
      const counts: Record<string, number> = {};
      answers.concat(resultId).forEach((id) => {
        counts[id] = (counts[id] || 0) + 1;
      });
      const winner = Object.entries(counts).reduce((a, b) => (a[1] > b[1] ? a : b))[0];
      addQuizResult(winner);
      addBadge({
        id: 'quiz-completed',
        name: 'Quiz Master',
        description: 'Tu as complété le quiz "Quel idol te ressemble ?"',
        icon: 'Trophy',
      });
    }
  };

  const handleRestart = () => {
    setStarted(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
  };

  // Calculate result
  const counts: Record<string, number> = {};
  answers.forEach((id) => {
    counts[id] = (counts[id] || 0) + 1;
  });
  const winnerId = Object.entries(counts).reduce((a, b) => (a[1] > b[1] ? a : b), ['', 0])[0];
  const result = getQuizResult(winnerId);
  const resultIdol = result ? getIdolById(result.idolId) : null;

  return (
    <div className="min-h-screen pt-24 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {!started ? (
          /* Start Screen */
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div 
              className="w-24 h-24 mx-auto mb-8 rounded-3xl flex items-center justify-center"
              style={{ backgroundColor: `${themeColor}20`, boxShadow: `0 0 40px ${themeColor}30` }}
            >
              <Sparkles className="w-12 h-12" style={{ color: themeColor }} />
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
              Quel idol te <span style={{ color: themeColor }}>ressemble</span> ?
            </h1>

            <p className="text-xl text-white/70 max-w-2xl mx-auto mb-12">
              Réponds à {quiz.questions.length} questions pour découvrir quel idol de K-Pop 
              partage ta personnalité, tes goûts et ton style de vie !
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {[
                { label: '5 Questions', icon: Sparkles },
                { label: 'Résultat Personnalisé', icon: Heart },
                { label: 'Partageable', icon: Share2 },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10"
                >
                  <item.icon className="w-4 h-4" style={{ color: themeColor }} />
                  <span className="text-sm text-white/70">{item.label}</span>
                </motion.div>
              ))}
            </div>

            <Button
              onClick={() => setStarted(true)}
              size="lg"
              className="rounded-full px-12 py-6 text-lg font-semibold transition-all hover:scale-105"
              style={{ backgroundColor: themeColor, color: '#0B0B10' }}
            >
              Commencer le Quiz
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        ) : showResult && resultIdol ? (
          /* Result Screen */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-12"
          >
            <div className="text-center mb-12">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-neon-gold/20 flex items-center justify-center">
                <Trophy className="w-10 h-10 text-neon-gold" />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                Ton résultat
              </h2>
              <p className="text-white/60">
                Voici l'idol qui te ressemble le plus !
              </p>
            </div>

            <div 
              className="neon-card overflow-hidden mb-8"
              style={{ borderColor: `${resultIdol.color}30`, boxShadow: `0 0 40px ${resultIdol.color}20` }}
            >
              <div className="grid md:grid-cols-2">
                <div className="aspect-square md:aspect-auto">
                  <img
                    src={resultIdol.image}
                    alt={resultIdol.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-8 flex flex-col justify-center">
                  <span 
                    className="text-sm font-medium mb-2"
                    style={{ color: resultIdol.color }}
                  >
                    {resultIdol.groupId === 'stray-kids' ? 'Stray Kids' :
                     resultIdol.groupId === 'bts' ? 'BTS' :
                     resultIdol.groupId === 'blackpink' ? 'BLACKPINK' :
                     resultIdol.groupId === 'aespa' ? 'aespa' : 'K-Pop'}
                  </span>
                  
                  <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                    {resultIdol.name}
                  </h3>
                  
                  <p className="text-lg text-white/70 mb-6">
                    {result?.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-3">
                    <Button
                      asChild
                      className="rounded-full"
                      style={{ backgroundColor: resultIdol.color, color: '#0B0B10' }}
                    >
                      <a href={`/idols/${resultIdol.id}`}>
                        Voir le profil
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                    
                    <Button
                      onClick={handleRestart}
                      variant="outline"
                      className="rounded-full border-white/20 text-white hover:bg-white/10"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Recommencer
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Share Section */}
            <div className="text-center">
              <p className="text-white/60 mb-4">Partage ton résultat avec tes amis !</p>
              <div className="flex justify-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full border-white/20 text-white hover:bg-white/10"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: `Mon résultat du quiz K-Pop : ${resultIdol.name} !`,
                        text: `J'ai obtenu ${resultIdol.name} au quiz "Quel idol te ressemble ?"`,
                        url: window.location.href,
                      });
                    }
                  }}
                >
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Quiz Questions */
          <div className="py-12">
            {/* Progress */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-white/60">
                  Question {currentQuestion + 1} sur {quiz.questions.length}
                </span>
                <span className="text-sm text-white/60">
                  {Math.round(((currentQuestion + 1) / quiz.questions.length) * 100)}%
                </span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: themeColor }}
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            {/* Question */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-8">
                  {currentQ.text}
                </h2>

                <div className="space-y-4">
                  {currentQ.options.map((option, index) => (
                    <motion.button
                      key={option.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => handleAnswer(option.resultId)}
                      className="w-full neon-card p-5 text-left hover:scale-[1.02] transition-all duration-300 group"
                      style={{ borderColor: `${themeColor}20` }}
                    >
                      <div className="flex items-center gap-4">
                        <div 
                          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors"
                          style={{ backgroundColor: `${themeColor}10` }}
                        >
                          <span 
                            className="text-lg font-bold"
                            style={{ color: themeColor }}
                          >
                            {String.fromCharCode(65 + index)}
                          </span>
                        </div>
                        <span className="text-lg text-white/80 group-hover:text-white transition-colors">
                          {option.text}
                        </span>
                        <ChevronRight 
                          className="w-5 h-5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{ color: themeColor }}
                        />
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
